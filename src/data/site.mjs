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
export const site = {
  name: 'Kaizen Automotive',
  legalName: 'Kaizen Automotive LLC',
  url: 'https://kaizen-automotive.com',
  locale: 'en_US',
  descriptor: 'Automotive programming, module cloning & diagnostics',

  phone: {
    display: '206-785-3414',
    e164: '+12067853414',
  },
  email: 'info@kaizen-automotive.com',

  /**
   * Physical address. Intentionally null: the previous Lynnwood address is
   * outdated, and neither the Kent nor the Lynnwood facility may be shown as
   * a customer-facing location without explicit confirmation. When a
   * customer-facing address is confirmed, fill this in and the LocalBusiness
   * schema and contact page will pick it up automatically.
   */
  address: null,
  // address: { street: '', locality: '', region: 'WA', postalCode: '', country: 'US' },

  /** Hours. null until confirmed (VERIFY). Format: schema.org openingHours strings. */
  openingHours: null,

  /** Founding year. null until confirmed (VERIFY). */
  foundingYear: null,

  /** Social / directory profiles used for schema sameAs. Add verified URLs only. */
  sameAs: [],

  /** Washington service area. Shown as areas served, never as office locations. */
  serviceArea: {
    region: 'Washington State',
    regionCode: 'WA',
    summary: 'Greater Puget Sound',
    cities: ['Seattle', 'Bellevue', 'Lynnwood', 'Everett', 'Kent', 'Renton', 'Auburn', 'Tacoma'],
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
    /** Optional GA4 measurement ID (G-XXXXXXX). Add when available. */
    ga4Id: null,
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
   * Crawler policy. Search and user-triggered AI fetchers are always allowed.
   * allowAiTraining controls model-training crawlers (GPTBot, ClaudeBot,
   * Google-Extended, Applebot-Extended, CCBot, etc.). Default true because
   * being present in model knowledge supports brand recognition in AI answers.
   */
  crawlers: {
    allowAiTraining: true,
  },
};

export const year = new Date().getFullYear();
