/**
 * Manufacturer page template: /makes/<slug>/
 * Content comes from src/data/make-pages.mjs; make names, logos and factory
 * software from src/data/makes.mjs. Everything renders as static HTML: no
 * section depends on JavaScript (the photo viewer is an enhancement).
 */
import { pricingFor, fromRow, money } from '../data/pricing.mjs';
import { pricingHref } from './pricing.mjs';
import { html, inline } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, phoneButton, telLink, smsLink, mailLink, phoneNote, noVin, quickAnswers, verifyBox, faqList, photo, makeLogo } from './layout.mjs';
import { makeBySlug } from '../data/makes.mjs';
import { makePages, SERVICES, CHANNELS, makeHref } from '../data/make-pages.mjs';
import { manifest, alt as photoAlt } from '../data/photos.mjs';
import { gallerySets } from '../data/gallery.mjs';
import { site, equipmentNote, equipmentOptions } from '../data/site.mjs';
import { makeRemote } from '../data/make-remote.mjs';
import { makeFocus } from '../data/make-focus.mjs';
import { articleList, finderLink } from './knowledge.mjs';
import { abs, orgRef, breadcrumbs, webPage, faqPage } from '../lib/schema.mjs';

// Alt text for Remote gallery frames, from the Remote page photo sets.
const frameAlt = Object.fromEntries(Object.values(gallerySets).flat().map((f) => [f.src.replace(/^.*\/|\.webp$/g, ''), f.alt]));

/** Photo tiles for "Our work": job photos then OEM software frames. Columns chosen so no row is left partial. */
function workItems(p) {
  const photos = p.photos.filter((n) => manifest[n]).map((n) => ({
    thumb: photo(n, { cls: 'mk-work__img', sizes: '(max-width: 760px) 50vw, 25vw', square: true }),
    full: `/assets/photos/${n}-${manifest[n].large ? '1600' : '800'}.webp`,
    alt: photoAlt[n] || '',
  }));
  const frames = (p.frames || []).filter((f) => frameAlt[f]).map((f) => ({
    thumb: html`<img class="mk-work__img" src="/assets/gallery/sq/${f}.webp" width="600" height="600" alt="${frameAlt[f]}" loading="lazy" decoding="async">`,
    full: `/assets/gallery/${f}.webp`,
    alt: frameAlt[f],
  }));
  return [...photos, ...frames];
}
const colsFor = (n) => (n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : Math.min(n, 4));

