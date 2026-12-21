#!/usr/bin/env node
/**
 * Post-build quality checks on dist/:
 *  - every internal link and asset resolves
 *  - unique <title> and meta description per indexable page, within length guidance
 *  - exactly one <h1>, no skipped heading levels
 *  - JSON-LD parses
 *  - canonical present and absolute
 *  - images have alt attributes
 *  - original URLs still exist
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const errors = [];
const warns = [];

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist).filter((f) => f.endsWith('.html'));

const LEGACY = ['index.html', 'electrical-diagnostics.html', 'key-programming.html', 'module-cloning.html']; // remote-diagnostics.html is a 301 (render.yaml)
for (const l of LEGACY) if (!existsSync(join(dist, l))) errors.push(`legacy URL missing: /${l}`);

const resolveHref = (from, href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const target = clean.startsWith('/') ? join(dist, clean) : join(dirname(from), clean);
  if (existsSync(target) && statSync(target).isFile()) return true;
  if (existsSync(join(target, 'index.html'))) return true;
  return existsSync(target + '.html');
};

const titles = new Map();
const descs = new Map();
for (const f of files) {
  const rel = '/' + relative(dist, f);
  const html = readFileSync(f, 'utf8');
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (/http-equiv="refresh"/.test(html)) continue; // moved-page stub (retired service URL)

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const h = m[1];
    if (/^(https?:|mailto:|tel:|sms:|data:|#)/.test(h)) continue;
    if (!resolveHref(f, h)) errors.push(`${rel}: broken link ${h}`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) errors.push(`${rel}: img without alt`);

  const h1 = (html.match(/<h1\b/g) || []).length;
  if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> elements`);
  let prev = 1;
  for (const m of html.matchAll(/<h([1-6])\b/g)) {
    const lvl = Number(m[1]);
    if (lvl > prev + 1) warns.push(`${rel}: heading jumps h${prev} -> h${lvl}`);
    prev = lvl;
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: invalid JSON-LD (${e.message})`); }
  }
  if (!/<link rel="canonical" href="https:\/\//.test(html)) errors.push(`${rel}: missing absolute canonical`);

  if (noindex) continue;
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) errors.push(`${rel}: no title`);
  if (!desc) errors.push(`${rel}: no meta description`);
  const tl = title?.replace(/&amp;/g, '&').length || 0;
  const dl = desc?.replace(/&amp;/g, '&').replace(/&#39;/g, "'").length || 0;
  if (tl > 70) warns.push(`${rel}: title ${tl} chars`);
  if (dl > 170 || dl < 70) warns.push(`${rel}: description ${dl} chars`);
  if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`); else titles.set(title, rel);
  if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`); else descs.set(desc, rel);
}

for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt', '404.html', 'site.webmanifest']) if (!existsSync(join(dist, f))) errors.push(`missing ${f}`);
const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
for (const m of sm.matchAll(/<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>/g)) if (!resolveHref(join(dist, 'x'), m[1] === '/' ? '/index.html' : m[1])) errors.push(`sitemap: ${m[1]} not built`);

warns.forEach((w) => console.warn('warn  ' + w));
errors.forEach((e) => console.error('ERROR ' + e));
console.log(`${files.length} pages checked: ${errors.length} errors, ${warns.length} warnings.`);
process.exit(errors.length ? 1 : 0);
