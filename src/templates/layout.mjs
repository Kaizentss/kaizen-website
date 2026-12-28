import { html, raw, inline } from '../lib/html.mjs';
import { site, year } from '../data/site.mjs';
import { national, washington, bySlug } from '../data/services.mjs';
import { collision, COLLISION_PATH } from '../data/collision.mjs';
import { categories } from '../data/categories.mjs';
import { abs, graph, organization, website } from '../lib/schema.mjs';
import { manifest, alt as photoAlt } from '../data/photos.mjs';
import { readFileSync as readLogos } from 'node:fs';

const logoSizes = JSON.parse(readLogos(new URL('../assets/logos/logos.json', import.meta.url), 'utf8'));
const logoSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
/** Manufacturer logo (decorative next to the make name). */
export function makeLogo(name, cls = 'make-logo') {
  const slug = logoSlug(name); const sz = logoSizes[slug];
  if (!sz) return '';
  return html`<img class="${cls}" src="/assets/logos/${slug}.webp" width="${sz[0]}" height="${sz[1]}" alt="" loading="lazy" decoding="async">`;
}

// PREVIEW = noindex only (preview host). REVIEW = review boxes, banner, photo labels and drafts;
// off by default since Roy approved the site for launch (2026-12-20). KAIZEN_REVIEW=1 brings them back.
export const PREVIEW = process.env.KAIZEN_PREVIEW === '1';
export const REVIEW = process.env.KAIZEN_REVIEW === '1';

/** Cache-busting version for CSS/JS, set by the build. */
export const assetVersion = { v: '1' };

const telLink = (cls = '') => html`<a href="tel:${site.phone.e164}" class="${cls}" data-track="phone">${site.phone.display}</a>`;
const smsLink = (cls = '', label = 'Text') => html`<a href="sms:${site.phone.e164}" class="${cls}" data-track="sms">${label}</a>`;
/** Hero phone button (Roy 2026-12-20): text preferred, calls welcome. Opens a text; the note says calls are fine too. */
const phoneButton = () => html`<a class="btn btn--ghost btn--phone" href="sms:${site.phone.e164}" data-track="sms" aria-label="Text ${site.phone.display} (text preferred, calls welcome)"><span class="btn__stack"><span>${site.phone.display}</span><small>${site.phone.note}</small></span></a>`;
const phoneNote = () => html`<span class="phone-note">${site.phone.note}</span>`;
const mailLink = (cls = '') => html`<a href="mailto:${site.email}" class="${cls}" data-track="email">${site.email}</a>`;
const addrText = () => (site.address ? `${site.address.street}, ${site.address.suite}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}` : '');
const addrLink = (cls = '', lines = false) => (site.address ? html`<a href="${site.mapUrl}" class="${cls}" target="_blank" rel="noopener" data-track="map">${lines ? html`${site.address.street}, ${site.address.suite}<br>${site.address.locality}, ${site.address.region} ${site.address.postalCode}` : addrText()}</a>` : '');
/** Request form needs a VIN; this is the way in for everything else. Tracked as a call or text, like the other phone links. */
export const noVin = (lead = 'No VIN yet, or a general question?') => html`<p class="novin">${lead} ${smsLink('link-strong', 'Text')} or ${telLink('link-strong')}.</p>`;

/**
 * Quick answers under the hero of every landing page: [question, answer] pairs (inline markdown),
 * then "How to request" with the request link and the call/text option. Keep 5 pairs, so the grid is full.
 */
export const quickAnswers = (items, { track, label = 'Request service' }) => html`<section class="quick" aria-labelledby="quick-h">
    <h2 class="sr-only" id="quick-h">Quick answers</h2>
    <dl class="glance glance--6">${items.map(([k, v]) => html`<div><dt>${k}</dt><dd>${inline(v)}</dd></div>`)}<div><dt>How to request</dt><dd><a href="${requestHref()}" data-track="cta-${track}-quick">${label}</a> with the VIN. No VIN yet? ${smsLink('', 'Text')} or call ${telLink()}.</dd></div></dl>
  </section>`;
