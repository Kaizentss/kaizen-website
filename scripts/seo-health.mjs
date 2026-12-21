#!/usr/bin/env node
/**
 * SEO / crawler health check.
 *
 *   npm run seo                      check the build in dist/ (runs in every `npm run build`)
 *   npm run seo:live                 check https://kaizen-automotive.com as crawlers see it
 *   node scripts/seo-health.mjs --live https://example.com --report seo-report.md --json seo-report.json
 *   add --wait-for-deploy [seconds] to first wait until the live site serves this build (CI after a push)
 *
 * Each check prints PASS, WARN or FAIL. Exit code 1 if anything FAILs
 * (use --no-fail to always exit 0). Live mode needs network access.
 *
 * Build checks: sitemap completeness and canonical URLs, all 48 make pages,
 * noindex leaks, duplicate titles/descriptions, broken internal links, links to
 * redirected URLs, crawlable nav, static (no-JS) content, JSON-LD validity,
 * robots.txt policy and conflicts, redirect rules (targets, chains, loops,
 * files that would shadow a Render redirect), lastmod freshness.
 * Live checks: the robots.txt crawlers actually get (Cloudflare's managed block
 * included), whether the edge answers search-crawler user agents, every sitemap
 * URL (status, redirects, X-Robots-Tag, meta robots, canonical), legacy redirects
 * (one hop, right target), host/HTTPS canonicalisation and real 404s.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.mjs';
import { makes } from '../src/data/makes.mjs';
import { makePages, makeHref } from '../src/data/make-pages.mjs';
import { SEARCH_BOTS, TRAINING_BOTS, GOOGLE_EXTENDED } from '../src/data/crawlers.mjs';
import { parseHtml, parseRobots, isAllowed, conflicts, rulesFor, parseSitemap, loadRedirects, contentHash, pool } from './lib/seo.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i < 0 ? undefined : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const LIVE = opt('--live');
const origin = (LIVE === true ? site.url : LIVE || site.url).replace(/\/$/, '');
const siteHost = new URL(site.url).host;

const results = []; // { section, level, msg }
let section = '';
const pass = (msg) => results.push({ section, level: 'PASS', msg });
const warn = (msg) => results.push({ section, level: 'WARN', msg });
const fail = (msg) => results.push({ section, level: 'FAIL', msg });
/** One line per check: PASS if no problems, else one WARN/FAIL per problem (capped). */
const check = (label, problems, level = 'FAIL', cap = 25) => {
  if (!problems.length) return pass(label);
  problems.slice(0, cap).forEach((p) => (level === 'FAIL' ? fail : warn)(`${label}: ${p}`));
  if (problems.length > cap) (level === 'FAIL' ? fail : warn)(`${label}: ...and ${problems.length - cap} more`);
};

const pathOf = (u) => { const x = new URL(u, site.url); return x.pathname; };
const redirects = loadRedirects(root);
const redirectSources = new Map(redirects.render.map((r) => [r.from, r.to]));
const makeCount = makes.filter((m) => makePages[m.slug]).length;

