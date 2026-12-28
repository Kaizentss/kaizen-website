import { html, inline } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, faqList, url, photo, addrLink, phoneButton, noVin, needTable, quickAnswers } from './layout.mjs';
import { site } from '../data/site.mjs';
import { collision as c, COLLISION_PATH } from '../data/collision.mjs';
import { manifest, alt as photoAlt } from '../data/photos.mjs';
import { caseBlock } from './knowledge.mjs';
import { abs, breadcrumbs, webPage, service as serviceLd, faqPage } from '../lib/schema.mjs';

/** Full-width link to the collision page (home, Services, Mobile, Remote and related service pages). */
export function collisionBanner({ track = 'banner' } = {}) {
  return html`<a class="cband" href="${COLLISION_PATH}" data-track="collision-${track}">
    ${photo('adas-crv-collision-bay', { cls: 'cband__img', sizes: '(max-width: 760px) 100vw, 40vw' })}
    <span class="cband__text"><strong>Collision sublet services</strong><span>Programming, ADAS, scans, SRS and electrical for body shops and dealerships in Washington.</span><span class="cband__go">See collision services</span></span>
  </a>`;
}

/** Service area grouped by region. Areas served, not locations. */
export const regionList = ({ notes = false } = {}) => html`<dl class="regions">${site.serviceArea.regions.map((r) => html`<div><dt>${r.name}</dt><dd>${r.cities.join(', ')}${notes && r.note ? html`<small>${r.note}</small>` : ''}</dd></div>`)}</dl>`;

export function collisionPage({ articles = [] } = {}) {
  const path = COLLISION_PATH;
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services.html' }, { name: c.navName, path }];
  const cta = (where) => button(requestHref(c.requestType), c.cta, 'primary', `data-track="cta-collision${where}" data-pulse`);
  const body = html`
<section class="vhero vhero--page">
  ${photo(c.hero, { cls: 'vhero__img', eager: true, label: c.navName })}
  <div class="wrap vhero__inner"><div class="vhero__copy">
    ${breadcrumb(crumbs)}
    <h1 class="vhero__title vhero__title--page">${c.title}</h1>
    <p class="vhero__lede">${c.lede}</p>
    <div class="hero__actions">${cta('')}${phoneButton()}</div>
  </div></div>
</section>

<div class="wrap svc cat">
  <ul class="chips chips--big cat__partners" aria-label="Who we work with">${c.partners.map((p) => html`<li>${p}</li>`)}</ul>

  ${quickAnswers(c.quick, { track: 'collision', label: c.cta })}

  <h2 class="sr-only">What you can sublet</h2>
  <ul class="cat__items cat__items--4">${c.items.map((it) => {
    const inner = html`${photo(it.photo, { cls: 'cat__img', square: true, sizes: '(max-width: 900px) 50vw, 25vw' })}<span class="cat__text"><strong>${it.t}</strong><span>${it.d}</span></span>`;
    return html`<li class="cat__item">${it.link ? html`<a class="cat__link" href="${url(it.link)}">${inner}</a>` : html`<div class="cat__link">${inner}</div>`}</li>`;
  })}</ul>

  <section class="svc__block" aria-labelledby="need-h">
    <h2 class="h2" id="need-h">${c.need.title}</h2>
    ${needTable(c.need)}
    <p class="cat__note">${inline(c.need.note)}</p>
  </section>

  <section class="svc__block" aria-labelledby="ready-h">
    <h2 class="h2" id="ready-h">Have ready</h2>
    <ul class="chips chips--big">${c.ready.map((x) => html`<li>${x}</li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="why-h">
    <h2 class="h2" id="why-h">${c.why.title}</h2>
    <ul class="mk-avail mk-avail--flat">${c.why.items.map((w) => html`<li><h3 class="h3">${w.t}</h3><span>${w.d}</span></li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="ways-h">
    <h2 class="h2" id="ways-h">Where we do it</h2>
    <ul class="mk-avail">${c.ways.map((w) => {
      const inner = html`<h3 class="h3">${w.t}</h3><span class="mk-avail__where">${w.where}</span><span>${w.d}</span>`;
      return html`<li>${w.map ? html`<a href="${site.mapUrl}" target="_blank" rel="noopener" data-track="map">${inner}</a>` : html`<a href="${w.href}">${inner}</a>`}</li>`;
    })}</ul>
  </section>

  <section class="svc__block" aria-labelledby="docs-h">
    <h2 class="h2" id="docs-h">${c.docs.title}</h2>
    <p class="cat__note">${c.docs.text}</p>
    <ul class="mk-work mk-work--4" data-lightbox="${c.docs.title}">${c.docs.photos.map((n) => html`<li><figure><button type="button" class="gallery__open" data-full="/assets/photos/${n}-${manifest[n].large ? '1600' : '800'}.webp" data-alt="${photoAlt[n]}" aria-label="Open photo: ${photoAlt[n]}">${photo(n, { cls: 'mk-work__img', square: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</button></figure></li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="area-h">
    <h2 class="h2" id="area-h">Areas we serve</h2>
    ${regionList({ notes: true })}
    <p class="cat__note">Our one location is the ${site.address.name}, ${addrLink('link-strong')}.</p>
  </section>

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">Questions</h2>
    ${faqList(c.faqs, 'faq', { openFirst: false })}
    <div class="hero__actions cat__end">${cta('-bottom')}</div>
    ${noVin()}
  </section>

  ${caseBlock(articles.filter((a) => a.collision), { title: 'Collision jobs we solved' })}
</div>`;

  const node = serviceLd({ slug: c.slug, name: 'Collision sublet services', lede: c.metaDescription, scope: 'wa', audience: c.partners });
  node.hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: 'Collision sublet services',
    itemListElement: c.items.map((it) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: it.offer, ...(it.link ? { url: abs(url(it.link)) } : {}) } })),
  };
  return layout({ path, title: c.metaTitle, description: c.metaDescription, body, current: 'services', schema: [
    webPage({ path, title: c.metaTitle, description: c.metaDescription }), breadcrumbs(crumbs), node, faqPage(c.faqs),
  ] });
}