/** Small comparison table that stacks on phones. First column is the row header; cells accept inline markdown. */
export const needTable = ({ head, rows }) => html`<table class="kit__table need-table"><thead><tr>${head.map((h) => html`<th scope="col">${h}</th>`)}</tr></thead><tbody>${rows.map(([a, ...rest]) => html`<tr><th scope="row">${inline(a)}</th>${rest.map((c, i) => html`<td data-l="${head[i + 1]}">${inline(c)}</td>`)}</tr>`)}</tbody></table>`;
export { telLink, smsLink, phoneButton, phoneNote, mailLink, addrLink, addrText };

export const url = (slug) => `/${slug}.html`;

/** Review-only placeholder. Never rendered in production builds. */
export function verifyBox(notes, title = 'Needs confirmation before launch') {
  if (!REVIEW || !notes || !notes.length) return '';
  return html`<aside class="verify" role="note"><p class="verify__title">${title}</p><ul>${notes.map((n) => html`<li>${n}</li>`)}</ul></aside>`;
}

/** Wordmark: AUTOMOTIVE letters spread to exactly the width of KAIZEN, so both lines are centered on each other. */
const brandWord = () => raw(`<span class="brand__word"><span class="brand__name">Kaizen</span><span class="brand__sub" aria-label="Automotive">${[...'AUTOMOTIVE'].map((l) => `<span aria-hidden="true">${l}</span>`).join('')}</span></span>`);

export function mark(size = 40, cls = 'mark') {
  return html`<picture class="${cls}"><source srcset="/assets/img/kaizen-mark-96.webp 1x, /assets/img/kaizen-mark-192.webp 2x" type="image/webp"><img src="/assets/img/kaizen-mark-96.png" width="${size}" height="${size}" alt="" decoding="async"></picture>`;
}

/**
 * Responsive photo. Falls back to a branded placeholder when the photo
 * has not been added yet (labelled only in preview builds).
 */
export function photo(name, { cls = '', sizes = '100vw', eager = false, label = '', square = false } = {}) {
  const m = name && manifest[name];
  if (m && square && m.sq) {
    return html`<picture class="${cls}"><source type="image/webp" srcset="/assets/photos/${name}-sq.webp"><img src="/assets/photos/${name}-sq.jpg" width="600" height="600" alt="${photoAlt[name] || ''}" loading="lazy" decoding="async"></picture>`;
  }
  if (!m) {
    return html`<div class="ph ${cls}" role="presentation">${REVIEW && label ? html`<span class="ph__label">Photo: ${label}</span>` : ''}</div>`;
  }
  const base = `/assets/photos/${name}`;
  const w800 = Math.min(800, m.w);
  const h800 = Math.round((m.h * w800) / m.w);
  const webp = m.large ? `${base}-800.webp 800w, ${base}-1600.webp ${Math.min(1600, m.w)}w` : `${base}-800.webp ${w800}w`;
  return html`<picture class="${cls}"><source type="image/webp" srcset="${webp}" sizes="${sizes}"><img src="${base}-800.jpg" width="${w800}" height="${h800}" alt="${photoAlt[name] || ''}" ${raw(eager ? 'fetchpriority="high"' : 'loading="lazy"')} decoding="async"></picture>`;
}

export function button(href, label, variant = 'primary', attrs = '') {
  return html`<a class="btn btn--${variant}" href="${href}" ${raw(attrs)}><span>${label}</span><svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>`;
}

// Every Request Service button opens the Reggie request form (Roy 2026-12-19).
export const requestHref = () => site.requestUrl;

