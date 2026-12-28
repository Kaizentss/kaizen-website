import { html } from '../lib/html.mjs';
import { layout, breadcrumb, faqList, button, requestHref, phoneButton, makeLogo } from './layout.mjs';
import { breadcrumbs, webPage, faqPage, service, abs } from '../lib/schema.mjs';
import { makeSlug } from '../data/makes.mjs';
import { equipmentNote, equipmentOptions, sessionNeeds } from '../data/site.mjs';
import { pricing, fees, exclusive, partsPolicy, money, fromRow, startingPrice, pricingFaqs } from '../data/pricing.mjs';

const PATH = '/remote-pricing.html';
/** Link to one make's prices; site.js opens that make on arrival. */
export const pricingHref = (name) => `${PATH}#${makeSlug(name)}`;
export const PRICING_TAB = 'Programming Pricing';

const cta = (where) => button(requestHref(), 'Request Service / Ask for Estimate', 'primary', `data-track="cta-pricing-${where}" data-pulse`);

const group = (g) => {
  const from = fromRow(g);
  return html`<li>${g.makes.map((n) => html`<span class="price__anchor" id="${makeSlug(n)}"></span>`)}<details class="price">
    <summary class="price__head">
      <span class="price__logos">${g.makes.map((n) => makeLogo(n, 'price__logo'))}</span>
      <h3 class="price__name">${g.makes.join(', ')}</h3>
      <span class="price__from">${from == null ? 'On request' : html`<small>From</small> ${money(from.price)}${from.plus ? html`<small class="price__plus">+ fees</small>` : ''}`}</span>
      <span class="faq__icon" aria-hidden="true"></span>
    </summary>
    <div class="price__body">
      <ul class="price__rows">${g.rows.map((r) => html`<li>
        <span class="price__what"><strong>${r.years}</strong><span>${r.what}</span>${r.note ? html`<small>${r.note}</small>` : ''}</span>
        <span class="price__amt">${r.price == null ? 'On request' : money(r.price)}${r.plus ? html`<small>+ ${r.plus}</small>` : ''}</span>
      </li>`)}</ul>
      ${cta('make')}
    </div>
  </details></li>`;
};

/** Every listed price as an Offer, so search engines and AI assistants can read them. */
const offers = {
  '@type': 'OfferCatalog',
  name: 'Remote programming prices',
  description: `${exclusive.title} ${exclusive.text}`,
  itemListElement: pricing.flatMap((g) => g.rows.filter((r) => r.price != null).map((r) => ({
    '@type': 'Offer',
    name: `${g.makes.join(', ')} ${r.years}: ${r.what}`,
    price: r.price,
    priceCurrency: 'USD',
    ...(r.plus || r.note ? { description: [r.plus && `Plus ${r.plus}`, r.note].filter(Boolean).join('. ') } : {}),
    url: abs(pricingHref(g.makes[0])),
  }))),
};

/** Remote programming price list (Roy 2026-12-23). Opened from the Programming Pricing tab on /remote.html. */
export function pricingPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services.html' }, { name: 'Remote', path: '/remote.html' }, { name: PRICING_TAB, path: PATH }];
  const title = `Remote Programming Prices from ${startingPrice} | Kaizen Automotive`;
  const description = `Remote OEM module programming prices by make and model year, from ${startingPrice}. For repair shops anywhere in the US. Request service or ask for an estimate.`;
  // Two independent columns so opening one make never moves the other column.
  const half = Math.ceil(pricing.length / 2);
  const body = html`
<section class="page-hero page-hero--simple"><div class="wrap">
  ${breadcrumb(crumbs)}
  <h1 class="h1">Remote programming pricing</h1>
  <p class="lede"><strong class="price-hero">From ${startingPrice}.</strong> Tap your make.</p>
  <p class="price-exclusive"><strong>${exclusive.title}</strong> ${exclusive.text}</p>
  <div class="hero__actions">
    ${cta('hero')}
    ${phoneButton()}
  </div>
</div></section>

<div class="wrap svc pricing">
  <section class="price-need" aria-labelledby="need-h">
    <h2 class="price-need__h" id="need-h">Equipment required <span>Any one of these</span></h2>
    <ul class="price-need__list">${equipmentOptions.map((o) => html`<li><strong>${o.t}</strong>${o.d ? html`<span>${o.d}</span>` : ''}</li>`)}</ul>
    <p class="price-need__note">Every session also needs ${sessionNeeds.map((n) => n.t.replace(/^[WP]/, (c) => c.toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')}. ${equipmentNote}</p>
  </section>
  <h2 class="sr-only">Prices by make</h2>
  <div class="price-cols">${[pricing.slice(0, half), pricing.slice(half)].map((col) => html`<ul class="price-list">${col.map(group)}</ul>`)}</div>

  <section class="svc__block" aria-labelledby="fees-h">
    <h2 class="h2" id="fees-h">Other fees</h2>
    <ul class="price__rows price__rows--card">${fees.map((f) => html`<li><span class="price__what"><strong>${f.what}</strong><small>${f.note}</small></span><span class="price__amt">${money(f.price)}</span></li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="parts-h">
    <h2 class="h2 price-policy__h" id="parts-h">${partsPolicy.title}</h2>
    <p>${partsPolicy.intro}</p>
    <dl class="price-policy">${partsPolicy.items.map((p) => html`<div><dt>${p.t}</dt><dd>${p.d}</dd></div>`)}</dl>
  </section>

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">Pricing questions</h2>
    ${faqList(pricingFaqs, 'faq', { openFirst: false })}
  </section>

  <div class="hero__actions price-end">${cta('end')}${phoneButton()}</div>
  <p class="fineprint">Make names and logos are trademarks of their owners and show compatibility only.</p>
</div>
<div class="price-bar">${cta('bar')}</div>`;
  return layout({ path: PATH, title, description, body, current: 'services', schema: [
    webPage({ path: PATH, title, description }),
    breadcrumbs(crumbs),
    { ...service({ slug: 'remote-pricing', name: 'Remote OEM module programming', lede: description, scope: 'national', audience: ['Independent repair shops', 'Collision repair centers', 'Dealerships', 'Fleets'] }), hasOfferCatalog: offers },
    faqPage(pricingFaqs),
  ] });
}
