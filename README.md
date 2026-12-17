# kaizen-automotive.com

Static website for Kaizen Automotive. No frameworks and no npm dependencies:
a small Node build script renders every page to plain HTML in `dist/`.

## Commands

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview build: `noindex`, plus highlighted boxes marking content that needs confirmation |
| `npm run check` | Checks `dist/`: broken links, titles/descriptions, headings, JSON-LD, canonicals, legacy URLs |
| `npm run serve` | Serves `dist/` at http://localhost:4173 |
| `npm run indexnow` | Submits sitemap URLs to IndexNow after a production deploy |

Requires Node 18 or newer.

## Deploying

Configure the host with **build command** `npm run build` and **publish directory** `dist`.
`dist/_redirects` and `dist/_headers` are picked up automatically by Netlify and Cloudflare Pages.

## Where things live

```
src/data/site.mjs        Business info, phone, email, service area, tracking IDs, form endpoint, crawler policy
src/data/services.mjs    All service page content (one entry = one page)
src/data/makes.mjs       Manufacturer directory
src/content/knowledge/   Knowledge Center articles (Markdown)
src/templates/           Page templates
src/lib/                 HTML helpers, Markdown parser, JSON-LD builders
src/assets/              CSS, JS, fonts, images
scripts/                 build, check, serve, indexnow
docs/                    Open questions, SEO/AEO strategy and measurement, content guide
redirects.txt            Permanent redirects (copied to dist/_redirects)
```

Change business details once in `src/data/site.mjs`; every page, footer, schema
block, `robots.txt` and `llms.txt` updates on the next build.

## URLs

The five original URLs are preserved exactly: `/`, `/electrical-diagnostics.html`,
`/key-programming.html`, `/module-cloning.html`, `/remote-diagnostics.html`.

## Fonts

Archivo and IBM Plex Mono, self-hosted, both under the SIL Open Font License.
