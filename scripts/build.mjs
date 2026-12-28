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
import { execSync } from 'node:child_process';

import { site } from '../src/data/site.mjs';
import { services } from '../src/data/services.mjs';
import { categories } from '../src/data/categories.mjs';
import { categoryPage } from '../src/templates/category.mjs';
import { collisionPage } from '../src/templates/collision.mjs';
import { collision, COLLISION_PATH } from '../src/data/collision.mjs';
import { gmPage, GM_HUB, gmDescription } from '../src/templates/gm.mjs';
import { pricingPage } from '../src/templates/pricing.mjs';
import { pricing, money, exclusive } from '../src/data/pricing.mjs';
import { served } from '../src/data/served.mjs';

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
import { adasPage } from '../src/templates/adas.mjs';
import { servicesPage, manufacturersPage, aboutPage, workPage, contactPage, requestPage, privacyPage, notFoundPage } from '../src/templates/pages.mjs';
import { FINDER_PATH } from '../src/data/symptoms.mjs';
import { knowledgeIndex, articlePage, finderPage, TYPE_LABELS } from '../src/templates/knowledge.mjs';
import { makePage } from '../src/templates/make.mjs';
import { makePages, makeHref } from '../src/data/make-pages.mjs';
import { makes } from '../src/data/makes.mjs';
import { SEARCH_BOTS, TRAINING_BOTS, GOOGLE_EXTENDED } from '../src/data/crawlers.mjs';
import { contentHash } from './lib/seo.mjs';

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
  return { ...data, slug, path: `/knowledge/${slug}.html`, html, headings, typeLabel: TYPE_LABELS[data.type], services: [].concat(data.services || []), makes: [].concat(data.makes || []), modules: [].concat(data.modules || []), cases: [].concat(data.cases || []),
    photos: [].concat(data.photos || []).map((x) => { const [name, alt] = x.split(' | '); return { name, alt }; }) };
}).filter((a) => PREVIEW || REVIEW || !a.draft).sort((a, b) => (b.updated || b.date).localeCompare(a.updated || a.date));

