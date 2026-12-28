import { html, inline } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, faqList, url, photo, addrLink, phoneButton, noVin, needTable, quickAnswers } from './layout.mjs';
import { site } from '../data/site.mjs';
import { manifest, alt as photoAlt, slots } from '../data/photos.mjs';
import { breadcrumbs, webPage, service as serviceLd, faqPage } from '../lib/schema.mjs';
import { collisionBanner, regionList } from './collision.mjs';
import { relatedTiles } from './service.mjs';
import { caseBlock } from './knowledge.mjs';

/**
 * ADAS calibration page, built for body shops that sublet the work
 * (Roy 2026-12-23). Copy lives in services.mjs. WHAT we do, never HOW.
 */
export function adasPage(s, { articles = [] } = {}) {
  const path = url(s.slug);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Mobile', path: '/mobile.html' }, { name: s.name, path }];
  const cta = (where) => button(requestHref(s.requestType), s.cta, 'primary', `data-track="cta-adas-calibration${where}" data-pulse`);
  const body = html`
<section class="vhero vhero--page">
  ${photo(slots.service[s.slug], { cls: 'vhero__img', eager: true, label: s.name })}
  <div class="wrap vhero__inner"><div class="vhero__copy">
    ${breadcrumb(crumbs)}
    <h1 class="vhero__title vhero__title--page">${s.h1}</h1>
    <p class="vhero__lede">${s.pageLede}</p>
    <div class="hero__actions">${cta('')}${phoneButton()}</div>
  </div></div>
</section>

<div class="wrap svc cat">
  <ul class="chips chips--big cat__partners" aria-label="Who we work with">${s.partners.map((p) => html`<li>${p}</li>`)}</ul>

  ${quickAnswers(s.quick, { track: s.slug, label: s.cta })}

  <h2 class="sr-only">What we calibrate</h2>
  <ul class="cat__items cat__items--4">${s.systems.map((it) => html`<li class="cat__item"><div class="cat__link">${photo(it.photo, { cls: 'cat__img', square: true, sizes: '(max-width: 900px) 50vw, 25vw' })}<span class="cat__text"><strong>${it.t}</strong><span>${it.d}</span></span></div></li>`)}</ul>

  <section class="svc__block" aria-labelledby="when-h">
    <h2 class="h2" id="when-h">Needed after</h2>
    <ul class="chips chips--big">${s.triggers.map((t) => html`<li>${t}</li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="need-h">
    <h2 class="h2" id="need-h">${s.need.title}</h2>
    ${needTable(s.need)}
    <p class="cat__note">${inline(s.need.note)}</p>
  </section>

  <section class="svc__block" aria-labelledby="ways-h">
    <h2 class="h2" id="ways-h">Mobile, or at our center</h2>
    <ul class="mk-avail">
      <li><a href="/mobile.html"><h3 class="h3">Mobile</h3><span class="mk-avail__where">At your shop</span><span>We come to you, Arlington to Olympia.</span></a></li>
      <li><a href="${site.mapUrl}" target="_blank" rel="noopener" data-track="map"><h3 class="h3">Lynnwood center</h3><span class="mk-avail__where">Bring it to us</span><span>Tue–Fri, 8 am – 5:30 pm.</span></a></li>
    </ul>
    <ul class="kit__grid kit__grid--2">${s.where.map((w) => html`<li><h3 class="h3">${w.t}</h3><ul>${w.items.map((x) => html`<li>${x}</li>`)}</ul></li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="ready-h">
    <h2 class="h2" id="ready-h">Have ready</h2>
    <ul class="chips chips--big">${s.ready.map((x) => html`<li>${x}</li>`)}</ul>
  </section>

  <section class="svc__block" aria-labelledby="docs-h">
    <h2 class="h2" id="docs-h">${s.docs.title}</h2>
    <p class="cat__note">${s.docs.text}</p>
    <ul class="mk-work mk-work--4" data-lightbox="${s.docs.title}">${s.docs.photos.map((n) => html`<li><figure><button type="button" class="gallery__open" data-full="/assets/photos/${n}-${manifest[n].large ? '1600' : '800'}.webp" data-alt="${photoAlt[n]}" aria-label="Open photo: ${photoAlt[n]}">${photo(n, { cls: 'mk-work__img', square: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</button></figure></li>`)}</ul>
  </section>

  <div class="svc__block">${collisionBanner({ track: s.slug })}</div>

  <section class="svc__block" aria-labelledby="area-h">
    <h2 class="h2" id="area-h">Areas we serve</h2>
    <p class="cat__note">${s.areaText}</p>
    ${regionList()}
    <p class="cat__note">Our one location is the ${site.address.name}, ${addrLink('link-strong')}.</p>
  </section>

  <section class="svc__block" aria-labelledby="overview-h">
    <details class="more">
      <summary><h2 class="h3" id="overview-h">Static and dynamic ADAS calibration</h2><span class="faq__icon" aria-hidden="true"></span></summary>
      <div class="more__body prose">
        ${s.overview.map((p) => html`<p>${inline(p)}</p>`)}
        ${s.sections.map((sec) => html`<h3 class="h3">${sec.h}</h3>${sec.body.map((p) => html`<p>${inline(p)}</p>`)}`)}
        <h3 class="h3">Vehicles</h3>
        <p>${inline(s.vehicles)} See the <a href="/manufacturers.html">manufacturer directory</a>.</p>
      </div>
    </details>
  </section>

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">Questions</h2>
    ${faqList(s.faqs, 'faq', { openFirst: false })}
    <div class="hero__actions cat__end">${cta('-bottom')}</div>
    ${noVin()}
  </section>

  ${caseBlock(articles.filter((a) => a.type === 'case-study'), { title: 'Camera and radar jobs we solved' })}
</div>

${relatedTiles(s.related)}`;

  const node = serviceLd({ ...s, lede: s.metaDescription, audience: s.partners });
  node.serviceType = 'ADAS calibration';
  node.hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: 'ADAS calibration services',
    itemListElement: s.systems.map((it) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: it.offer } })),
  };
  return layout({ path, title: s.metaTitle, description: s.metaDescription, body, schema: [
    webPage({ path, title: s.metaTitle, description: s.metaDescription }), breadcrumbs(crumbs), node, faqPage(s.faqs),
  ] });
}