function header(current) {
  const link = (href, label, key) => html`<li class="nav__item"><a class="nav__link" href="${href}"${current === key ? raw(' aria-current="page"') : ''}>${label}</a></li>`;
  return html`<header class="site-header" data-header>
  <div class="site-header__inner">
    <a class="brand" href="/" aria-label="${site.name} home">${mark(52)}${brandWord()}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle><span class="sr-only">Menu</span><span class="nav-toggle__bars" aria-hidden="true"></span></button>
    <nav class="nav" id="site-nav" aria-label="Main">
      <ul class="nav__root">
        <li class="nav__item nav__item--menu">
          <button class="nav__trigger" type="button" aria-expanded="false" aria-controls="nav-services"${current === 'services' ? raw(' data-current') : ''}>Services<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
          <div class="nav__panel nav__panel--narrow" id="nav-services">
            <ul class="nav__list nav__list--one">${categories.map((c) => html`<li><a href="${url(c.slug)}"><span class="nav__name">${c.name}</span><span class="nav__sum">${c.navSum}</span></a></li>${c.id === 'mobile' ? html`<li><a href="${COLLISION_PATH}"><span class="nav__name">${collision.navName}</span><span class="nav__sum">${collision.navSum}</span></a></li>` : ''}`)}</ul>
            <a class="nav__all" href="/services.html">All services</a>
          </div>
        </li>
        ${link('/work.html', 'Our Work', 'work')}
        ${link('/manufacturers.html', 'Makes', 'manufacturers')}
        ${link('/about.html', 'About', 'about')}
      </ul>
      <div class="nav__actions">
        <a href="tel:${site.phone.e164}" class="nav__phone" data-track="phone" title="${site.phone.note}">${site.phone.display}</a>
        ${button(site.requestUrl, 'Request Service / Ask for Estimate', 'primary', 'data-track="cta-header" data-pulse')}
      </div>
    </nav>
  </div>
</header>`;
}

function footer() {
  return html`<footer class="site-footer">
  <div class="wrap">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <a class="brand brand--footer" href="/">${mark(56)}${brandWord()}</a>
        <p>Remote OEM programming for repair shops nationwide. Mobile and in-center service in Washington. Mail-in module work.</p>
        <p class="site-footer__contact">${telLink()} · ${smsLink()}<br>${phoneNote()}<br>${mailLink()}</p>
        ${site.address ? html`<p class="site-footer__addr">${addrLink('', true)}</p>` : ''}
        ${site.hours ? html`<p class="site-footer__hours">${site.hours.map((h, i) => html`${i ? html`<br>` : ''}<strong>${h.label}</strong> ${h.text}`)}</p>` : ''}
        <p class="site-footer__est">Established ${site.foundingYear} in ${site.foundingCity}.</p>
      </div>
      <div class="site-footer__col">
        <h2 class="site-footer__h">Services</h2>
        <ul>${categories.map((c) => html`<li><a href="${url(c.slug)}">${c.name}</a></li>`)}<li><a href="/remote-pricing.html">Programming Pricing</a></li><li><a href="/gm-sps2-programming.html">GM SPS2 Programming</a></li></ul>
        <h2 class="site-footer__h site-footer__h--gap">Modules</h2>
        <ul>${national.map((s) => html`<li><a href="${url(s.slug)}">${s.navTitle || s.name}</a></li>`)}</ul>
      </div>
      <div class="site-footer__col">
        <h2 class="site-footer__h">Washington State</h2>
        <ul><li><a href="${COLLISION_PATH}">${collision.navName}</a></li>${washington.map((s) => html`<li><a href="${url(s.slug)}">${s.navTitle || s.name}</a></li>`)}</ul>
        <h2 class="site-footer__h site-footer__h--gap">Company</h2>
        <ul>
          <li><a href="/about.html">About Kaizen</a></li>
          <li><a href="/manufacturers.html">Manufacturers</a></li>
          <li><a href="/knowledge/">Knowledge Center</a></li>
          <li><a href="/knowledge/fault-codes.html">Fault codes and symptoms</a></li>
          <li><a href="/about.html#washington">Service area</a></li>
          <li><a href="/contact.html">Contact</a></li>
          <li><a href="${site.requestUrl}" data-track="cta-footer">Request Service / Ask for Estimate</a></li>
        </ul>
      </div>
    </div>
    <div class="site-footer__bottom">
      <p>© ${year} ${site.legalName}. Kaizen Automotive is an independent automotive technology company and is not affiliated with any vehicle manufacturer. Manufacturer names are used to describe compatibility only.</p>
      <p><a href="/privacy.html">Privacy</a></p>
    </div>
  </div>
</footer>`;
}

