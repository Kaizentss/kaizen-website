# Search, answer-engine and AI visibility strategy

Goal: make Kaizen a credible, citable answer when someone who has never heard of
Kaizen asks a search engine or AI assistant who can remotely program, clone or
recover an automotive module, and the go-to local specialist for programming,
electrical diagnostics and ADAS in Greater Puget Sound.

No search engine or AI platform guarantees placement. This plan builds the
foundation that makes Kaizen eligible and keeps improving it.

## 1. What was built (technical foundation)

| Area | Implementation |
|---|---|
| Crawlability | Every page is static HTML. No content depends on JavaScript. |
| robots.txt | Explicit allow for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, DuckAssistBot, Applebot and others (`src/data/crawlers.mjs`). Training crawlers and Google-Extended are separate groups set by `site.crawlers`, kept in line with Cloudflare's managed robots.txt. See docs/INDEXING.md. |
| Sitemap | `sitemap.xml` generated on every build; lastmod changes only when page content changes (`src/data/lastmod.json`). |
| llms.txt | Plain-language summary of services, coverage and key URLs at `/llms.txt`. |
| Structured data | Organization (LocalBusiness only once an address is confirmed), WebSite, WebPage, BreadcrumbList, Service (with areaServed: US for remote, WA cities for local), FAQPage, Article/TechArticle, ItemList. All generated from the same data as the visible text. |
| Metadata | Unique title (≤ 65 chars) and description (70–160 chars) per page, canonical, Open Graph, Twitter card, theme colour, manifest. Enforced by `npm run check`. |
| URLs | Original URLs preserved exactly. New pages use short descriptive `.html` slugs. |
| Performance | One CSS file (~40 KB, ~9 KB gzipped), one 8 KB JS file, self-hosted variable font, no frameworks, no third-party scripts except the existing Google tag. |
| Accessibility | Semantic landmarks, skip link, one h1 per page, labelled form fields with inline errors, visible focus, reduced-motion support. |
| Errors | Custom 404 page with links to top pages. |
| Indexing | IndexNow sends only changed URLs after each deploy (GitHub Actions); SEO health check on every build and weekly on the live site. |

## 2. Content architecture

- **Service pages** answer, in this order: what it is, who it is for, problems it solves, vehicles, requirements, availability, process, how to request, FAQs, related services. Every page has a question-shaped H2 ("What is ...?") and an FAQ block, which is the format AI answers extract.
- **Nationwide vs Washington** is explicit on every page (eyebrow, facts panel, coverage section, schema areaServed), so assistants do not tell a shop in Texas that Kaizen is "a Seattle shop", or tell a Seattle driver that ADAS is remote.
- **Consolidation.** ECU + ECM/PCM, recovery + flash correction, and static + dynamic + camera/radar ADAS are single pages with distinct sections. Splitting them would create near-duplicate pages, which hurts rather than helps.
- **Knowledge Center** holds the depth: requirements, compatibility, failure modes, case studies. It links into services; services list related articles automatically.

## 3. Query map (unbranded intent)

| Intent | Example queries | Target page |
|---|---|---|
| Remote programming provider | who offers remote automotive programming nationwide; remote OEM programming service; remote dealer-level programming for shops | remote-oem-programming |
| Module-specific | remote PCM programming; program replacement BCM remotely; TCM programming service; ECU VIN programming | remote-ecu-programming, remote-bcm-programming, remote-tcm-programming |
| Equipment-specific | J2534 programming service; use my J2534 with OEM software; Autel Remote Expert provider | j2534-remote-programming, autel-remote-expert |
| Used / cloned modules | where can I get an ECU cloned; clone used BCM; used TCM won't work; module cloning mail-in | module-cloning, mail-in-module-programming, knowledge/used-module-clone-or-program |
| Failure recovery | bricked ECU after flash; recover failed ECM programming; module no communication after update | failed-module-recovery, knowledge/interrupted-flash-recovery |
| Board-level | ECU board-level repair; read EEPROM from dead module | board-level-programming |
| Manufacturer-specific | BMW module programming remote; Ford PCM programming service; Mercedes SCN coding remote | manufacturers (and future per-make pages once capabilities are verified) |
| Collision sublet (WA) | sublet ADAS calibration for body shops; collision sublet programming Washington; who does pre and post-repair scans for collision shops; mobile programming for dealerships | collision-sublet-services, mobile |
| Local WA | ADAS calibration near Seattle; automotive electrical diagnostics Seattle; CAN bus diagnostics Washington; dealer-level programming Washington | adas-calibration, electrical-diagnostics, can-bus-network-diagnostics, local-oem-programming, washington-service-area |
| Problem-specific | U-code lost communication diagnosis; parasitic draw specialist; no start security light after BCM replacement | knowledge/diagnosing-u-codes, electrical-diagnostics, key-programming |

