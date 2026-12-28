/**
 * /gm-sps2-programming.html: one page for shops that search by GM tool name (SPS2, Techline Connect),
 * across Chevrolet, GMC, Cadillac and Buick. The make pages keep the detail for each make.
 * WHAT we do, never HOW. Prices come from pricing.mjs, equipment from site.mjs.
 */
import { html } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, phoneButton, faqList, makeLogo, noVin, quickAnswers, needTable } from './layout.mjs';
import { equipmentNote, equipmentOptions, sessionNeeds } from '../data/site.mjs';
import { GM_HUB } from '../data/make-focus.mjs';
import { makeBySlug } from '../data/makes.mjs';
import { makeHref } from '../data/make-pages.mjs';
import { pricingFor, fromRow, money } from '../data/pricing.mjs';
import { pricingHref } from './pricing.mjs';
import { articleList, finderLink } from './knowledge.mjs';
import { abs, orgRef, breadcrumbs, webPage, faqPage } from '../lib/schema.mjs';

const title = 'Remote GM SPS2 Programming Service | Kaizen Automotive';
const description = 'Remote GM SPS2 and Techline Connect programming for repair shops nationwide. Chevrolet, GMC, Cadillac and Buick modules, new or used. Send the VIN for an estimate.';
const CTA = 'Request GM Programming';

const makes = [
  ['chevrolet', 'Silverado, Tahoe, cars and crossovers'],
  ['gmc', 'Sierra, Yukon and Duramax'],
  ['cadillac', 'Escalade, CT and XT'],
  ['buick', 'Enclave, Encore and Envision'],
];

const quick = [
  ['Can Kaizen help?', 'A GM module or transmission that needs SPS2 programming, setup or a relearn.'],
  ['Can it be done remotely?', 'Yes, for most 2007 and newer GM vehicles, nationwide. We confirm the VIN and module first.'],
  ['Your shop needs', '[One supported setup](#equip-h), wired internet and a programming power supply.'],
  ['Send us', 'The module, its part number, whether it is new or used, and any fault codes.'],
  ['We do', 'Program with SPS2, run the setup and relearns GM calls for, then check for codes.'],
];

const jobs = {
  head: ['What was replaced', 'What it often needs', 'Remote'],
  rows: [
    ['Transmission or TCM', 'TCM programming, then the learn procedures', 'Yes, for most vehicles'],
    ['ECM or PCM', 'Programming, VIN and the theft deterrent relearn', 'Yes, for most vehicles'],
    ['BCM', 'Programming, setup and key or remote learning', 'Often. Key work may need us on site in Washington'],
    ['Brake (EBCM) or steering module', 'Programming and configuration', 'Yes, for most vehicles'],
    ['Cluster, radio or gateway', 'Programming and setup', 'Often, by model year'],
    ['Front camera or radar', 'Module setup, then calibration', 'Setup only. [Calibration is in person in Washington](/adas-calibration.html)'],
    ['A used module', 'A new VIN with SPS2 where GM allows it, or [cloning](/module-cloning.html)', 'Depends on the module. Ask before you buy'],
    ['Nothing. A flash stopped partway', '[Module recovery](/failed-module-recovery.html)', 'Sometimes. Some need our bench'],
  ],
};

const faqs = [
  { q: 'What is the difference between SPS2 and Techline Connect?', a: 'Techline Connect is the GM service program that a technician opens. SPS2 is the part of it that programs modules. Shops use both names for the same job, and Kaizen works with both.' },
  { q: 'Do I need my own GM subscription?', a: 'No. Kaizen runs the GM software. Your shop provides the vehicle, one supported setup, wired internet and a programming power supply.' },
  { q: 'Can you program a used GM transmission or TCM?', a: 'Often, yes. We programmed the control module of a used transmission in a 2020 Cadillac Escalade ESV. Some modules cannot take a new VIN, so send the part number before you buy.' },
  { q: 'Can you program a GM module with my Autel tablet?', a: `Yes, for many GM jobs, through Autel Remote Expert. A Windows laptop with a J2534 device or GM MDI 2 also works. ${equipmentNote}` },
  { q: 'Do you program 2006 and older GM vehicles?', a: 'Yes, but they may need additional equipment at your shop, such as a Tech 2. The price is different too, so check the price list first.' },
];

const CASES = ['cadillac-escalade-used-transmission-programming', 'pontiac-g8-tcm-programming', 'hummer-h3-used-abs-module-vin-mismatch', 'hummer-h3t-bcm-replacement-programming', 'gmc-yukon-hands-free-liftgate-u1103', 'chevrolet-traverse-turn-signal-bcm'];

