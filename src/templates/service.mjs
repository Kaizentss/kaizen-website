import { html, inline, plain } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, verifyBox, faqList, url, photo, addrLink, phoneButton, noVin, quickAnswers } from './layout.mjs';
import { slots } from '../data/photos.mjs';
import { bySlug, services } from '../data/services.mjs';
import { tileGrid } from './home.mjs';
import { breadcrumbs, service as serviceLd, faqPage, webPage } from '../lib/schema.mjs';
import { collisionBanner, regionList } from './collision.mjs';
import { articleList, finderLink } from './knowledge.mjs';
import { site, equipmentNote } from '../data/site.mjs';

const scopeLabel = { national: 'Mail-in', wa: 'Mobile' };
const scopeAnchor = { national: '/mail-in.html', wa: '/mobile.html' };

export function servicePage(s, { articles = [] } = {}) {
  const path = url(s.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: scopeLabel[s.scope], path: scopeAnchor[s.scope] },
    { name: s.navTitle || s.name, path },
  ];
  const ctaLabel = s.cta || {
    'remote-programming': 'Request Remote Programming',
    'module-programming': 'Request Module Programming',
    'module-cloning': 'Request Module Cloning',
    'local-service': 'Request Local Service',
    'electrical-diagnostics': 'Request Electrical Diagnostics',
    'adas-calibration': 'Request ADAS Calibration',
  }[s.requestType] || 'Request a Quote';

  const caseStudies = articles.filter((a) => a.type === 'case-study');
  const guides = articles.filter((a) => a.type !== 'case-study');

  const children = services.filter((x) => x.parent === s.slug);
  const groupSlot = { national: s.group === 'Remote programming' ? 'remote' : 'bench', wa: 'diagnostics' }[s.scope];
  const heroPhoto = slots.service[s.slug] || slots[groupSlot];
  const coverage = s.scope === 'national' ? 'Nationwide · remote or mail-in' : 'Washington · in person';

  const body = html`
<section class="vhero vhero--page">
  ${photo(heroPhoto, { cls: 'vhero__img', eager: true, label: s.name })}
  <div class="wrap vhero__inner">
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${coverage}</p>
    <h1 class="vhero__title vhero__title--page">${s.h1}</h1>
    <p class="vhero__lede">${s.summary}</p>
    <div class="hero__actions">
      ${button(requestHref(s.requestType), ctaLabel, 'primary', `data-track="cta-${s.slug}"`)}
      ${phoneButton()}
    </div>
  </div>
</section>

<div class="wrap svc">
  ${verifyBox(s.verify)}

  ${s.remoteBand ? remoteBand({ track: s.slug }) : ''}
  ${s.quick ? quickAnswers(s.quick, { track: s.slug, label: ctaLabel }) : ''}

  ${children.length ? html`<section class="svc__block" aria-labelledby="covers-h">
    <h2 class="h2" id="covers-h">What we program</h2>
    <ul class="chips chips--big chips--links">${children.map((c) => html`<li><a href="${url(c.slug)}">${c.navTitle || c.name}</a></li>`)}</ul>
  </section>` : ''}

  ${s.receipts?.length ? html`<section class="svc__block" aria-labelledby="receipts-h">
    <h2 class="h2" id="receipts-h">${s.receiptsTitle || 'The report'}</h2>
    <div class="receipts">${s.receipts.map((r) => html`<figure class="receipt" data-reveal>${photo(r.photo, { cls: 'receipt__img', sizes: '(max-width: 960px) 100vw, 1100px' })}<figcaption><strong>${r.tool}</strong> ${r.caption}</figcaption></figure>`)}</div>
  </section>` : ''}

  ${s.collision ? html`<section class="svc__block" aria-labelledby="who-h">
    <h2 class="h2" id="who-h">Who we work with</h2>
    <ul class="chips chips--big">${s.audience.map((a) => html`<li>${a}</li>`)}</ul>
  </section>
  <section class="svc__block" aria-labelledby="jobs-h">
    <h2 class="h2" id="jobs-h">Common jobs</h2>
    <ul class="chips chips--big">${s.problems.map((p) => html`<li>${inline(p)}</li>`)}</ul>
  </section>
  <div class="svc__block">${collisionBanner({ track: s.slug })}</div>` : ''}

  <section class="svc__block" aria-labelledby="process-h">
    <h2 class="h2" id="process-h">How it works</h2>
    <ol class="big-steps big-steps--${Math.min(s.steps.length, 5)}">${s.steps.map((st, i) => html`<li data-reveal><span class="big-steps__n">${i + 1}</span><strong>${st.t}</strong></li>`)}</ol>
  </section>

  <section class="svc__block" aria-labelledby="req-h">
    <h2 class="h2" id="req-h">What you need</h2>
    <ul class="chips chips--big">${s.requirements.map((r) => html`<li>${r.label}</li>`)}</ul>
    ${s.requirements.some((r) => r.label === 'One supported setup') ? html`<p class="cat__note">${equipmentNote}</p>` : ''}
  </section>

  <section class="svc__block" aria-labelledby="overview-h">
    <details class="more">
      <summary><h2 class="h3" id="overview-h">${s.whatIs || `What is ${s.name}?`}</h2><span class="faq__icon" aria-hidden="true"></span></summary>
      <div class="more__body prose">
        ${s.overview.map((p) => html`<p>${inline(p)}</p>`)}
        <h3 class="h3">Step by step</h3>
        <ol>${s.steps.map((st) => html`<li><strong>${st.t}.</strong> ${inline(st.d)}</li>`)}</ol>
        <h3 class="h3">Requirements</h3>
        <ul>${s.requirements.map((r) => html`<li><strong>${r.label}:</strong> ${inline(r.detail)}</li>`)}</ul>
        ${(s.sections || []).map((sec) => html`<h3 class="h3">${sec.h}</h3>${sec.body.map((p) => html`<p>${inline(p)}</p>`)}`)}
        ${s.collision ? '' : html`<h3 class="h3">Common problems it solves</h3>
        <ul>${s.problems.map((p) => html`<li>${inline(p)}</li>`)}</ul>
        <h3 class="h3">Who it is for</h3>
        <ul>${s.audience.map((a) => html`<li>${a}</li>`)}</ul>`}
        <h3 class="h3">Vehicles</h3>
        <p>${inline(s.vehicles)} See the <a href="/manufacturers.html">manufacturer directory</a>.</p>
        <h3 class="h3">Availability</h3>
        <p>${inline(s.availability)}</p>
        ${s.externalRefs?.length ? html`<h3 class="h3">External references</h3><ul>${s.externalRefs.map((r) => html`<li><a href="${r.url}" rel="noopener">${r.label}</a></li>`)}</ul>` : ''}
      </div>
    </details>
  </section>

  ${s.collision ? html`<section class="svc__block" aria-labelledby="area-h">
    <h2 class="h2" id="area-h">Areas we serve</h2>
    ${regionList()}
    <p class="cat__note">Our one location is the ${site.address.name}, ${addrLink('link-strong')}.</p>
  </section>` : ''}

  <section class="svc__block" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">Questions</h2>
    ${faqList(s.faqs, 'faq', { openFirst: false })}
    <div class="hero__actions cat__end">${button(requestHref(s.requestType), ctaLabel, 'primary', `data-track="cta-${s.slug}-bottom" data-pulse`)}</div>
    ${noVin()}
  </section>

  ${caseStudies.length || guides.length
    ? html`<section class="svc__block" aria-labelledby="kc-h"><h2 class="h3" id="kc-h">Read more</h2>
      ${articleList([...caseStudies.slice(0, 6), ...guides])}${caseStudies.length ? html`<p class="more-link">${caseStudies.length > 6 ? html`<a class="link-arrow" href="/knowledge/">All case studies</a> ` : ''}${finderLink}</p>` : ''}</section>`
    : ''}
</div>

${relatedTiles(s.related)}
`;

  return layout({
    path,
    title: s.metaTitle,
    description: s.metaDescription,
    body,
    schema: [
      webPage({ path, title: s.metaTitle, description: s.metaDescription }),
      breadcrumbs(crumbs),
      serviceLd(s),
      faqPage(s.faqs),
    ],
  });
}