function tracking() {
  const ids = [site.tracking.googleAdsId, site.tracking.ga4Id].filter(Boolean);
  if (!ids.length) return '';
  return raw(`<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${ids[0]}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  var kzProd = location.hostname === '${new URL(site.url).hostname}';
${ids.map((id) => id.startsWith('G-') ? `  gtag('config', '${id}', kzProd ? {} : { debug_mode: true });` : `  gtag('config', '${id}');`).join('\n')}
</script>`);
}

/**
 * @param {object} p
 * @param {string} p.path        canonical path, e.g. "/module-cloning.html"
 * @param {string} p.title       <title>
 * @param {string} p.description meta description
 * @param {Array}  p.schema      extra JSON-LD nodes
 * @param {string} p.body        main content
 */
export function layout({ path, title, description, schema = [], body, current = '', ogType = 'website', noindex = false, image = '/assets/img/og-default.png' }) {
  const canonical = abs(path === '/index.html' ? '/' : path);
  const ld = graph(organization(), website(), ...schema);
  const robots = noindex || PREVIEW ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  return `<!DOCTYPE html>
<html lang="en">
<head>
${tracking()}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${html`${title}`}</title>
<meta name="description" content="${html`${description}`}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#0b0b0c">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${html`${title}`}">
<meta property="og:description" content="${html`${description}`}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/img/kaizen-mark-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${assetVersion.v}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${REVIEW ? '<div class="preview-bar" role="note">Preview build. Highlighted boxes mark content waiting for confirmation and are removed from the production build.</div>' : ''}
${header(current)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/site.js?v=${assetVersion.v}" defer></script>
</body>
</html>
`;
}

/** Shared closing call-to-action band. */
export function ctaBand({ title = 'Send the VIN. We confirm before you commit.', text = 'Year, make, model and what you need.', type = '' } = {}) {
  return html`<section class="cta-band" aria-labelledby="cta-title">
  <div class="wrap cta-band__inner">
    <div>
      <p class="eyebrow eyebrow--dark">Request service</p>
      <h2 class="cta-band__title" id="cta-title">${title}</h2>
      <p class="cta-band__text">${text}</p>
    </div>
    <div class="cta-band__actions">
      ${button(requestHref(type), 'Start a request', 'light', 'data-track="cta-band"')}
      <p class="cta-band__direct">Or call ${telLink()}<br>Email ${mailLink()}</p>
    </div>
  </div>
</section>`;
}

export function breadcrumb(items) {
  return html`<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((it, i) =>
    i === items.length - 1
      ? html`<li><span aria-current="page">${it.name}</span></li>`
      : html`<li><a href="${it.path}">${it.name}</a></li>`)}</ol></nav>`;
}

export function serviceRows(list, { headingLevel = 3 } = {}) {
  const H = `h${headingLevel}`;
  return html`<ul class="rows">${list.map((s, i) => html`<li class="rows__item" data-reveal>
    <a class="rows__link" href="${url(s.slug)}">
      <span class="rows__idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      ${raw(`<${H} class="rows__name">`)}${s.navTitle || s.name}${raw(`</${H}>`)}
      <span class="rows__sum">${s.summary}</span>
      <svg class="rows__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
    </a></li>`)}</ul>`;
}

export function related(slugs) {
  const list = slugs.map((s) => bySlug[s]).filter(Boolean);
  if (!list.length) return '';
  return html`<section class="section section--tight" aria-labelledby="related-title">
    <div class="wrap">
      <div class="section-head"><p class="eyebrow">Related services</p><h2 id="related-title" class="h2">Often needed alongside this</h2></div>
      ${serviceRows(list)}
    </div></section>`;
}

export function faqList(faqs, id = 'faq', { openFirst = true } = {}) {
  return html`<div class="faq">${faqs.map((f, i) => html`<details class="faq__item" ${i === 0 && openFirst ? raw('open') : ''}>
    <summary><h3 class="faq__q">${f.q}</h3><span class="faq__icon" aria-hidden="true"></span></summary>
    <div class="faq__a"><p>${inline(f.a)}</p>${f.list ? html`<ul class="faq__list${f.stack ? ' faq__list--stack' : ''}">${f.list.map((x) => html`<li>${x}</li>`)}</ul>` : ''}${f.after ? html`<p>${inline(f.after)}</p>` : ''}</div>
  </details>`)}</div>`;
}
