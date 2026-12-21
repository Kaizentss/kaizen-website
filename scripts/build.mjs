#!/usr/bin/env node
/**
 * Static site build. Zero dependencies; Node 18+.
 *
 *   npm run build     production build into dist/
 *   npm run preview   preview build (noindex; KAIZEN_REVIEW=1 adds review boxes) into dist/
 *
 * Output keeps the original site's URLs (index.html, electrical-diagnostics.html,
 * key-programming.html, module-cloning.html, remote-diagnostics.html).
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { site } from '../src/data/site.mjs';
import { services } from '../src/data/services.mjs';
import { categories } from '../src/data/categories.mjs';
import { categoryPage } from '../src/templates/category.mjs';

/** Service pages folded into the three tabs (Roy 2026-12-19). slug -> new path */
export const RETIRED = {
  'remote-oem-programming': '/remote.html', 'remote-ecu-programming': '/remote.html', 'remote-bcm-programming': '/remote.html',
  'remote-tcm-programming': '/remote.html', 'autel-remote-expert': '/remote.html', 'j2534-remote-programming': '/remote.html',
  'remote-diagnostics': '/remote.html', 'mail-in-module-programming': '/mail-in.html',
};
import { parseFrontMatter, markdown } from '../src/lib/markdown.mjs';
import { assetVersion, PREVIEW, REVIEW } from '../src/templates/layout.mjs';
import { homePage } from '../src/templates/home.mjs';
import { servicePage } from '../src/templates/service.mjs';
import { servicesPage, manufacturersPage, aboutPage, workPage, contactPage, requestPage, privacyPage, notFoundPage } from '../src/templates/pages.mjs';
import { knowledgeIndex, articlePage, TYPE_LABELS } from '../src/templates/knowledge.mjs';
import { makePage } from '../src/templates/make.mjs';
import { makePages, makeHref } from '../src/data/make-pages.mjs';
import { makes } from '../src/data/makes.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const out = join(root, 'dist');
const today = new Date().toISOString().slice(0, 10);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Assets + cache-busting version from CSS/JS contents
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
assetVersion.v = createHash('sha1')
  .update(readFileSync(join(src, 'assets/css/site.css')))
  .update(readFileSync(join(src, 'assets/js/site.js')))
  .digest('hex').slice(0, 10);
cpSync(join(src, 'assets/img/favicon.ico'), join(out, 'favicon.ico'));

const pages = []; // { path, file, html, lastmod, priority }
const add = (path, html, { lastmod = today, priority = 0.6, sitemap = true } = {}) => {
  const file = path.endsWith('/') ? path + 'index.html' : path;
  pages.push({ path, file, html, lastmod, priority, sitemap });
};

// Knowledge Center content
const kcDir = join(src, 'content/knowledge');
const articles = readdirSync(kcDir).filter((f) => f.endsWith('.md')).map((f) => {
  const { data, body } = parseFrontMatter(readFileSync(join(kcDir, f), 'utf8'));
  const slug = f.replace(/\.md$/, '');
  const { html, headings } = markdown(body);
  for (const req of ['title', 'description', 'type', 'date']) if (!data[req]) throw new Error(`${f}: missing front matter "${req}"`);
  if (!TYPE_LABELS[data.type]) throw new Error(`${f}: unknown type "${data.type}"`);
  return { ...data, slug, path: `/knowledge/${slug}.html`, html, headings, typeLabel: TYPE_LABELS[data.type], services: [].concat(data.services || []), makes: [].concat(data.makes || []), modules: [].concat(data.modules || []) };
}).filter((a) => REVIEW || !a.draft).sort((a, b) => (b.updated || b.date).localeCompare(a.updated || a.date));