// ---------------- robots.txt policy (shared by both modes) ----------------
function checkRobots(txt, { label, edge = false }) {
  const robots = parseRobots(txt);
  check(`${label}: search and AI-answer crawlers allowed`, SEARCH_BOTS.filter((b) => !isAllowed(robots, b.ua, '/') || !isAllowed(robots, b.ua, '/makes/bmw/')).map((b) => `${b.ua} (${b.use}) is disallowed`));
  const conf = conflicts(robots);
  check(`${label}: no conflicting Allow/Disallow for the same crawler`, conf.map((c) => `${c.token} gets both Allow and Disallow for ${c.path}`));
  const wantTrain = site.crawlers.allowAiTraining;
  check(`${label}: training crawlers ${wantTrain ? 'allowed' : 'disallowed'} (site.crawlers.allowAiTraining)`, TRAINING_BOTS.filter((b) => isAllowed(robots, b, '/') !== wantTrain).map((b) => `${b} is ${wantTrain ? 'disallowed' : 'allowed'}`), edge ? 'WARN' : 'FAIL');
  const wantGx = site.crawlers.allowGoogleExtended;
  check(`${label}: Google-Extended ${wantGx ? 'allowed' : 'disallowed'} (site.crawlers.allowGoogleExtended)`, isAllowed(robots, GOOGLE_EXTENDED, '/') !== wantGx ? [`Google-Extended is ${wantGx ? 'disallowed' : 'allowed'}`] : [], edge ? 'WARN' : 'FAIL');
  const sm = robots.sitemaps;
  check(`${label}: Sitemap line points to ${site.url}/sitemap.xml`, sm.length === 1 && sm[0] === `${site.url}/sitemap.xml` ? [] : [`found ${JSON.stringify(sm)}`]);
  const starGroups = robots.groups.filter((g) => g.agents.includes('*')).length;
  if (starGroups > 1) warn(`${label}: ${starGroups} "User-agent: *" groups (merged by RFC 9309 crawlers; harmless while they agree)`);
  const blockedOther = robots.groups.filter((g) => g.rules.some((r) => !r.allow && r.path === '/')).flatMap((g) => g.agents).filter((a) => !TRAINING_BOTS.map((b) => b.toLowerCase()).includes(a) && a !== GOOGLE_EXTENDED.toLowerCase());
  if (blockedOther.length) warn(`${label}: also fully disallowed: ${[...new Set(blockedOther)].join(', ')}`);
  return robots;
}

