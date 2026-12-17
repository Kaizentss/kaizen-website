#!/usr/bin/env node
/**
 * Submit every URL in dist/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver...).
 * Run after a production deploy:  npm run build && npm run indexnow
 * The key file /<key>.txt must already be live on the site.
 */
import { readFileSync } from 'node:fs';
import { site } from '../src/data/site.mjs';

const xml = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const host = new URL(site.url).host;
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (!res.ok && res.status !== 202) process.exit(1);