const yes = html`<svg class="mk-yes" viewBox="0 0 16 16" role="img" aria-label="Available"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
const no = html`<span class="mk-no" aria-label="Not offered">–</span>`;

/** "FDRS, FJDS and IDS": the make's factory software, as listed in its overview. */
const toolList = (p) => {
  const t = p.platforms.map((x) => x.name);
  return t.length > 1 ? `${t.slice(0, -1).join(', ')} and ${t.at(-1)}` : t[0];
};

/** Model-year limits, from the price list: rows that carry a condition. */
const yearLimits = (group) => (group ? group.rows.filter((r) => !r.aux && r.note && !/not guaranteed/i.test(r.note)).map((r) => `${r.years}: ${r.note.charAt(0).toLowerCase()}${r.note.slice(1)}.`) : []);

/**
 * "Remote <make> programming for repair shops": common jobs, equipment, limits, price and request links.
 * Shown for makes on the price list (they are the ones Kaizen programs remotely at a published price).
 */
function remoteSection(slug, name, p, priceGroup, f) {
  if (!priceGroup || !p.services.includes('oem-programming')) return '';
  const r = makeRemote[slug] || {};
  const equipment = r.equipment || equipmentOptions;
  const jobs = f?.jobsOnly || [...(r.jobs || []), ...(f?.jobs || [])];
  const limits = [...new Set(yearLimits(priceGroup))];
  return html`<section class="svc__block" aria-labelledby="remote-h">
    <h2 class="h2" id="remote-h">Remote ${name} programming for repair shops</h2>
    <p class="mk-lead">A service for repair shops, collision centers and dealerships anywhere in the US. The vehicle stays in your bay.</p>
    ${jobs.length ? html`${f ? html`<h3 class="mk-sub">Common reasons shops call us</h3>` : ''}<ul class="kit__grid mk-jobs">${jobs.map((x) => html`<li><strong>${x.href ? html`<a href="${x.href}">${x.t}</a>` : x.t}</strong><span>${x.d}</span></li>`)}</ul>` : ''}
    <div class="price-need mk-need">
      <h3 class="price-need__h">${equipment.length > 1 ? html`Equipment at your shop <span>Any one of these</span>` : 'Equipment at your shop'}</h3>
      <ul class="price-need__list">${equipment.map((o) => html`<li><strong>${o.t}</strong>${o.d ? html`<span>${o.d}</span>` : ''}</li>`)}</ul>
      <p class="price-need__note">${equipmentNote} Not every ${name} model, module or interface is supported.${limits.length ? ` ${limits.join(' ')}` : ''}</p>
    </div>
    <p class="mk-links">${f?.hub ? html`<a class="link-arrow" href="${f.hub.href}">${f.hub.t}</a> ` : ''}<a class="link-arrow" href="/remote.html">How remote programming works</a> <a class="link-arrow" href="${pricingHref(name)}" data-track="pricing-make-${slug}-remote">${name} prices</a> <a class="link-arrow" href="${requestHref()}" data-track="cta-make-${slug}-remote">${f ? 'Check programming compatibility' : 'Request Service / Ask for Estimate'}</a></p>
  </section>`;
}

/** Pairs for Quick answers on the priority makes: can we, remotely, what the shop needs, what to send, what we do. */
const quickFor = (name, f) => [
  ['Can Kaizen help?', f.help || `A new, used or remanufactured ${name} module that needs ${f.tool} programming or setup.`],
  ['Can it be done remotely?', f.remote || 'Yes, for most programming, nationwide. We confirm the vehicle and module first.'],
  ['Your shop needs', `${f.needs} Also wired internet and a programming power supply.`],
  ['Send us', 'The module, its part number, whether it is new or used, and any fault codes.'],
  ['We do', f.does],
];

/** "New, used or remanufactured?" */
const PARTS = ['New from the dealer', 'Used', 'Remanufactured or aftermarket'];
const partsSection = (slug, name, f) => html`<section class="svc__block" aria-labelledby="parts-h">
    <h2 class="h2" id="parts-h">New, used or remanufactured ${name} module?</h2>
    <ul class="kit__grid kit__grid--3">${PARTS.map((t, i) => html`<li><strong>${t}</strong><span>${f.parts[i]}</span></li>`)}</ul>
    <p class="mk-links"><a class="link-arrow" href="/knowledge/used-module-clone-or-program.html">Used module: clone or program?</a> <a class="link-arrow" href="${requestHref()}" data-track="cta-make-${slug}-parts">Get help with a replacement module</a></p>
  </section>`;

/** Names the factory software in a question, unless the page already answers it. */
const equipmentFaq = (name, f) => ({
  q: `What equipment does my shop need for remote ${name} programming with ${f.tool}?`,
  a: `${f.needs} Every session also needs wired internet and a programming power supply. ${equipmentNote} Kaizen brings the factory software.`,
});

export function makePage(slug, { articles = [] } = {}) {
  const p = makePages[slug];
  const mk = makeBySlug[slug];
  if (!p || !mk) throw new Error(`make page "${slug}" has no entry in makes.mjs or make-pages.mjs`);
  const name = mk.name;
  const path = makeHref(slug);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Makes', path: '/manufacturers.html' }, { name, path }];
  const work = workItems(p);
  const svc = p.services.map((k) => ({ key: k, ...SERVICES[k], note: p.notes?.[k] }));
  const usedCh = Object.keys(CHANNELS).filter((c) => svc.some((s) => s.ch.includes(c)));
  const makeArticles = articles.filter((a) => a.makes.includes(slug));
  const offersRecovery = p.services.includes('recovery');
  const cases = makeArticles.filter((a) => a.type === 'case-study');
  const guides = [...makeArticles.filter((a) => a.type !== 'case-study'), ...articles.filter((a) => !a.makes.length && a.makeList !== 'no' && a.type !== 'case-study' && (offersRecovery || a.slug !== 'interrupted-flash-recovery'))];
  // Makes with few jobs of their own also show jobs on related makes, which share the factory software.
  const related = cases.length < 3 ? (p.siblings || []).flatMap((s) => articles.filter((a) => a.type === 'case-study' && a.makes.includes(s) && !a.makes.includes(slug)).slice(0, 2)).slice(0, 4) : [];
  const priceGroup = pricingFor(name);
  const from = priceGroup && fromRow(priceGroup);
  const f = makeFocus[slug];
  const cta = f ? f.cta : 'Request Service / Ask for Estimate';
  const faqs = f && !p.faqs.some((x) => /equipment|does my shop need/i.test(x.q)) ? [equipmentFaq(name, f), ...p.faqs] : p.faqs;
  const siblings = (p.siblings || []).filter((s) => makePages[s]);

  const body = html`