// ---------------- build checks ----------------
function buildChecks() {
  if (!existsSync(join(dist, 'sitemap.xml'))) { section = 'Build'; fail('dist/ not built: run npm run build first'); return; }
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
  const htmlFiles = walk(dist).filter((f) => f.endsWith('.html') && !f.includes('/assets/'));
  const urlFor = (f) => { const rel = '/' + relative(dist, f).replace(/\\/g, '/'); return rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/'); };
  const pages = htmlFiles.map((f) => ({ file: f, url: urlFor(f), ...parseHtml(readFileSync(f, 'utf8')), html: readFileSync(f, 'utf8') }));
  const indexable = pages.filter((p) => p.url !== '/404.html' && !p.refresh && !/noindex/i.test(p.robots || ''));

  section = 'Sitemap';
  const sm = parseSitemap(readFileSync(join(dist, 'sitemap.xml'), 'utf8'));
  const locs = sm.map((u) => u.loc);
  const locSet = new Set(locs);
  pass(`${sm.length} URLs in sitemap.xml`);
  check('sitemap URLs are unique', locs.filter((l, i) => locs.indexOf(l) !== i));
  check('sitemap URLs are https on the canonical host, no query or fragment', locs.filter((l) => { try { const u = new URL(l); return u.protocol !== 'https:' || u.host !== siteHost || u.search || u.hash; } catch { return true; } }));
  const byUrl = new Map(pages.map((p) => [p.url, p]));
  check('every sitemap URL is a built page', locs.filter((l) => !byUrl.has(pathOf(l))).map((l) => `${l} has no page`));
  check('sitemap has no noindex, redirecting or 404 pages', locs.map((l) => byUrl.get(pathOf(l))).filter((p) => p && !indexable.includes(p)).map((p) => p.url));
  check('every sitemap URL is its own canonical', locs.filter((l) => byUrl.get(pathOf(l)) && byUrl.get(pathOf(l)).canonical !== l).map((l) => `${l} canonical is ${byUrl.get(pathOf(l)).canonical}`));
  check('every indexable page is in the sitemap', indexable.filter((p) => !locSet.has(site.url + p.url)).map((p) => p.url));
  const makeLocs = locs.filter((l) => /\/makes\/[^/]+\/$/.test(l));
  check(`all ${makeCount} manufacturer pages are in the sitemap`, [
    ...(makeLocs.length !== makeCount ? [`${makeLocs.length} make URLs in sitemap, ${makeCount} make pages defined`] : []),
    ...makes.filter((m) => makePages[m.slug] && !locSet.has(site.url + makeHref(m.slug))).map((m) => `${m.name} missing`),
  ]);
  if (makeCount !== 48) warn(`${makeCount} make pages defined (48 expected when this check was written)`);
  const today = new Date().toISOString().slice(0, 10);
  check('lastmod is a valid date, not in the future', sm.filter((u) => !/^\d{4}-\d{2}-\d{2}$/.test(u.lastmod || '') || u.lastmod > today).map((u) => `${u.loc} ${u.lastmod}`));
  const db = existsSync(join(root, 'src/data/lastmod.json')) ? JSON.parse(readFileSync(join(root, 'src/data/lastmod.json'), 'utf8')) : {};
  const stale = [...byUrl.values()].filter((p) => locSet.has(site.url + p.url)).filter((p) => { const k = p.url === '/' ? '/index.html' : p.url; return !db[k] || db[k].hash !== contentHash(p.html); }).map((p) => p.url);
  check('src/data/lastmod.json is up to date (lastmod moves only on content changes)', stale.map((u) => `${u} changed: run npm run build locally and commit src/data/lastmod.json`), 'WARN', 10);

  section = 'Robots';
  checkRobots(readFileSync(join(dist, 'robots.txt'), 'utf8'), { label: 'robots.txt (site)' });

  section = 'Pages';
  pass(`${pages.length} HTML files, ${indexable.length} indexable`);
  check('canonical is absolute https on the canonical host', indexable.filter((p) => !p.canonical || !p.canonical.startsWith(site.url + '/')).map((p) => `${p.url}: ${p.canonical || 'none'}`));
  check('canonical is self-referencing', indexable.filter((p) => p.canonical && p.canonical !== site.url + p.url).map((p) => `${p.url} -> ${p.canonical}`));
  check('no accidental noindex', pages.filter((p) => !indexable.includes(p) && locSet.has(site.url + p.url)).map((p) => p.url));
  check('meta robots allows indexing and snippets', indexable.filter((p) => /nosnippet|noarchive|max-snippet:0|none/i.test(p.robots || '')).map((p) => `${p.url}: ${p.robots}`));
  const dup = (key) => { const m = new Map(); indexable.forEach((p) => { const v = p[key]; if (!v) return; m.set(v, [...(m.get(v) || []), p.url]); }); return [...m.values()].filter((v) => v.length > 1).map((v) => v.join(' = ')); };
  check('every page has a title', indexable.filter((p) => !p.title).map((p) => p.url));
  check('every page has a meta description', indexable.filter((p) => !p.description).map((p) => p.url));
  check('titles are unique', dup('title'));
  check('meta descriptions are unique', dup('description'));
  check('title length 15-70 characters', indexable.filter((p) => p.title && (p.title.length > 70 || p.title.length < 15)).map((p) => `${p.url} (${p.title.length})`), 'WARN', 10);
  check('description length 70-170 characters', indexable.filter((p) => p.description && (p.description.length > 170 || p.description.length < 70)).map((p) => `${p.url} (${p.description.length})`), 'WARN', 10);
  check('exactly one h1', indexable.filter((p) => p.h1 !== 1).map((p) => `${p.url} has ${p.h1}`));
  check('pages carry real text in static HTML (no JS needed)', indexable.filter((p) => p.mainText.length < 250).map((p) => `${p.url}: ${p.mainText.length} characters of text in <main>`), 'WARN');
  check('navigation is plain <a href> links', indexable.filter((p) => p.navLinks < 4).map((p) => `${p.url}: ${p.navLinks} nav links`));

  const exists = (path) => {
    const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
    if (!clean || clean === '/') return true;
    const t = join(dist, clean);
    return (existsSync(t) && statSync(t).isFile()) || existsSync(join(t, 'index.html'));
  };
  const broken = [];
  const toRedirect = [];
  const nonCanonical = [];
  for (const p of pages) {
    for (const h of p.assets) {
      if (/^(mailto:|tel:|sms:|data:|#|javascript:)/i.test(h)) continue;
      let u;
      try { u = new URL(h, site.url + p.url); } catch { broken.push(`${p.url}: ${h}`); continue; }
      if (u.host !== siteHost) continue;
      if (redirectSources.has(u.pathname)) { toRedirect.push(`${p.url} links to ${u.pathname} (redirects to ${redirectSources.get(u.pathname)})`); continue; }
      if (!exists(u.pathname)) broken.push(`${p.url}: ${h}`);
      else if (p.links.includes(h) && /\/[^./]+$/.test(u.pathname) && existsSync(join(dist, u.pathname + '.html'))) nonCanonical.push(`${p.url} links to ${u.pathname} (canonical ${u.pathname}.html)`);
    }
  }
  check('no broken internal links or assets', [...new Set(broken)]);
  check('internal links point at final URLs, not redirects', [...new Set(toRedirect)], 'WARN');
  check('internal links use canonical .html URLs', [...new Set(nonCanonical)], 'WARN');

  section = 'Structured data';
  const sdProblems = [];
  let blocks = 0;
  for (const p of indexable) {
    for (const raw of p.jsonld) {
      blocks++;
      let data;
      try { data = JSON.parse(raw); } catch (e) { sdProblems.push(`${p.url}: invalid JSON (${e.message})`); continue; }
      if (!/schema\.org/.test(JSON.stringify(data['@context'] || ''))) sdProblems.push(`${p.url}: missing schema.org @context`);
      const nodes = Array.isArray(data['@graph']) ? data['@graph'] : [data];
      for (const n of nodes) sdProblems.push(...validateNode(n).map((m) => `${p.url}: ${m}`));
    }
  }
  pass(`${blocks} JSON-LD blocks parsed`);
  check('JSON-LD has required properties for its types', sdProblems);
  check('every indexable page has structured data', indexable.filter((p) => !p.jsonld.length).map((p) => p.url), 'WARN');

  section = 'Redirects';
  const fileRules = new Map(redirects.file.map((r) => [r.from, r.to]));
  pass(`${redirects.render.length} redirect rules in render.yaml, ${redirects.file.length} in redirects.txt`);
  check('render.yaml and redirects.txt agree', [
    ...redirects.render.filter((r) => fileRules.get(r.from) !== r.to).map((r) => `${r.from} -> ${r.to} only in render.yaml`),
    ...redirects.file.filter((r) => redirectSources.get(r.from) !== r.to && r.from !== '/knowledge').map((r) => `${r.from} -> ${r.to} only in redirects.txt`),
  ], 'WARN');
  check('redirect targets are live pages', redirects.render.filter((r) => r.to.startsWith('/') && !(exists(r.to) && indexable.some((p) => p.url === r.to || (r.to === '/' && p.url === '/')))).map((r) => `${r.from} -> ${r.to}`));
  check('no redirect chains or loops', redirects.render.filter((r) => redirectSources.has(r.to) || r.to === r.from).map((r) => `${r.from} -> ${r.to} -> ${redirectSources.get(r.to)}`));
  check('no built file shadows a redirect rule (Render serves files first)', redirects.render.filter((r) => { const t = join(dist, r.from); return (existsSync(t) && statSync(t).isFile()) || existsSync(join(t, 'index.html')); }).map((r) => `${r.from} exists in dist/, so it answers 200 instead of 301`));
  const LEGACY = ['/', '/electrical-diagnostics.html', '/key-programming.html', '/module-cloning.html'];
  check('original site URLs still resolve', LEGACY.filter((u) => !exists(u === '/' ? '/index.html' : u)));
  check('original /remote-diagnostics.html redirects', redirectSources.get('/remote-diagnostics.html') ? [] : ['no 301 rule']);
}

function validateNode(n) {
  const out = [];
  const types = [].concat(n['@type'] || []);
  if (!types.length) return ['node without @type'];
  const need = (...props) => props.filter((k) => n[k] === undefined || n[k] === '' || (Array.isArray(n[k]) && !n[k].length)).forEach((k) => out.push(`${types.join('/')} missing ${k}`));
  if (types.some((t) => ['Organization', 'AutoRepair', 'LocalBusiness'].includes(t))) need('name', 'url');
  if (types.includes('AutoRepair') || types.includes('LocalBusiness')) { need('address'); if (n.address && !n.address.streetAddress) out.push('address without streetAddress'); }
  if (types.includes('WebSite')) need('name', 'url');
  if (types.includes('WebPage') || types.includes('CollectionPage') || types.includes('AboutPage') || types.includes('ContactPage')) need('url', 'name');
  if (types.includes('BreadcrumbList')) {
    need('itemListElement');
    (n.itemListElement || []).forEach((it, i) => { if (it.position !== i + 1) out.push(`breadcrumb position ${it.position} at index ${i}`); if (!it.name) out.push('breadcrumb item without name'); if (i < n.itemListElement.length - 1 && !it.item) out.push('breadcrumb item without URL'); });
  }
  if (types.includes('FAQPage')) {
    need('mainEntity');
    (n.mainEntity || []).forEach((q) => { if (q['@type'] !== 'Question' || !q.name || !q.acceptedAnswer?.text) out.push('FAQ entry without Question name / acceptedAnswer.text'); });
  }
  if (types.includes('Service')) need('name', 'provider');
  if (types.some((t) => ['Article', 'TechArticle', 'BlogPosting'].includes(t))) need('headline', 'datePublished', 'author');
  if (types.includes('ItemList')) need('itemListElement');
  for (const [k, v] of Object.entries(n)) if (/^(url|item|@id)$/.test(k) && typeof v === 'string' && v.startsWith('http') && !v.startsWith(site.url) && !v.startsWith('https://reggiepay.app')) out.push(`${k} points off-site: ${v}`);
  return out;
}

// ---------------- live checks ----------------
const BROWSER_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 KaizenSEOHealth/1.0';
async function get(url, ua = BROWSER_UA) {
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(url, { redirect: 'manual', headers: { 'user-agent': ua }, signal: AbortSignal.timeout(20000) });
      const body = r.status === 200 && /text|xml|json/.test(r.headers.get('content-type') || '') ? await r.text() : '';
      return { status: r.status, location: r.headers.get('location'), xrobots: r.headers.get('x-robots-tag'), type: r.headers.get('content-type'), body };
    } catch (e) { if (a === 2) return { status: 0, error: e.message }; await new Promise((s) => setTimeout(s, 1000 * (a + 1))); }
  }
}

/** After a push: wait until the live site serves this build (dist/build.txt = commit SHA).
 *  Sitemap/robots alone can't tell: a CSS, JS or photo-only push leaves them unchanged.
 *  If the commit never shows up, the check fails rather than test the previous deploy. */
async function waitForDeploy(seconds) {
  section = 'Deploy';
  const want = existsSync(join(dist, 'build.txt')) ? readFileSync(join(dist, 'build.txt'), 'utf8').trim() : '';
  if (!want || want === 'unknown') return fail('dist/build.txt has no commit SHA; cannot tell which deploy is live');
  const deadline = Date.now() + seconds * 1000;
  let seen = '';
  while (Date.now() < deadline) {
    const r = await get(`${origin}/build.txt`);
    seen = r.status === 200 ? r.body.trim() : `HTTP ${r.status}`;
    if (seen === want) return pass(`live site serves this build (build.txt = ${want.slice(0, 7)})`);
    await new Promise((res) => setTimeout(res, 20000));
  }
  fail(`live site not serving commit ${want.slice(0, 7)} after ${seconds}s (build.txt: ${seen.slice(0, 12)}); a newer push may have superseded it, or the Render deploy failed`);
}

async function liveChecks() {
  if (opt('--wait-for-deploy')) await waitForDeploy(Number(opt('--wait-for-deploy')) || 900);
  section = 'Live robots.txt';
  const rb = await get(`${origin}/robots.txt`);
  if (rb.status !== 200) fail(`robots.txt answered ${rb.status}`);
  else {
    pass('robots.txt answers 200');
    if (/BEGIN Cloudflare Managed/i.test(rb.body)) warn('Cloudflare managed robots.txt is prepended to the site file (Bot Preference Sync). Its rules and the site\'s must agree.');
    checkRobots(rb.body, { label: 'robots.txt (live, as served)', edge: true });
  }

  section = 'Edge access (Cloudflare)';
  const probe = `${origin}/remote.html`;
  const uaFor = (b) => `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ${b}/1.0; +https://example.com/bot)`;
  const probes = await pool(SEARCH_BOTS, 4, async (b) => ({ b, r: await get(probe, uaFor(b.ua)) }));
  check('search and AI-answer crawler user agents are not blocked at the edge', probes.filter((x) => x.r.status !== 200 && !x.b.edgeAllowedByIpOnly).map((x) => `${x.b.ua} (${x.b.use}) gets HTTP ${x.r.status}`));
  for (const x of probes.filter((p) => p.b.edgeAllowedByIpOnly)) {
    if (x.r.status === 200) pass(`${x.b.ua} answers 200`);
    else warn(`${x.b.ua} gets HTTP ${x.r.status} from this IP; Cloudflare only lets it through from the crawler's published IPs (custom rule), so this probe cannot confirm it`);
  }
  const tprobes = await pool(TRAINING_BOTS, 4, async (b) => ({ b, r: await get(probe, uaFor(b)) }));
  const blockedTrain = tprobes.filter((x) => x.r.status === 403).map((x) => x.b);
  pass(`training crawlers blocked at the edge: ${blockedTrain.join(', ') || 'none'} (expected ${site.crawlers.allowAiTraining ? 'none' : 'some or all'})`);
  if (site.crawlers.allowAiTraining && blockedTrain.length) warn(`site allows training but the edge blocks ${blockedTrain.join(', ')}`);
  warn('edge probes send the crawler\'s user agent from a non-crawler IP; Cloudflare may treat the real crawler (verified by IP) differently. Confirm in Cloudflare > AI Crawl Control.');

  section = 'Live host and HTTPS';
  const host = new URL(origin).host;
  const www = await get(`https://www.${host}/`);
  check(`https://www.${host}/ 301s to ${origin}/`, www.status === 0 ? [] : ([301, 308].includes(www.status) && www.location === `${origin}/` ? [] : [`${www.status} ${www.location || ''}`]));
  if (www.status === 0) warn(`could not reach www.${host} (${www.error})`);
  const http = await get(`http://${host}/`);
  if (http.status === 0) warn(`could not test http://${host}/ (${http.error})`);
  else check(`http://${host}/ redirects to https`, [301, 308].includes(http.status) && /^https:/.test(http.location || '') ? [] : [`${http.status} ${http.location || ''}`]);
  const nf = await get(`${origin}/this-page-does-not-exist-${Date.now()}`);
  check('unknown URLs answer 404 (no soft 404s)', nf.status === 404 ? [] : [`answered ${nf.status}`]);

  section = 'Live sitemap';
  const smr = await get(`${origin}/sitemap.xml`);
  if (smr.status !== 200) { fail(`sitemap.xml answered ${smr.status}`); return; }
  const sm = parseSitemap(smr.body);
  pass(`sitemap.xml answers 200 with ${sm.length} URLs`);
  const makeLocs = sm.filter((u) => /\/makes\/[^/]+\/$/.test(u.loc));
  check(`all ${makeCount} manufacturer pages listed`, makeLocs.length === makeCount ? [] : [`${makeLocs.length} listed`]);
  if (existsSync(join(dist, 'sitemap.xml'))) {
    const built = new Set(parseSitemap(readFileSync(join(dist, 'sitemap.xml'), 'utf8')).map((u) => u.loc));
    const liveSet = new Set(sm.map((u) => u.loc));
    const missing = [...built].filter((l) => !liveSet.has(l));
    const extra = [...liveSet].filter((l) => !built.has(l));
    if (missing.length || extra.length) warn(`live sitemap differs from this build (not deployed yet?): ${missing.length} only in build, ${extra.length} only live`);
  }
  const pageRes = await pool(sm, 6, async (u) => ({ u, r: await get(u.loc), p: null }));
  for (const x of pageRes) if (x.r.body) x.p = parseHtml(x.r.body);
  check('every sitemap URL answers 200 with no redirect', pageRes.filter((x) => x.r.status !== 200).map((x) => `${x.u.loc}: ${x.r.status}${x.r.location ? ' -> ' + x.r.location : ''}${x.r.error ? ' ' + x.r.error : ''}`));
  check('no X-Robots-Tag noindex/none header', pageRes.filter((x) => /noindex|none/i.test(x.r.xrobots || '')).map((x) => `${x.u.loc}: ${x.r.xrobots}`));
  check('no meta robots noindex', pageRes.filter((x) => x.p && /noindex/i.test(x.p.robots || '')).map((x) => x.u.loc));
  check('canonical matches the sitemap URL', pageRes.filter((x) => x.p && x.p.canonical !== x.u.loc).map((x) => `${x.u.loc} -> ${x.p.canonical}`));
  const dupL = (k) => { const m = new Map(); pageRes.forEach((x) => { const v = x.p?.[k]; if (v) m.set(v, [...(m.get(v) || []), new URL(x.u.loc).pathname]); }); return [...m.values()].filter((v) => v.length > 1).map((v) => v.join(' = ')); };
  check('live titles unique', dupL('title'));
  check('live descriptions unique', dupL('description'));
  check('live JSON-LD parses', pageRes.flatMap((x) => (x.p?.jsonld || []).filter((j) => { try { JSON.parse(j); return false; } catch { return true; } }).map(() => x.u.loc)));

  section = 'Live redirects';
  const rules = redirects.render;
  const rr = await pool(rules, 6, async (r) => ({ r, res: await get(origin + r.from) }));
  const want = (to) => (to.startsWith('/') ? origin + to : to);
  const bad = [];
  const chains = [];
  for (const { r, res } of rr) {
    if (![301, 308].includes(res.status)) { bad.push(`${r.from}: ${res.status}${res.status === 200 ? ' (a file is served instead of the 301)' : ''}`); continue; }
    const loc = new URL(res.location, origin).href;
    if (loc !== want(r.to)) { bad.push(`${r.from} -> ${loc} (expected ${want(r.to)})`); continue; }
    if (loc.startsWith(origin)) { const t = await get(loc); if (t.status !== 200) chains.push(`${r.from} -> ${loc} answers ${t.status}`); }
  }
  check('legacy URLs 301 straight to their replacement', bad);
  check('redirect targets answer 200 (no chains)', chains);
  const ads = await get(`${origin}/remote.html?gclid=test123&utm_source=google&utm_medium=cpc`);
  check('Google Ads landing URLs with gclid/utm parameters answer 200', ads.status === 200 ? [] : [`${ads.status}`]);
  const adsRedirect = await get(`${origin}/remote-diagnostics?gclid=test123&utm_source=google`);
  if ([301, 308].includes(adsRedirect.status)) check('redirects keep gclid/utm parameters', /gclid=test123/.test(adsRedirect.location || '') ? [] : [`${adsRedirect.location}`], 'WARN');
}

// ---------------- run + report ----------------
if (LIVE) await liveChecks(); else buildChecks();

const icon = { PASS: 'PASS', WARN: 'WARN', FAIL: 'FAIL' };
const counts = { PASS: 0, WARN: 0, FAIL: 0 };
results.forEach((r) => counts[r.level]++);
let last = '';
for (const r of results) {
  if (r.section !== last) { console.log(`\n== ${r.section}`); last = r.section; }
  const line = `${icon[r.level]}  ${r.msg}`;
  (r.level === 'FAIL' ? console.error : r.level === 'WARN' ? console.warn : console.log)(line);
}
console.log(`\nSEO health (${LIVE ? 'live ' + origin : 'build dist/'}): ${counts.PASS} passed, ${counts.WARN} warnings, ${counts.FAIL} failures.`);

const reportPath = opt('--report');
if (reportPath && reportPath !== true) {
  const md = [`# SEO health: ${LIVE ? origin : 'build'}`, '', `${new Date().toISOString()} · ${counts.PASS} passed · ${counts.WARN} warnings · ${counts.FAIL} failures`, ''];
  let s = '';
  for (const r of results) { if (r.section !== s) { md.push('', `## ${r.section}`, ''); s = r.section; } md.push(`- **${r.level}** ${r.msg.replace(/\|/g, '\\|')}`); }
  writeFileSync(reportPath, md.join('\n') + '\n');
}
const jsonPath = opt('--json');
if (jsonPath && jsonPath !== true) writeFileSync(jsonPath, JSON.stringify({ target: LIVE ? origin : 'dist', at: new Date().toISOString(), counts, results }, null, 1));
process.exit(counts.FAIL && !args.includes('--no-fail') ? 1 : 0);