export { GM_HUB, title as gmTitle, description as gmDescription };

export function gmPage({ articles = [] } = {}) {
  const path = GM_HUB;
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Remote', path: '/remote.html' }, { name: 'GM SPS2 programming', path }];
  const from = fromRow(pricingFor('Chevrolet'));
  const cases = CASES.map((s) => articles.find((a) => a.slug === s)).filter(Boolean);
  const body = html`
<section class="page-hero page-hero--simple"><div class="wrap">
  ${breadcrumb(crumbs)}
  <p class="eyebrow">Chevrolet, GMC, Cadillac, Buick</p>
  <h1 class="h1">Remote GM SPS2 programming for repair shops</h1>
  <p class="lede">We run SPS2 and Techline Connect. The vehicle stays in your bay, anywhere in the US.</p>
  <div class="hero__actions">${button(requestHref(), CTA, 'primary', 'data-track="cta-gm-sps2" data-pulse')}${phoneButton()}</div>
  <p class="mk-price"><a class="link-arrow" href="${pricingHref('Chevrolet')}" data-track="pricing-gm-sps2">Remote programming from ${money(from.price)}</a></p>
</div></section>

<div class="wrap svc mk">
  ${quickAnswers(quick, { track: 'gm-sps2', label: CTA })}

  <section class="svc__block" aria-labelledby="makes-h">
    <h2 class="h2" id="makes-h">Choose the make</h2>
    <ul class="kit__grid gm-makes">${makes.map(([slug, d]) => html`<li><a href="${makeHref(slug)}">${makeLogo(makeBySlug[slug].name, 'gm-makes__logo')}<strong>${makeBySlug[slug].name}</strong><span>${d}</span></a></li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="jobs-h">
    <h2 class="h2" id="jobs-h">What did your shop replace?</h2>
    ${needTable(jobs)}
    <p class="mk-links"><a class="link-arrow" href="${requestHref()}" data-track="cta-gm-sps2-jobs">Get help with a replacement module</a></p>
  </section>

  <section class="svc__block" aria-labelledby="equip-h">
    <h2 class="h2" id="equip-h">Equipment at your shop</h2>
    <div class="price-need mk-need">
      <h3 class="price-need__h">One supported setup <span>Any one of these</span></h3>
      <ul class="price-need__list">${equipmentOptions.map((o) => html`<li><strong>${o.t}</strong>${o.d ? html`<span>${o.d}</span>` : ''}</li>`)}</ul>
      <h3 class="price-need__h">Every session</h3>
      <ul class="price-need__list">${sessionNeeds.map((o) => html`<li><strong>${o.t}</strong><span>${o.d}</span></li>`)}</ul>
      <p class="price-need__note">${equipmentNote} For GM, a J2534 device or the GM MDI 2 works with the laptop. Not every model, module or interface is supported.</p>
    </div>
  </section>

  ${cases.length ? html`<section class="svc__block" aria-labelledby="cases-h">
    <h2 class="h2" id="cases-h">GM jobs we completed</h2>
    ${articleList(cases)}
    <p class="more-link">${finderLink}</p>
  </section>` : ''}

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">GM programming questions</h2>
    ${faqList(faqs, 'faq', { openFirst: false })}
  </section>

  <section class="svc__block mk-cta" aria-labelledby="cta-h">
    <h2 class="h2" id="cta-h">Request GM programming</h2>
    <div class="hero__actions">${button(requestHref(), CTA, 'primary', 'data-track="cta-gm-sps2-bottom"')}${phoneButton()}</div>
    ${noVin()}
    <p class="mk-more"><a class="link-arrow" href="/remote.html">How remote programming works</a> <a class="link-arrow" href="/manufacturers.html">All makes</a></p>
  </section>
</div>`;

  return layout({
    path, title, description, body, current: 'remote',
    schema: [
      { ...webPage({ path, title, description }), mainEntity: { '@id': abs(path) + '#service' } },
      breadcrumbs(crumbs),
      {
        '@type': 'Service', '@id': abs(path) + '#service', name: 'Remote GM SPS2 programming', serviceType: 'GM OEM module programming', description, url: abs(path),
        provider: orgRef(),
        brand: makes.map(([slug]) => ({ '@type': 'Brand', name: makeBySlug[slug].name })),
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Independent repair shops, collision repair facilities, dealerships and fleets' },
        subjectOf: cases.map((a) => ({ '@id': `${abs(a.path)}#article` })),
      },
      faqPage(faqs),
    ],
  });
}