/** Nationwide remote option for visitors who land on a Washington page from anywhere in the US. */
export const remoteBand = ({ track }) => html`<section class="rband" aria-labelledby="rband-h">
    <h2 class="h2" id="rband-h">Not in Washington? We program remotely, nationwide.</h2>
    <p>Your vehicle stays in your bay. We run the factory software through the Autel tablet, Windows laptop or TOPDON RLink Lite at your shop.</p>
    <div class="hero__actions">${button('/remote.html', 'See Remote OEM Programming', 'primary', `data-track="remote-band-${track}"`)}<a class="link-arrow" href="/remote-pricing.html" data-track="pricing-band-${track}">Remote programming prices</a></div>
  </section>`;

export function relatedTiles(slugs) {
  const list = slugs.map((x) => bySlug[x]).filter(Boolean).slice(0, 3);
  if (!list.length) return '';
  return html`<section class="section section--tight section--panel" aria-labelledby="related-title"><div class="wrap">
    <h2 id="related-title" class="h2">Often needed with this</h2>
    ${tileGrid(list.map((x) => ({ slug: x.slug, name: x.navTitle || x.name, tag: x.summary, photo: slots.service[x.slug] || slots[x.scope === 'wa' ? 'diagnostics' : x.group === 'Remote programming' ? 'remote' : 'bench'] })), { big: false })}
  </div></section>`;
}

export { plain };
