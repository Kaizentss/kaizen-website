# Indexing, crawlers and IndexNow

How kaizen-automotive.com stays crawlable and how new pages get discovered.

## What runs automatically

| When | What | Where |
|---|---|---|
| Every build (`npm run build`, Render included) | Build, then the SEO health check on `dist/`. A FAIL stops the build, so Render keeps the previous deploy live. | `scripts/seo-health.mjs` |
| Every pull request | Build + `check.mjs` + SEO health check; report in the run summary. | `.github/workflows/seo.yml` |
| Every push to main | Builds the previous and new commit, waits until Render serves the new content, sends only added / changed / removed URLs to IndexNow, then checks the live site. Log + report saved as a run artifact (90 days). | same |
| Every Monday 8:17 am PT | Live SEO health check. A failure emails the repository owner. | same |

## Rules for changes

- **Sitemap** is generated from the page list in `scripts/build.mjs`; new pages appear and removed pages drop out on the next build. Never hand-edit `dist/sitemap.xml`.
- **lastmod** comes from `src/data/lastmod.json`: a page's date only moves when its title, description, visible text or images change. Run `npm run build` locally before committing a content change and commit the updated `lastmod.json` (the health check warns if you forget).
- **Retired URLs**: add the 301 to `render.yaml` *and* `redirects.txt`, and add the same rule in the Render dashboard (live service > Redirects/Rewrites). Do not leave a file at the old path: Render serves files before redirect rules. Point to the closest replacement page, never the homepage by default.
- **Crawler policy** lives in `src/data/crawlers.mjs` and `site.crawlers` in `src/data/site.mjs`. Cloudflare prepends its own managed block to robots.txt, so the two must agree (the live check fails on any crawler that gets both Allow and Disallow).

## Commands

```
npm run seo                      # check dist/
npm run seo:live                 # check the live site (needs network)
node scripts/indexnow.mjs --urls https://kaizen-automotive.com/remote.html   # send specific URLs
node scripts/indexnow.mjs --all --dry-run                                   # list every sitemap URL
```

Manual full IndexNow submission (one-off, e.g. after a relaunch): GitHub > Actions > "SEO health and IndexNow" > Run workflow > tick `submit_all`.

Resend chosen URLs (e.g. a submission that failed): same Run workflow form, put the full URLs, space-separated, in `urls`.

After a push the live check first waits (up to 15 min) until https://kaizen-automotive.com/build.txt shows the pushed commit SHA. If it never does, the run fails: the Render deploy failed or a newer push replaced it.

## Monitoring (monthly, 15 minutes)

1. Google Search Console > Pages: "Discovered/Crawled - currently not indexed" and "Duplicate, Google chose different canonical". Inspect any priority page listed.
2. Search Console > Sitemaps: status Success, discovered count matches the sitemap.
3. Bing Webmaster Tools > Sitemaps, IndexNow (submitted URLs), AI Performance (Copilot citations).
4. Cloudflare > Security rules: custom rule "Allow PerplexityBot (search indexer) from Perplexity IPs" lists the IPs in https://www.perplexity.ai/perplexitybot.json; update it if that file changes (Cloudflare's training-crawler block otherwise stops PerplexityBot).
5. Cloudflare > AI Crawl Control: search / answer crawlers (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot, Applebot, DuckDuckBot) show allowed traffic, not blocked.
6. Latest "SEO health and IndexNow" run is green.