<section class="page-hero page-hero--simple mk-hero"><div class="wrap mk-hero__grid">
  <div>
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${mk.origin} vehicles · ${mk.platforms.join(', ')}</p>
    <h1 class="h1">${p.h1}</h1>
    <p class="lede">${p.lede}</p>
    <div class="hero__actions">
      ${button(requestHref(), cta, 'primary', `data-track="cta-make-${slug}" data-pulse`)}
      ${phoneButton()}
    </div>
    ${priceGroup ? html`<p class="mk-price"><a class="link-arrow" href="${pricingHref(name)}" data-track="pricing-make-${slug}">${from ? `Remote programming from ${money(from.price)}${from.plus ? ` + ${from.plus}` : ''}` : 'Remote programming pricing'}</a></p>` : ''}
  </div>
  <div class="mk-hero__logo">${makeLogo(name, 'mk-hero__img')}</div>
</div></section>

<div class="wrap svc mk">
  ${verifyBox(p.review, `${name}: needs management review`)}
  ${f ? quickAnswers(quickFor(name, f), { track: `make-${slug}`, label: cta }) : ''}

  <section class="svc__block" aria-labelledby="overview-h">
    <h2 class="h2" id="overview-h">${name} overview</h2>
    <div class="mk-split">
      <div class="prose">${p.overview.map((x) => html`<p>${inline(x)}</p>`)}</div>
      <div class="mk-platforms">
        <h3 class="h3">Factory software</h3>
        <dl class="spec spec--compact">${p.platforms.map((x) => html`<div class="spec__row"><dt>${x.name}</dt><dd>${x.d}</dd></div>`)}</dl>
      </div>
    </div>
  </section>

  ${remoteSection(slug, name, p, priceGroup, f)}

  ${f ? partsSection(slug, name, f) : ''}

  <section class="svc__block" aria-labelledby="services-h">
    <h2 class="h2" id="services-h">Supported ${name} services</h2>
    <div class="table-wrap"><table class="mk-table">
      <thead><tr><th scope="col">Service</th>${usedCh.map((c) => html`<th scope="col" class="mk-table__ch"><a href="${CHANNELS[c].href}">${CHANNELS[c].label}</a><small>${CHANNELS[c].sub}</small></th>`)}</tr></thead>
      <tbody>${svc.map((s) => html`<tr>
        <th scope="row"><a href="${s.href}">${s.label}</a>${s.note ? html`<small>${s.note}</small>` : ''}</th>
        ${usedCh.map((c) => html`<td class="mk-table__ch">${s.ch.includes(c) ? yes : no}</td>`)}
      </tr>`)}</tbody>
    </table></div>
  </section>

  <section class="svc__block" aria-labelledby="modules-h">
    <h2 class="h2" id="modules-h">${name} modules we program and diagnose</h2>
    <dl class="mk-modules">${p.modules.map(([a, d]) => html`<div><dt>${a}</dt><dd>${d}</dd></div>`)}</dl>
  </section>

  <section class="svc__block" aria-labelledby="avail-h">
    <h2 class="h2" id="avail-h">Service availability</h2>
    <ul class="mk-avail">
      <li><a href="/remote.html"><h3 class="h3">Remote programming</h3><span class="mk-avail__where">Nationwide</span><span>Your technician connects the vehicle. Kaizen runs ${toolList(p)} remotely.</span></a></li>
      <li><a href="/mobile.html"><h3 class="h3">Mobile and in person</h3><span class="mk-avail__where">Washington State</span><span>At your shop or lot, Arlington to Olympia, or at the Lynnwood center.</span></a></li>
      ${usedCh.includes('mailin') ? html`<li><a href="/mail-in.html"><h3 class="h3">Mail-in module services</h3><span class="mk-avail__where">Nationwide</span><span>Ship the module. It comes back ready to install.</span></a></li>` : ''}
    </ul>
    <p class="mk-qual">Availability for a specific job depends on the VIN, model year, module, hardware compatibility and ${name} requirements. Send the VIN and the module, and Kaizen confirms before you commit.</p>
    <p class="mk-qual"><a class="link-arrow" href="/collision-sublet-services.html">${name} collision sublets in Washington</a></p>
  </section>

  ${work.length ? html`<section class="svc__block" aria-labelledby="work-h">
    <h2 class="h2" id="work-h">Our ${name} work</h2>
    <ul class="mk-work mk-work--${colsFor(work.length)}" data-lightbox="${name}">${work.map((w) => html`<li><figure>
      <button type="button" class="gallery__open" data-full="${w.full}" data-alt="${w.alt}" aria-label="Open photo: ${w.alt}">${w.thumb}</button>
      <figcaption class="mk-work__cap">${w.alt}</figcaption>
    </figure></li>`)}</ul>
  </section>` : ''}

  <section class="svc__block" aria-labelledby="tech-h">
    <h2 class="h2" id="tech-h">${name} technical knowledge</h2>
    <h3 class="h3">Programming requirements</h3>
    <ul class="mk-req">${p.requirements.map((r) => html`<li>${inline(r)}</li>`)}<li>${equipmentNote}</li></ul>
    ${cases.length ? html`<h3 class="h3">Case studies</h3>
    ${articleList(cases)}` : ''}
    ${related.length ? html`<h3 class="h3">Jobs on related makes</h3>
    ${articleList(related)}` : ''}
    ${guides.length ? html`<h3 class="h3">Guides</h3>
    ${articleList(guides)}` : ''}
    <p class="more-link"><a class="link-arrow" href="/knowledge/">Knowledge Center</a> ${finderLink}</p>
  </section>

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">${name} questions</h2>
    ${faqList(faqs, 'faq', { openFirst: false })}
  </section>

  <section class="svc__block mk-cta" aria-labelledby="cta-h">
    <h2 class="h2" id="cta-h">Request ${name} service</h2>
    <div class="hero__actions">
      ${button(requestHref(), cta, 'primary', `data-track="cta-make-${slug}-bottom"`)}
    </div>
    <p class="mk-contact">${telLink('link-strong')} · ${smsLink('link-strong', 'Text us')} · ${mailLink('link-strong')}<br>${phoneNote()}</p>
    ${f ? noVin() : ''}
    <p class="mk-more">${siblings.map((s) => html`<a class="link-arrow" href="${makeHref(s)}">${makeBySlug[s].name}</a> `)}<a class="link-arrow" href="/manufacturers.html">All makes</a></p>
  </section>
