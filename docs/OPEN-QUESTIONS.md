# Open questions for Kaizen

Everything below needs an answer from Kaizen before launch, or before the related
content can be published. Nothing in this list was guessed on the site: where a
fact is unknown, the page uses neutral wording, and a highlighted review box
appears in the preview build (`npm run preview`). Production builds never show
those boxes.

## Blocking launch

1. **Hosting (answered: Render, behind Cloudflare DNS).** Before merging, set the Render service's build command to `npm run build` and publish directory to `dist`. **Do not merge until that is saved**, or the live site will serve the source folder instead of the built pages. See README "Deploying" and `render.yaml`.
2. **Form delivery.** No form backend exists. Until one is configured, the request form opens the visitor's email app with the request filled in (and says so). Choose one: Formspree, Basin, Netlify Forms, or a custom endpoint, then set `site.forms.endpoint` in `src/data/site.mjs`. File uploads only work with an endpoint.
3. **Customer-facing address.** The Lynnwood address was removed. Is there any address customers should see? If yes, add it to `site.address` and LocalBusiness schema turns on automatically. If no, local SEO runs as a service-area business (Google Business Profile with the address hidden).
4. **How local Washington service is delivered.** Mobile to shops, at a Kaizen facility, or both? Local pages are worded neutrally until confirmed.

## Credentials and capabilities

5. **NASTF wording.** The old site said "NASTF licensed". Confirm the exact credential (for example, NASTF-registered Vehicle Security Professional) so the wording is precise.
6. **OEM software subscriptions.** Which manufacturer platforms does Kaizen hold (e.g. GM Techline Connect/SPS2, Ford FDRS, Stellantis wiTECH 2.0, Toyota Techstream, Honda i-HDS, Nissan CONSULT, Hyundai GDS, Kia KDS, BMW ISTA, Mercedes XENTRY, VW/Audi ODIS)? These are the single strongest technical-authority signals for search and AI systems.
7. **Per-manufacturer capabilities.** For each make, which of: remote OEM programming, local programming, coding, ECM/PCM/BCM/TCM programming, cloning, bench, board-level, recovery, ADAS. Only confirmed makes will get their own manufacturer page.
8. ~~**More makes?**~~ Resolved 2026-12-17: Roy confirmed support for all makes except a few exotics, which are left off the site entirely. Tesla is supported via Toolbox 3. Remaining check: confirm the OEM software names listed per make in src/data/makes.mjs.
9. **Autel Remote Expert.** Is Kaizen a registered expert on the platform? Under what name, so shops can find it?
10. **Interfaces.** Which J2534 devices has Kaizen validated or recommends?
11. **Key programming outside Washington.** The old site said key/immobilizer work is WA only. Does that also apply to immobilizer relearns that are part of remote BCM/ECM programming?
12. **Lockout service.** Still offered? (Removed from the new copy until confirmed.)
13. **Hybrid/EV scope.** Low-voltage diagnostics only, or also high-voltage system work?
14. **"No performance tuning".** Confirm this policy statement is correct.

## Business facts

15. **ADAS and X-Calibrate ADAS.** Which ADAS work is sold as Kaizen Automotive and which as X-Calibrate ADAS? Should either site link to the other? Static calibration needs target systems and floor space; confirm the setup.
16. **Founding year, team bios, photos.** Real names, roles, experience and training of the technicians, and real photos of the team, equipment, programming setups and calibration bay. No stock or AI images are used on the site.
17. **Hours** for the contact page and schema.
18. **Turnaround and pricing** for mail-in and remote sessions, if you want them published (even "typical bench time: same day" helps conversion).
19. **Profiles to link** as `sameAs`: Google Business Profile, Yelp, Facebook, LinkedIn, YouTube, BBB, Autel expert profile.
20. **Stats from the old site** ("10+ years", "3000+ vehicles", "2 locations") were removed. Re-add years in business and vehicle counts only if you can stand behind them.
21. **Analytics.** Only the Google Ads tag (AW-18041370833) was found. Is there a GA4 property? If so, add its ID to `site.tracking.ga4Id`. Which Google Ads conversion action should fire on calls and form submissions?

## Content

22. **Case studies.** Send 3 to 5 real jobs to start (vehicle, module, complaint, what was found, what fixed it, photos). They will be anonymized: no customer names, no full VINs. See `docs/CONTENT-GUIDE.md`.
