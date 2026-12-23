/**
 * Shared helpers for the SEO build steps, health check and IndexNow submitter.
 * Zero dependencies.
 */
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';

// ---------- HTML ----------
export const decode = (s = '') => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i')) || [])[1];

/**
 * Undo Cloudflare Email Address Obfuscation. The edge swaps every address for
 * "[email protected]" plus a hex string (first byte = XOR key), so without this
 * a live page with an email in <main> never matches the build that produced it.
 */
export const undoCfEmail = (html) => html.replace(
  /<(span|a)\b[^>]*\sdata-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/\1>/gi,
  (_, tag, hex) => {
    const [key, ...bytes] = Buffer.from(hex, 'hex');
    return Buffer.from(bytes.map((b) => b ^ key)).toString('utf8');
  },
);

/** Pull the SEO-relevant parts out of one HTML document. */
export function parseHtml(source) {
  const html = undoCfEmail(source);
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  const meta = (name) => {
    const t = metaTags.find((m) => (attr(m, 'name') || '').toLowerCase() === name);
    return t ? decode(attr(t, 'content') || '') : undefined;
  };
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  const canonicalTag = linkTags.find((l) => /\srel="canonical"/i.test(l));
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || [])[1];
  return {
    title: decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim()),
    description: meta('description'),
    robots: meta('robots'),
    canonical: canonicalTag ? attr(canonicalTag, 'href') : undefined,
    refresh: /http-equiv="refresh"/i.test(html),
    h1: (html.match(/<h1\b/gi) || []).length,
    jsonld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]),
    links: [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map((m) => decode(m[1])),
    assets: [...html.matchAll(/\s(?:src|href)="([^"]+)"/gi)].map((m) => decode(m[1])),
    navLinks: ((html.match(/<nav\b[\s\S]*?<\/nav>/gi) || []).join('').match(/<a\b[^>]*\shref="/gi) || []).length,
    main,
    mainText: main ? visibleText(main) : '',
  };
}

export const visibleText = (h) => decode(h
  .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
  .replace(/<template\b[\s\S]*?<\/template>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/**
 * Fingerprint of a page's meaningful content: title, description, canonical,
 * the visible text of <main> and the images it shows. Template/CSS-only changes,
 * asset versions and build dates do not change it, so sitemap <lastmod> and
 * IndexNow only move when a reader would see something different.
 */
export function contentHash(html) {
  const p = parseHtml(html);
  const imgs = p.main ? [...p.main.matchAll(/<img\b[^>]*>/gi)].map((m) => `${(attr(m[0], 'src') || '').split('?')[0]}|${attr(m[0], 'alt') || ''}`).join('\n') : '';
  return createHash('sha1').update([p.title, p.description, p.canonical, p.robots, p.mainText, imgs].join('\n\u0000')).digest('hex').slice(0, 16);
}

// ---------- robots.txt (RFC 9309) ----------
/** Parse into groups: [{ agents: ['gptbot'], rules: [{ allow, path }], line }] */
export function parseRobots(txt) {
  const groups = [];
  const sitemaps = [];
  let cur = null;
  let lastWasAgent = false;
  txt.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.replace(/#.*/, '').trim();
    if (!line) return;
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) return;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === 'user-agent') {
      if (!lastWasAgent) { cur = { agents: [], rules: [], line: i + 1 }; groups.push(cur); }
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
      return;
    }
    lastWasAgent = false;
    if (key === 'sitemap') { sitemaps.push(val); return; }
    if (!cur) return;
    if (key === 'allow' || key === 'disallow') cur.rules.push({ allow: key === 'allow', path: val, line: i + 1 });
  });
  return { groups, sitemaps };
}

/** Rules that apply to a product token (all matching groups merged; '*' only if no specific group). */
export function rulesFor(robots, ua) {
  const token = ua.toLowerCase();
  const specific = robots.groups.filter((g) => g.agents.includes(token));
  const groups = specific.length ? specific : robots.groups.filter((g) => g.agents.includes('*'));
  return { rules: groups.flatMap((g) => g.rules), specific: specific.length > 0 };
}

const toRe = (p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));

/** Is `path` allowed for `ua`? Longest match wins; on a tie Allow wins (RFC 9309 2.2.2). */
export function isAllowed(robots, ua, path = '/') {
  const { rules } = rulesFor(robots, ua);
  let best = null;
  for (const r of rules) {
    if (r.path === '') { if (!r.allow) continue; }
    if (r.path && !toRe(r.path).test(path)) continue;
    const len = r.path.length;
    if (!best || len > best.len || (len === best.len && r.allow)) best = { len, allow: r.allow || r.path === '' };
  }
  return best ? best.allow : true;
}

/** Same token told both Allow and Disallow for the same path: crawlers resolve this differently. */
export function conflicts(robots) {
  const out = [];
  const tokens = new Set(robots.groups.flatMap((g) => g.agents));
  for (const t of tokens) {
    const { rules } = rulesFor(robots, t);
    const byPath = new Map();
    for (const r of rules) {
      if (r.path === '') continue;
      const s = byPath.get(r.path) || new Set();
      s.add(r.allow);
      byPath.set(r.path, s);
    }
    for (const [p, s] of byPath) if (s.size > 1) out.push({ token: t, path: p });
  }
  return out;
}

// ---------- sitemap ----------
export const parseSitemap = (xml) => [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: decode((m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1]?.trim()),
  lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1]?.trim(),
}));

// ---------- redirects ----------
/** Redirect rules from render.yaml (what the live Render service runs) and redirects.txt. */
export function loadRedirects(root) {
  const yaml = existsSync(`${root}/render.yaml`) ? readFileSync(`${root}/render.yaml`, 'utf8') : '';
  const render = [...yaml.matchAll(/-\s*type:\s*redirect\s*\n\s*source:\s*(\S+)\s*\n\s*destination:\s*(\S+)/g)].map((m) => ({ from: m[1], to: m[2] }));
  const txt = existsSync(`${root}/redirects.txt`) ? readFileSync(`${root}/redirects.txt`, 'utf8') : '';
  const file = txt.split('\n').map((l) => l.replace(/#.*/, '').trim()).filter(Boolean).map((l) => l.split(/\s+/)).map(([from, to, code]) => ({ from, to, code: Number(code || 301) }));
  return { render, file };
}

// ---------- misc ----------
export async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}
