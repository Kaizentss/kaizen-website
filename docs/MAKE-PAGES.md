# Manufacturer pages (/makes/&lt;slug&gt;/)

Every make on the Makes page links to its own page once it has one. Pages are
static HTML built from:

- `src/data/makes.mjs`: the 48 makes, logos and factory software (one list for the whole site)
- `src/data/make-pages.mjs`: page content per make (services, modules, requirements, photos, FAQs)
- `src/templates/make.mjs`: the shared page layout

Each page has: overview and factory software, a services table (Remote / Mobile WA / Mail-in),
manufacturer module names, service availability, Our work photos (lightbox), technical
knowledge (programming requirements + Knowledge Center articles), FAQs, and Request Service.
Structured data: WebPage, BreadcrumbList, Service (with an OfferCatalog of the listed services)
and FAQPage. Each page is in sitemap.xml with its own `updated` date and listed in llms.txt.

## Published (17)

Acura, Audi, BMW, Chevrolet, Ford, GMC, Honda, Hyundai, Jeep, Land Rover, Lexus,
Mercedes-Benz, Nissan, Porsche, Ram, Tesla, Toyota.

Rule used: a make gets a page only when Kaizen has its own job photos or OEM software
screens for it on the site, plus confirmed factory software. Services listed per make:

- All published makes: OEM programming, coding, software updates, module replacement and
  initialization, failed programming recovery, pre/post-repair scans, electrical and network
  diagnostics, ADAS calibration (Washington). These are already claimed site-wide.
- Cloning, used-module programming and bench/board-level: only makes on the live Module
  Cloning page list (GM, Ford, Stellantis, Toyota, Honda, Nissan, Hyundai/Kia, BMW,
  Mercedes-Benz, VW/Audi). Porsche, Land Rover and Tesla are left without them.
- Keys (Washington): Toyota, Lexus, Ford, Chevrolet, GMC, Ram, Jeep, Honda, Acura, Nissan,
  Hyundai. Left off BMW, Mercedes-Benz, Porsche, Land Rover, Audi and Tesla until confirmed.
- Tesla: no ADAS, cloning or keys until confirmed.

## Waiting for a page (31)

Alfa Romeo, Bentley, Buick, Cadillac, Chrysler, Daewoo, Dodge, Fiat, Genesis, Hummer,
Infiniti, Isuzu, Jaguar, Kia, Lincoln, Mazda, Mercury, MINI, Mitsubishi, Oldsmobile,
Plymouth, Polestar, Pontiac, Rolls-Royce, Saab, Saturn, Scion, Smart, Subaru, Volkswagen, Volvo.

These stay on the Makes page without a link. Closest to ready (some Kaizen screens on file):
Dodge (wiTECH Durango topology + PCM scan), Kia (Autel network scan), Volkswagen (GTI ADAS
bay + ODIS screens), Mitsubishi (MUT-III configuration screen). Each needs 2 to 4 more job
photos from ShopMonkey and a quick confirmation of services.

## Needs management review

- **Captions.** The request asked for captions; the site-wide rule (2026-12-20) is no visible
  captions. Make pages show a small caption under each photo (`.mk-work__cap`). One CSS line
  hides them if preferred.
- **Photo reuse.** Make pages reuse photos that also appear on Our Work and the Remote viewers.
  No photo repeats within a page.
- **Acura / Lexus cloning**: listed through Honda / Toyota. Confirm.
- **Audi**: component protection wording (online access to VW Group functions).
- **BMW**: key programming (CAS/FEM/BDC) not listed; confirm. MINI and Rolls-Royce need photos.
- **Mercedes-Benz**: only one screen on file (XENTRY quick test). Add job photos. Confirm which
  units Kaizen has cloned and whether key work is offered.
- **Porsche**: add cloning or keys only if Kaizen does them.
- **Ram / Jeep**: wording on security gateway access stays general; confirm AutoAuth / wiTECH SGW.
- **Tesla**: confirm camera calibration, key pairing and cloning before adding.
- **Toyota / Lexus**: smart key registration listed as a Washington service; confirm.

## Adding or changing a page

1. Add an entry to `makePages` in `src/data/make-pages.mjs` keyed by the make's slug
   (`makeSlug(name)`: lowercase, hyphens). Copy an existing entry's shape.
2. Only list services Kaizen performs for that make. Use the make's own module names.
3. Photos: names from `src/data/photos.mjs` (`photos`) and Remote gallery frames (`frames`).
   Keep counts that fill rows (1, 2, 3, 4, 6, 8, 9, 12, 16...). Never use photos with people,
   plates, VINs, customer data, Hexprog or non-OEM software.
4. Set `updated` to today. It is the sitemap `lastmod` for the page.
5. `npm run build && npm run check`.

## Case studies and ReggieWatch findings

Add a Markdown file to `src/content/knowledge/` with front matter `type: case-study` and
`makes: [bmw]` (slugs). It appears automatically under the make's Technical knowledge section,
and the page's sitemap date follows the article's date. Only publish approved, anonymized
jobs: vehicle, module, complaint, what was found, what fixed it. No customer names, no full
VINs. This is the intended path for approved ReggieWatch findings.
