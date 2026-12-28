/**
 * Central business information.
 *
 * Every page, schema block, footer, sitemap and robots.txt reads from this
 * file. Change a phone number, email or service area here and it updates
 * site-wide on the next build.
 *
 * Anything marked VERIFY needs confirmation from Kaizen before launch.
 * See docs/OPEN-QUESTIONS.md.
 */
/** Shown wherever remote session equipment is listed (Roy 2026-12-23). */
export const equipmentNote = 'All equipment is verified case by case before the session.';

/** The shop needs one of these for a remote session. Always shown as a list, never one long line (Roy 2026-12-23). */
export const equipmentOptions = [
  { t: 'Windows 10 or 11 laptop', d: 'with an OEM VCI, J2534 VCI or ENET OBD cable' },
  { t: 'Autel tablet', d: 'with Remote Expert' },
  { t: 'TOPDON RLink Lite', d: '' },
];
/** Also needed for every remote session, whichever setup the shop uses. Same wording on every page. */
export const sessionNeeds = [
  { t: 'Wired internet', d: 'at the vehicle' },
  { t: 'Programming power supply', d: 'to hold battery voltage for the whole session' },
  { t: 'VIN and module details', d: 'including new, used or remanufactured' },
];
export const equipmentList = equipmentOptions.map((o) => [o.t, o.d].filter(Boolean).join(' '));