</div>`;

  const serviceNode = {
    '@type': 'Service',
    '@id': abs(path) + '#service',
    name: `${name} module programming, coding and diagnostics`,
    serviceType: `${name} OEM programming`,
    description: p.metaDescription,
    url: abs(path),
    provider: orgRef(),
    brand: { '@type': 'Brand', name },
    areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'State', name: 'Washington' }],
    audience: { '@type': 'BusinessAudience', audienceType: 'Independent repair shops, collision repair facilities, dealerships and fleets' },
    ...(cases.length ? { subjectOf: cases.map((a) => ({ '@id': `${abs(a.path)}#article` })) } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${name} services`,
      itemListElement: svc.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${name} ${s.label.charAt(0).toLowerCase()}${s.label.slice(1)}`, url: abs(s.href), areaServed: s.ch.some((c) => c !== 'mobile') ? { '@type': 'Country', name: 'United States' } : { '@type': 'State', name: 'Washington' } },
      })),
    },
  };
  const page = { ...webPage({ path, title: p.metaTitle, description: p.metaDescription }), dateModified: p.updated, mainEntity: { '@id': abs(path) + '#service' } };

  return layout({
    path,
    title: p.metaTitle,
    description: p.metaDescription,
    body,
    current: 'manufacturers',
    schema: [page, breadcrumbs(crumbs), serviceNode, faqPage(faqs)],
  });
}
