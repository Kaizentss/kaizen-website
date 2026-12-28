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

## Published (48, Roy 2026-12-21: "Make one for every make")

Every make in `makes.mjs` has a page. 17 have Kaizen job photos or OEM screens under
Our work (Acura, Audi, BMW, Chevrolet, Ford, GMC, Honda, Hyundai, Jeep, Land Rover, Lexus,
Mercedes-Benz, Nissan, Porsche, Ram, Tesla, Toyota). Dodge, Kia, Mitsubishi and Volkswagen have
one or two screens. The other 27 have no Our work section until photos are added.

Services listed per make:

- Current makes: OEM programming, coding, software updates, module replacement and
  initialization, failed programming recovery, pre/post-repair scans, electrical and network
  diagnostics, ADAS calibration (Washington). These are already claimed site-wide.
- Cloning, used-module programming and bench/board-level: only makes in the groups on the live
  Module Cloning page (GM, Ford, Stellantis, Toyota, Honda, Nissan, Hyundai/Kia, BMW,
  Mercedes-Benz, VW/Audi), which also covers Buick, Cadillac, Lincoln, Mercury, Chrysler, Dodge,
  Plymouth, Fiat, Alfa Romeo, Kia, Genesis, Infiniti, Scion, legacy GM makes, MINI, Smart,
  Volkswagen and Bentley. Left off Porsche, Land Rover, Jaguar, Tesla, Mazda, Subaru,
  Mitsubishi, Volvo, Polestar, Rolls-Royce, Isuzu. Daewoo and Saab list cloning as their main
  service (confirm).
- Legacy makes (Pontiac, Saturn, Hummer, Oldsmobile, Mercury, Plymouth, Scion, Daewoo, Saab,
  Smart): no ADAS; focus on programming where possible plus used-module cloning.
- Keys (Washington): Toyota, Lexus, Ford, Chevrolet, GMC, Ram, Jeep, Honda, Acura, Nissan,
  Hyundai only. Left off every other make until confirmed.
- Tesla: no ADAS, cloning or keys until confirmed.

## Needs management review

- **31 makes added without Kaizen photos.** Their content is factory software, module names and
  requirements. Each entry's `review` list (shown with KAIZEN_REVIEW=1) names what to confirm.
  Biggest asks: keys per make, cloning on Daewoo/Saab, Plymouth (DRBIII) method, Isuzu truck scope,
  Cadillac Super Cruise wording, Fiat 124 Spider and Scion FR-S software.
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

## Remote programming block

Makes on the price list show "Remote <make> programming for repair shops". Common jobs and equipment
overrides live in `src/data/make-remote.mjs`; model-year limits come from the notes in
`src/data/pricing.mjs`. Say what is done, never how, and never imply that every vehicle is supported.

Case study front matter: `delivery: remote | in-person`, only when the job ticket records it;
`software`, only when the article already shows it; `collision: yes` for collision-related jobs.

## Case studies and ReggieWatch findings

Add a Markdown file to `src/content/knowledge/` with front matter `type: case-study` and
`makes: [bmw]` (slugs). It appears automatically under the make's Technical knowledge section,
and the page's sitemap date follows the article's date. Only publish approved, anonymized
jobs: vehicle, module, complaint, what was found, what fixed it. No customer names, no full
VINs. This is the intended path for approved ReggieWatch findings.

## Priority makes: `src/data/make-focus.mjs`

Quick answers, the request button label, four more replacement jobs and the "New, used or remanufactured" section come from this file. A make without an entry keeps the standard page. The GM tool page (`/gm-sps2-programming.html`) is `src/templates/gm.mjs`. Only list modules and services the make already has in `make-pages.mjs`.