export const site = {
  name: 'Kaizen Automotive',
  legalName: 'Kaizen Automotive LLC',
  url: 'https://kaizen-automotive.com',
  locale: 'en_US',
  descriptor: 'Automotive programming, module cloning & diagnostics',
  /** One-line identity, used in schema, llms.txt and the Services and Contact pages. Keep all of them the same. */
  identity: 'Kaizen Automotive is one independent company based in Lynnwood, Washington. It programs vehicle modules remotely for repair shops nationwide, works on site and at its Lynnwood center in Washington, and takes modules by mail.',
  /** The name on the Autel Remote Expert platform (Roy 2026-12-20). Same company, so schema lists it as an alternate name. */
  platformName: 'Kaizen RemoteExpert',

  phone: {
    display: '206-785-3414',
    e164: '+12067853414',
    /** Roy 2026-12-20 */
    note: 'Text preferred, calls welcome.',
  },
  email: 'info@kaizen-automotive.com',

  /** Request Service goes to Kaizen's Reggie request form (Roy 2026-12-19). */
  requestUrl: 'https://reggiepay.app/r/1fc1f358263346ea914d3e67fe32b1f0',

  /** Calibration and Diagnostics Center. Address confirmed and published by Roy 2026-12-19. */
  address: { name: 'Calibration and Diagnostics Center', street: '2006 196th St SW', suite: 'Suite 108', locality: 'Lynnwood', region: 'WA', postalCode: '98036', country: 'US' },
  mapUrl: 'https://www.google.com/maps?q=2006+196th+St+SW+Suite+108+Lynnwood+WA+98036',

  /** Hours (Roy 2026-12-20). Remote = Pacific Time. openingHours = the Lynnwood shop (schema.org format). */
  hours: [
    { label: 'Remote services', text: 'Mon–Fri, 5 am – 6 pm Pacific' },
    { label: 'Lynnwood shop', text: 'Tue–Fri, 8 am – 5:30 pm' },
  ],
  openingHours: ['Tu-Fr 08:00-17:30'],
  remoteHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '05:00', closes: '18:00' },

  /** Established 2019 in Seattle, Washington (Roy 2026-12-19). */
  foundingYear: 2019,
  foundingCity: 'Seattle, Washington',

  /** Social / directory profiles used for schema sameAs. Add verified URLs only. */
  sameAs: [
    // Google Business Profile (Lynnwood, verified) and Facebook page (Roy 2026-12-21).
    'https://www.google.com/maps?cid=7692425869651559861',
    'https://www.facebook.com/p/Kaizen-Automotive-LLC-100075967978000/',
  ],

  /** Washington service area. Shown as areas served, never as office locations. */
  serviceArea: {
    region: 'Washington State',
    regionCode: 'WA',
    summary: 'Greater Puget Sound',
    // North to south along I-5, Arlington to Olympia (Roy 2026-12-19). Keep an even count (2-col grid).
    cities: ['Arlington', 'Marysville', 'Lake Stevens', 'Everett', 'Mukilteo', 'Mill Creek', 'Lynnwood', 'Bothell', 'Shoreline', 'Seattle', 'Bellevue', 'Renton', 'Kent', 'Auburn', 'Federal Way', 'Tacoma', 'Puyallup', 'Lakewood', 'Lacey', 'Olympia'],
    // The same 20 cities by region (Roy 2026-12-23). Keep in step with `cities`.
    // `note` = the practical difference for a shop there (collision page only). Facts only: one location, Lynnwood.
    regions: [
      { name: 'Snohomish County', cities: ['Arlington', 'Marysville', 'Lake Stevens', 'Everett', 'Mukilteo', 'Mill Creek', 'Lynnwood'], note: 'Closest to our Lynnwood center. We come to you, or you drop off.' },
      { name: 'Seattle', cities: ['Seattle', 'Shoreline'], note: 'Mobile to your shop, or bring it up I-5 to Lynnwood.' },
      { name: 'Eastside', cities: ['Bellevue', 'Bothell'], note: 'Mobile to your shop. BMW, Mercedes-Benz, Audi, Porsche and Tesla included.' },
      { name: 'South King County', cities: ['Renton', 'Kent', 'Auburn', 'Federal Way'], note: 'We come to you, so the vehicle stays at your shop.' },
      { name: 'South Sound', cities: ['Tacoma', 'Puyallup', 'Lakewood', 'Lacey', 'Olympia'], note: 'We come to you. Scans and programming can also be done remotely.' },
    ],
  },

  /** Credentials stated on the previous site by the owner. VERIFY exact wording. */
  credentials: {
    nastf: true,
  },

  /** Founder, as written by Roy for the About page (2026-12-19). */
  founder: {
    name: 'Gino Roy',
    jobTitle: 'Founder',
    credentials: ['Toyota Master Diagnostic Technician', 'ASE A1–A8 and L1 certified'],
  },

  /** Equipment Kaizen has stated it uses (from previous site). Extend only with verified items. */
  equipment: [
    { label: 'Diagnostic platform', detail: 'Autel MaxiSYS' },
    { label: 'OEM software', detail: 'Manufacturer diagnostic and programming software over J2534 pass-thru and OEM interfaces' },
    { label: 'Bench work', detail: 'Bench and board-level module programming equipment' },
    { label: 'Electrical', detail: 'Electrical test equipment, OEM wiring information and wiring harness tools' },
  ],

  tracking: {
    /** Existing Google Ads tag. Preserved from the original site. */
    googleAdsId: 'AW-18041370833',
    /** GA4 property "kaizen-automotive.com" (account Kaizen Automotive, created 2026-12-20 under gino.roy@).
     *  On any host other than site.url (preview, localhost) it runs in debug_mode, which GA4's
     *  developer-traffic filter keeps out of reports. */
    ga4Id: 'G-26JZZB97K2',
  },

  /**
   * Service request form delivery.
   * endpoint: a URL that accepts multipart/form-data POSTs and returns 2xx on
   * success (e.g. Formspree, Basin, Netlify Forms, or a custom endpoint).
   * While null, the form composes an email to `email` instead and says so.
   * The site never shows a "sent" message unless the endpoint confirms it.
   */
  forms: {
    endpoint: null,
    maxUploadMB: 10,
  },

  /** IndexNow key (public by design; served at /<key>.txt). */
  indexNowKey: 'b6f1c3e2a4d84f0e9a7c5b2d1e3f4a6c',

  /**
   * Crawler policy (bot lists in src/data/crawlers.mjs). Search engines and AI
   * search / answer crawlers are always allowed.
   * allowAiTraining: model-training crawlers (GPTBot, ClaudeBot, CCBot, ...).
   * allowGoogleExtended: Gemini training + grounding outside Google Search.
   * Both false to match Cloudflare (AI Crawl Control blocks training crawlers at
   * the edge and its managed robots.txt disallows them). Change both places together.
   */
  crawlers: {
    allowAiTraining: false,
    allowGoogleExtended: false,
  },
};

/** The four ways to get service. One company; shown on Services and Contact, and in the Organization schema. */
export const deliveryModes = [
  { t: 'Remote programming', where: 'Nationwide', d: 'We program through the equipment at your shop.', href: '/remote.html', name: 'Remote OEM programming' },
  { t: 'Mobile', where: 'Washington', d: 'We come to your shop, Arlington to Olympia.', href: '/mobile.html', name: 'Mobile programming, ADAS calibration and diagnostics' },
  { t: 'Lynnwood center', where: 'Lynnwood, WA', d: 'Bring the vehicle to us. Tue–Fri, 8 am – 5:30 pm.', href: '/about.html#washington', name: 'Calibration and Diagnostics Center services' },
  { t: 'Mail-in', where: 'Nationwide', d: 'Ship the module. It comes back ready to install.', href: '/mail-in.html', name: 'Mail-in module services' },
];

export const year = new Date().getFullYear();