// Pages
add('/index.html', homePage({ articles }), { priority: 1.0 });
add('/services.html', servicesPage(), { priority: 0.9 });
for (const c of categories) add(`/${c.slug}.html`, categoryPage(c, { articles }), { priority: 0.9 });
add(COLLISION_PATH, collisionPage({ articles }), { priority: 0.9 });
add(GM_HUB, gmPage({ articles }), { priority: 0.9 });
add('/remote-pricing.html', pricingPage(), { priority: 0.9 });
// Retired service pages: real 301s are in render.yaml (live) and redirects.txt.
// Render serves a file that exists before it applies a redirect rule, so the
// production build must NOT contain these files, or /old-page.html answers 200
// with a meta refresh instead of a 301. Only the preview (no redirect rules)
// gets forwarding stubs.
// Request Service now lives on Reggie (Roy 2026-12-19); keep the old URL forwarding there.
RETIRED['request-service'] = site.requestUrl;
if (PREVIEW) for (const [from, to] of Object.entries(RETIRED)) {
  writeFileSync(join(out, `${from}.html`), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${/^https?:/.test(to) ? to : site.url + to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">This page has moved.</a></p></body></html>`);
}
for (const s of services) {
  const rel = articles.filter((a) => a.services.includes(s.slug));
  add(`/${s.slug}.html`, s.page === 'adas' ? adasPage(s, { articles: rel }) : servicePage(s, { articles: rel }), { priority: s.scope === 'national' ? 0.9 : 0.8 });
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
add(FINDER_PATH, finderPage(articles), { priority: 0.7 });
for (const a of articles) add(a.path, articlePage(a, articles), { lastmod: a.updated || a.date, priority: 0.6 });
// /makes/ itself has no page: forward to the Makes directory (301 in render.yaml / redirects.txt).
// Stub only on the preview, for the same reason as the retired pages above.
if (PREVIEW) mkdirSync(join(out, 'makes'), { recursive: true });
if (PREVIEW) writeFileSync(join(out, 'makes/index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Makes</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}/manufacturers.html"><meta http-equiv="refresh" content="0; url=/manufacturers.html"></head><body><p><a href="/manufacturers.html">Supported makes</a></p></body></html>`);
add('/404.html', notFoundPage(), { sitemap: false });

// <lastmod> = the day a page's content last changed (scripts/lib/seo.mjs contentHash),
// recorded in src/data/lastmod.json. A deploy that only changes CSS, JS or the
// template chrome leaves every date alone. Local builds update the file (commit it
// with the change); builds on Render or CI never write it and use today's date for
// a page whose content changed without the file being updated (the health check warns).
const lastmodFile = join(src, 'data/lastmod.json');
const lastmodDb = existsSync(lastmodFile) ? JSON.parse(readFileSync(lastmodFile, 'utf8')) : {};
const nextDb = {};
let lastmodChanged = 0;
for (const p of pages.filter((x) => x.sitemap)) {
  const hash = contentHash(p.html);
  const prev = lastmodDb[p.path];
  if (prev && prev.hash === hash) p.lastmod = prev.lastmod;
  else if (prev) { lastmodChanged++; p.lastmod = today; } // content changed
  else lastmodChanged++; // new page: its own date (article/make `updated`) or today
  nextDb[p.path] = { hash, lastmod: p.lastmod };
}
const canWrite = !process.env.RENDER && !process.env.CI && !PREVIEW && !REVIEW;
if (canWrite && JSON.stringify(nextDb) !== JSON.stringify(lastmodDb)) writeFileSync(lastmodFile, JSON.stringify(nextDb, null, 1) + '\n');
else if (lastmodChanged && !canWrite && !PREVIEW && !REVIEW) console.warn(`lastmod: ${lastmodChanged} page(s) changed but src/data/lastmod.json is not updated (run npm run build locally and commit it).`);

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

// robots.txt: policy in src/data/crawlers.mjs + site.crawlers. Cloudflare's managed
// robots.txt (Bot Preference Sync) is prepended in front of this file at the edge; the
// training rules here must say the same thing as Cloudflare's, or crawlers get both
// Allow and Disallow for the same bot (the SEO health check fails on that).
const allowTrain = site.crawlers.allowAiTraining;
const allowGx = site.crawlers.allowGoogleExtended;
const robots = PREVIEW
  ? 'User-agent: *\nDisallow: /\n'
  : `# Kaizen Automotive robots.txt
# Search engines and AI search / answer crawlers: full access.
${SEARCH_BOTS.map((b) => `User-agent: ${b.ua}`).join('\n')}
Allow: /

# AI model training: ${allowTrain ? 'allowed' : 'not allowed'}. Does not affect search or AI answers.
${TRAINING_BOTS.map((b) => `User-agent: ${b}`).join('\n')}
${allowTrain ? 'Allow: /' : 'Disallow: /'}

# Google-Extended: Gemini training and grounding outside Google Search (not Search or AI Overviews).
User-agent: ${GOOGLE_EXTENDED}
${allowGx ? 'Allow: /' : 'Disallow: /'}

User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
writeFileSync(join(out, 'robots.txt'), robots);

// build.txt: the commit this build came from, so CI can tell when Render serves it
// (RENDER_GIT_COMMIT on Render, GITHUB_SHA in Actions, else the local checkout).
let buildSha = process.env.RENDER_GIT_COMMIT || process.env.GITHUB_SHA || '';
if (!buildSha) { try { buildSha = execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { buildSha = 'unknown'; } }
writeFileSync(join(out, 'build.txt'), `${buildSha}\n`);

// llms.txt (plain-language index for AI assistants)
const svcLine = (s) => `- [${s.name}](${site.url}/${s.slug}.html): ${s.summary} ${s.scope === 'national' ? 'Nationwide.' : 'Washington State.'}`;
writeFileSync(join(out, 'llms.txt'), `# ${site.name}

> ${site.legalName} is an automotive technology company providing nationwide remote OEM programming, ECU/ECM/PCM, BCM and TCM module programming, automotive module cloning, mail-in bench and board-level programming, failed module recovery and remote diagnostics for repair shops across the United States. In Washington State (${site.serviceArea.cities.join(', ')} and Greater Puget Sound) it also provides local OEM programming, advanced electrical and CAN bus diagnostics, ADAS calibration and key and immobilizer programming.

Identity: ${site.identity} "${site.platformName}" is the same company's name on the Autel Remote Expert platform.
Contact: ${site.phone.display} · ${site.email}
Location: ${site.address.name}, ${site.address.street}, ${site.address.suite}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}. This is the only location; other Washington cities are areas served.
Hours: ${site.hours.map((h) => `${h.label} ${h.text}`).join('; ')}
Customers: professional repair shops, collision repair centers, dealerships and fleets.
Track record: ${served.total.toLocaleString('en-US')} remote jobs completed for ${served.clients.toLocaleString('en-US')} client shops (Autel Remote Expert, ${served.from} to ${served.to}).
Founder: ${site.founder.name}, ${site.founder.credentials.join(', ')}. Established ${site.foundingYear} in ${site.foundingCity}.
Service model: remote sessions through the shop's Autel tablet, Windows laptop with a J2534, ENET OBD cable or OEM interface, or TOPDON RLink Lite (equipment verified case by case); mail-in bench work; in-person service in Washington State only. Every remote session also needs wired internet and a programming power supply at the vehicle. Kaizen is independent and not affiliated with any vehicle manufacturer.

## Services
${categories.map((c) => `- [${c.title}](${site.url}/${c.slug}.html): ${c.lede}`).join('\n')}
- [Collision sublet services in Washington](${site.url}${COLLISION_PATH}): ${collision.metaDescription}
- [Remote GM SPS2 programming](${site.url}${GM_HUB}): ${gmDescription}
- [Remote programming pricing](${site.url}/remote-pricing.html): Prices by make and model year.

## Remote programming prices (USD)
${exclusive.title} ${exclusive.text}

${pricing.map((g) => `- ${g.makes.join(', ')}: ${g.rows.map((r) => `${r.price == null ? 'price on request' : money(r.price)}${r.plus ? ` + ${r.plus}` : ''} (${r.years}, ${r.what}${r.note ? `, ${r.note.toLowerCase()}` : ''})`).join('; ')}`).join('\n')}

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
- [Fault codes and symptoms](${site.url}${FINDER_PATH}): Fault codes and vehicle problems from completed jobs, each linked to what was found.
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