**Next content to add** (highest value first): per-manufacturer pages for verified makes; case studies per priority service; "programming requirements by manufacturer" reference; "ADAS calibration after windshield replacement" (once ADAS/X-Calibrate split is confirmed); "parasitic draw diagnosis" guide.

## 4. Competitive landscape (Dec 2026)

- **Platform providers** (Opus IVS remote programming, asTech/Repairify, LKQ Elitek, Autel Remote Expert marketplace) dominate "remote programming" results. They sell proprietary hardware or subscriptions. Kaizen's angle: works with the shop's existing J2534/Autel equipment, has a named specialist, and adds mail-in bench, board-level and cloning, which most platforms do not.
- **Cloning / mail-in** results are mostly marketplace listings and thin small-shop pages with little technical explanation. A well-structured, honest, technically detailed cloning section is a real content-quality advantage.
- **Local Seattle-area** results for ADAS and electrical diagnostics are mostly general repair shops and glass companies. A specialist positioning plus Google Business Profile is the opportunity.

## 5. Authority and citations (off-site, ongoing)

AI assistants recommend businesses they can corroborate in several places.

1. **Google Business Profile** as a service-area business with the exact name, phone, categories (e.g. "Auto electrical service", "Auto repair shop"), service list, service areas, photos of real work, and a link to the site. Ask satisfied customers for reviews on Google (never write or incentivize them).
2. **Bing Places** and **Apple Business Connect**, with identical name/phone/website.
3. **Consistent NAP** everywhere: Kaizen Automotive · 206-785-3414 · kaizen-automotive.com. Remove the old Lynnwood address from every directory listing.
4. **Industry presence**: diag.net, iATN and technician forums (helpful answers, not promotion), trade-press features, Autel Remote Expert profile, supplier or training partner listings.
5. **YouTube**: short real technical videos (setup for a remote session, cloning bench, a recovery). Video is heavily cited by AI Overviews.
6. Add every real profile URL to `site.sameAs` so schema ties them together.

## 6. Measurement plan

| Metric | Tool | Baseline / target cadence |
|---|---|---|
| Indexed pages, crawl errors, Core Web Vitals | Google Search Console, Bing Webmaster Tools | Weekly for the first month, then monthly |
| Unbranded impressions and clicks | GSC Performance, filtered to queries **not** containing "kaizen" | Monthly. Segment by: remote programming, cloning, module-specific, WA local (regex filters below) |
| Organic sessions and landing pages | GA4 (once configured) | Monthly |
| AI referral traffic | GA4 session source matching `chatgpt.com|openai|perplexity|claude.ai|gemini.google|copilot.microsoft|bing.com/chat|grok` | Monthly |
| Qualified inquiries | Form submissions + click_to_call events (already instrumented with `data-track`) mapped to Google Ads conversions | Weekly |
| Conversion rate | Inquiries ÷ sessions on service pages | Monthly |
| AI answer presence | Manual prompt panel (below) | Monthly, same prompts, logged in a sheet |

GSC regex filters: remote `remote|j2534|autel|pass.?thru`; cloning `clon|used (ecu|ecm|pcm|bcm|tcm)|mail.?in`; local `seattle|bellevue|lynnwood|everett|kent|renton|auburn|tacoma|washington|wa\b`.

**AI prompt panel** (run monthly in ChatGPT, Claude, Gemini, Perplexity, Copilot, Grok and Google AI Mode; record whether Kaizen is mentioned, cited, or linked):

1. Who offers remote automotive programming nationwide?
2. Who can program a replacement BCM remotely?
3. Where can I get an ECU cloned by mail?
4. Who can recover an ECU that failed during programming?
5. Who provides Autel Remote Expert services?
6. Who offers J2534 remote programming for independent shops?
7. Who does ADAS calibration near Seattle?
8. Who provides automotive CAN bus diagnostics in Washington State?

## 7. Launch checklist

- [ ] Render service set to build `npm run build`, publish `dist`; redirects and headers from `render.yaml` added; PR preview reviewed
- [ ] `npm run check` passes
- [ ] Google Ads tag fires on all pages (Tag Assistant)
- [ ] Verify domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`
- [ ] `npm run indexnow` after deploy
- [ ] Rich Results Test on home, one service page and one article
- [ ] Update Google Business Profile, Bing Places, Apple Business Connect (remove old address)
- [ ] Submit a test request through the form and confirm delivery
