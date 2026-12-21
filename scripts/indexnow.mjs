#!/usr/bin/env node
/**
 * IndexNow: tell Bing (and Yandex, Seznam, Naver, Yep) which public URLs were
 * added, changed or removed. Protocol: https://www.indexnow.org/documentation
 *
 * Normal use is automatic: .github/workflows/seo.yml runs this after every push
 * to main with the build of the previous commit and the build of the new one:
 *
 *   node scripts/indexnow.mjs --diff <old-dist> <new-dist> --wait --log indexnow-log.json
 *
 * Only URLs whose content fingerprint (scripts/lib/seo.mjs contentHash) changed,
 * plus added and removed sitemap URLs, are sent, so a CSS-only deploy sends
 * nothing and no unchanged URL is resubmitted. With --wait it first polls the
 * live site until each URL shows the new content (or is gone), so search engines
 * never fetch the old version. URLs that never go live are logged, not sent.
 *
 * Manual:
 *   node scripts/indexnow.mjs --urls https://kaizen-automotive.com/remote.html ...
 *   node scripts/indexnow.mjs --all           every sitemap URL (one-off, e.g. after a relaunch)
 *   add --dry-run to print what would be sent.
 *
 * The key file /<site.indexNowKey>.txt is written by the build and must be live.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../src/data/site.mjs';
import { contentHash, parseSitemap } from './lib/seo.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const after = (f, n = 1) => { const i = args.indexOf(f); return i < 0 ? [] : args.slice(i + 1, i + 1 + n); };
const DRY = has('--dry-run');
const logPath = after('--log')[0];
const log = { at: new Date().toISOString(), endpoint: ENDPOINT, mode: null, added: [], changed: [], removed: [], notLive: [], submitted: [], requests: [] };
const done = (code) => { if (logPath) writeFileSync(logPath, JSON.stringify(log, null, 1)); process.exit(code); };

/** { url: hash } for the indexable pages listed in a build's sitemap. */
export function manifest(distDir) {
  const smPath = join(distDir, 'sitemap.xml');
  if (!existsSync(smPath)) return null;
  const out = {};
  for (const { loc } of parseSitemap(readFileSync(smPath, 'utf8'))) {
    let p = new URL(loc).pathname;
    if (p.endsWith('/')) p += 'index.html';
    const f = join(distDir, p);
    out[loc] = existsSync(f) ? contentHash(readFileSync(f, 'utf8')) : null;
  }
  return out;
}

let urls = [];
let expect = {}; // url -> hash it must show live (null = must be gone)
if (has('--diff')) {
  log.mode = 'diff';
  const [oldDir, newDir] = after('--diff', 2);
  const next = manifest(newDir);
  if (!next) { console.error(`IndexNow: no sitemap in ${newDir}`); done(1); }
  const prev = manifest(oldDir);
  if (!prev) { console.log(`IndexNow: no previous build at ${oldDir}; nothing to compare, nothing sent. Use --all once if needed.`); done(0); }
  for (const [u, h] of Object.entries(next)) { if (!(u in prev)) log.added.push(u); else if (prev[u] !== h) log.changed.push(u); }
  for (const u of Object.keys(prev)) if (!(u in next)) log.removed.push(u);
  urls = [...log.added, ...log.changed, ...log.removed];
  for (const u of [...log.added, ...log.changed]) expect[u] = next[u];
  for (const u of log.removed) expect[u] = null;
  console.log(`IndexNow diff: ${log.added.length} added, ${log.changed.length} changed, ${log.removed.length} removed.`);
} else if (has('--urls')) {
  log.mode = 'urls';
  urls = args.slice(args.indexOf('--urls') + 1).filter((a) => !a.startsWith('--'));
} else if (has('--all')) {
  log.mode = 'all';
  const dist = join(new URL('..', import.meta.url).pathname, 'dist');
  urls = Object.keys(manifest(dist) || {});
} else {
  console.error('Usage: indexnow.mjs --diff <old-dist> <new-dist> [--wait] | --urls <url...> | --all  [--dry-run] [--log file]');
  done(2);
}

const host = new URL(site.url).host;
urls = [...new Set(urls)].filter((u) => { try { return new URL(u).host === host; } catch { return false; } });
if (!urls.length) { console.log('IndexNow: no changed public URLs, nothing sent.'); done(0); }

const UA = 'KaizenIndexNow/1.0 (+https://kaizen-automotive.com)';
const fetchLive = async (u) => {
  try {
    const r = await fetch(u, { redirect: 'manual', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
    return { status: r.status, body: r.status === 200 ? await r.text() : '' };
  } catch (e) { return { status: 0, body: '', error: e.message }; }
};

if (has('--wait') && Object.keys(expect).length) {
  // Wait for Render to publish the deploy: each URL must show its new content (or be gone).
  const deadline = Date.now() + Number(after('--wait-seconds')[0] || 900) * 1000;
  let pending = Object.keys(expect);
  while (pending.length && Date.now() < deadline) {
    const still = [];
    for (const u of pending) {
      const r = await fetchLive(u);
      const ok = expect[u] === null ? r.status !== 200 : r.status === 200 && contentHash(r.body) === expect[u];
      if (!ok) still.push(u);
    }
    pending = still;
    if (pending.length) { console.log(`IndexNow: waiting for deploy, ${pending.length} URL(s) not live yet...`); await new Promise((s) => setTimeout(s, 20000)); }
  }
  // The live key file must be reachable or every engine rejects the request.
  const key = await fetchLive(`${site.url}/${site.indexNowKey}.txt`);
  if (key.status !== 200 || key.body.trim() !== site.indexNowKey) { console.error(`IndexNow: key file not live (${key.status}); nothing sent.`); log.requests.push({ error: 'key file not live', status: key.status }); done(1); }
  log.notLive = pending;
  urls = urls.filter((u) => !pending.includes(u));
  if (pending.length) console.error(`IndexNow: ${pending.length} URL(s) never showed the new content, not sent:\n  ${pending.join('\n  ')}`);
}

if (!urls.length) { console.log('IndexNow: nothing to send.'); done(log.notLive.length ? 1 : 0); }

const body = { host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList: urls };
if (DRY) { console.log(`IndexNow dry run, would send ${urls.length} URL(s):\n  ${urls.join('\n  ')}`); log.submitted = urls; log.requests.push({ dryRun: true }); done(0); }

const MEANING = { 200: 'OK, URLs submitted', 202: 'Accepted, key validation pending', 400: 'Bad request', 403: 'Key not valid (key file missing or wrong)', 422: 'URLs do not belong to the host or key mismatch', 429: 'Too many requests' };
let ok = false;
for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
  let status = 0;
  let text = '';
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    status = r.status;
    text = (await r.text()).slice(0, 500);
  } catch (e) { text = e.message; }
  log.requests.push({ attempt, status, meaning: MEANING[status] || '', response: text, urls: urls.length, at: new Date().toISOString() });
  console.log(`IndexNow attempt ${attempt}: HTTP ${status} ${MEANING[status] || text}`);
  if (status === 200 || status === 202) ok = true;
  else if (status === 429 || status >= 500 || status === 0) await new Promise((s) => setTimeout(s, 5000 * 3 ** (attempt - 1)));
  else break; // 4xx other than 429 will not succeed on retry
}
if (ok) { log.submitted = urls; console.log(`IndexNow: submitted ${urls.length} URL(s):\n  ${urls.join('\n  ')}`); }
done(ok && !log.notLive.length ? 0 : 1);