// Pages
add('/index.html', homePage({ articles }), { priority: 1.0 });
add('/services.html', servicesPage(), { priority: 0.9 });
for (const c of categories) add(`/${c.slug}.html`, categoryPage(c), { priority: 0.9 });
// Retired service pages: real 301s are in render.yaml (live) and redirects.txt.
// These stubs also forward visitors on hosts without redirect rules (the preview).
// Request Service now lives on Reggie (Roy 2026-12-19); keep the old URL forwarding there.
RETIRED['request-service'] = site.requestUrl;
for (const [from, to] of Object.entries(RETIRED)) {
  writeFileSync(join(out, `${from}.html`), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${/^https?:/.test(to) ? to : site.url + to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">This page has moved.</a></p></body></html>`);
}
for (const s of services) {
  const rel = articles.filter((a) => a.services.includes(s.slug));
  add(`/${s.slug}.html`, servicePage(s, { articles: rel }), { priority: s.scope === 'national' ? 0.9 : 0.8 });
}
add('/manufacturers.html', manufacturersPage(), { priority: 0.7 });
// Manufacturer pages (/makes/<slug>/). lastmod = the page's own `updated` date, not the build date.
for (const m of makes.filter((x) => makePages[x.slug])) {
  const p = makePages[m.slug];
  add(makeHref(m.slug), makePage(m.slug, { articles }), { lastmod: [p.updated, ...articles.filter((a) => a.makes.includes(m.slug)).map((a) => a.updated || a.date)].sort().pop(), priority: 0.8 });
}
add('/about.html', aboutPage(), { priority: 0.5 });
add('/work.html', workPage(), { priority: 0.7 });
add('/contact.html', contactPage(), { priority: 0.5 });
add('/privacy.html', privacyPage(), { priority: 0.2 });
add('/knowledge/', knowledgeIndex(articles), { priority: 0.7 });
for (const a of articles) add(a.path, articlePage(a), { lastmod: a.updated || a.date, priority: 0.6 });
// /makes/ itself has no page: forward to the Makes directory (301 in redirects.txt / render dashboard).
mkdirSync(join(out, 'makes'), { recursive: true });
writeFileSync(join(out, 'makes/index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Makes</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}/manufacturers.html"><meta http-equiv="refresh" content="0; url=/manufacturers.html"></head><body><p><a href="/manufacturers.html">Supported makes</a></p></body></html>`);
add('/404.html', notFoundPage(), { sitemap: false });

for (const p of pages) {
  const dest = join(out, p.file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, p.html);
}

// sitemap.xml
const loc = (p) => site.url + (p === '/index.html' ? '/' : p);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => p.sitemap).map((p) => `  <url><loc>${loc(p.path)}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.priority.toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`);

// robots.txt
const searchBots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'DuckDuckBot', 'DuckAssistBot', 'Applebot', 'Amzn-SearchBot', 'MistralAI-User', 'meta-webindexer'];
const trainingBots = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Amazonbot', 'MistralAI-Training'];
const robots = PREVIEW
  ? 'User-agent: *\nDisallow: /\n'
  : `# Kaizen Automotive robots.txt
# Search engines and AI search / answer crawlers: full access.
${searchBots.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

# AI model-training crawlers: ${site.crawlers.allowAiTraining ? 'allowed' : 'not allowed'} (policy set in src/data/site.mjs).
${trainingBots.map((b) => `User-agent: ${b}`).join('\n')}
${site.crawlers.allowAiTraining ? 'Allow: /' : 'Disallow: /'}

User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
writeFileSync(join(out, 'robots.txt'), robots);

// llms.txt (plain-language index for AI assistants)
const svcLine = (s) => `- [${s.name}](${site.url}/${s.slug}.html): ${s.summary} ${s.scope === 'national' ? 'Nationwide.' : 'Washington State.'}`;
writeFileSync(join(out, 'llms.txt'), `# ${site.name}

> ${site.legalName} is an automotive technology company providing nationwide remote OEM programming, ECU/ECM/PCM, BCM and TCM module programming, automotive module cloning, mail-in bench and board-level programming, failed module recovery and remote diagnostics for repair shops across the United States. In Washington State (${site.serviceArea.cities.join(', ')} and Greater Puget Sound) it also provides local OEM programming, advanced electrical and CAN bus diagnostics, ADAS calibration and key and immobilizer programming.

Contact: ${site.phone.display} · ${site.email}
Service model: remote sessions through the shop's J2534 pass-thru or Autel interface; mail-in bench work; in-person service in Washington State only. Kaizen is independent and not affiliated with any vehicle manufacturer.

## Services
${categories.map((c) => `- [${c.title}](${site.url}/${c.slug}.html): ${c.lede}`).join('\n')}

## Module services
${services.filter((s) => s.scope === 'national').map(svcLine).join('\n')}

## Washington State services
${services.filter((s) => s.scope === 'wa').map(svcLine).join('\n')}

## Manufacturer pages
${makes.filter((m) => makePages[m.slug]).map((m) => `- [${m.name}](${site.url}${makeHref(m.slug)}): ${makePages[m.slug].metaDescription}`).join('\n')}

## Reference
- [All services](${site.url}/services.html)
- [Supported manufacturers](${site.url}/manufacturers.html)
- [Washington service area and about](${site.url}/about.html)
- [Request service](${site.requestUrl})

## Knowledge Center
${articles.map((a) => `- [${a.title}](${site.url}${a.path}): ${a.description}`).join('\n')}
`);

// Web manifest
writeFileSync(join(out, 'site.webmanifest'), JSON.stringify({
  name: site.name, short_name: 'Kaizen', start_url: '/', display: 'standalone', background_color: '#0b0b0c', theme_color: '#0b0b0c',
  icons: [{ src: '/assets/img/kaizen-mark-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/kaizen-mark-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// IndexNow key file
writeFileSync(join(out, `${site.indexNowKey}.txt`), site.indexNowKey);

// Host config: Netlify / Cloudflare Pages style files, plus vercel.json (copied from repo root if present)
writeFileSync(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN
/assets/*
  Cache-Control: public, max-age=31536000, immutable
`);
const redirects = readFileSync(join(root, 'redirects.txt'), 'utf8');
writeFileSync(join(out, '_redirects'), redirects);
if (existsSync(join(root, 'vercel.json'))) cpSync(join(root, 'vercel.json'), join(out, 'vercel.json'));

const verifyCount = pages.reduce((n, p) => n + (p.html.match(/class="verify"/g) || []).length, 0);
console.log(`Built ${pages.length} pages into dist/ (${PREVIEW ? 'PREVIEW' : 'production'})${REVIEW ? `, ${verifyCount} review boxes` : ''}.`);
