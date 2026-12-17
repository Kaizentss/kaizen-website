import { html, inline, plain } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, telLink, verifyBox, related, faqList, ctaBand, url } from './layout.mjs';
import { breadcrumbs, service as serviceLd, faqPage, webPage } from '../lib/schema.mjs';
import { site } from '../data/site.mjs';

const scopeLabel = { national: 'Nationwide services', wa: 'Washington services' };
const scopeAnchor = { national: '/services.html#nationwide', wa: '/services.html#washington' };

export function servicePage(s, { articles = [] } = {}) {
  const path = url(s.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: scopeLabel[s.scope], path: scopeAnchor[s.scope] },
    { name: s.navTitle || s.name, path },
  ];
  const ctaLabel = {
    'remote-programming': 'Request Remote Programming',
    'module-programming': 'Request Module Programming',
    'module-cloning': 'Request Module Cloning',
    'local-service': 'Request Local Service',
    'electrical-diagnostics': 'Request Electrical Diagnostics',
    'adas-calibration': 'Request ADAS Calibration',
  }[s.requestType] || 'Request a Quote';

  const caseStudies = articles.filter((a) => a.type === 'case-study');
  const guides = articles.filter((a) => a.type !== 'case-study');

  const body = html`
<section class="page-hero">
  <div class="wrap page-hero__grid">
    <div class="page-hero__main">
      ${breadcrumb(crumbs)}
      <p class="eyebrow">${s.eyebrow}</p>
      <h1 class="h1">${s.h1}</h1>
      <p class="lede">${inline(s.lede)}</p>
      <div class="actions">
        ${button(requestHref(s.requestType), ctaLabel, 'primary', `data-track="cta-${s.slug}"`)}
        <span class="actions__or">or call ${telLink('link-strong')}</span>
      </div>
    </div>
    <dl class="facts" aria-label="Service summary">
      <div class="facts__row"><dt>Coverage</dt><dd>${inline(s.availability)}</dd></div>
      <div class="facts__row"><dt>For</dt><dd>${s.audience.slice(0, 3).map((x, i) => (i && !/^[A-Z]{2}/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)).join(', ')}${s.audience.length > 3 ? ' and more' : ''}</dd></div>
      <div class="facts__row"><dt>Start with</dt><dd>Year, make, model, VIN and the module or fault</dd></div>
    </dl>
  </div>
</section>

<div class="wrap service-layout">
  <nav class="toc" aria-label="On this page">
    <p class="toc__title">On this page</p>
    <ol>
      <li><a href="#overview">Overview</a></li>
      <li><a href="#problems">Common problems</a></li>
      <li><a href="#vehicles">Vehicles</a></li>
      <li><a href="#requirements">Requirements</a></li>
      <li><a href="#process">How it works</a></li>
      <li><a href="#faq">Questions</a></li>
    </ol>
  </nav>

  <div class="service-body">
    ${verifyBox(s.verify)}

    <section id="overview" class="block" aria-labelledby="overview-h">
      <h2 class="h2" id="overview-h">${s.whatIs || `What is ${s.name}?`}</h2>
      <div class="prose">${s.overview.map((p) => html`<p>${inline(p)}</p>`)}</div>
      ${(s.sections || []).map((sec) => html`<div class="subsection"><h3 class="h3">${sec.h}</h3><div class="prose">${sec.body.map((p) => html`<p>${inline(p)}</p>`)}</div></div>`)}
    </section>

    <section class="block block--split" aria-labelledby="audience-h">
      <div>
        <h2 class="h2" id="audience-h">Who it is for</h2>
        <ul class="ticks">${s.audience.map((a) => html`<li>${a}</li>`)}</ul>
      </div>
      <div id="problems">
        <h2 class="h2">Common problems it solves</h2>
        <ul class="ticks ticks--red">${s.problems.map((p) => html`<li>${inline(p)}</li>`)}</ul>
      </div>
    </section>

    <section id="vehicles" class="block" aria-labelledby="vehicles-h">
      <h2 class="h2" id="vehicles-h">Supported vehicles and manufacturers</h2>
      <div class="prose"><p>${inline(s.vehicles)}</p><p>See the <a href="/manufacturers.html">manufacturer directory</a> for the makes Kaizen works on.</p></div>
    </section>

    <section id="requirements" class="block" aria-labelledby="req-h">
      <h2 class="h2" id="req-h">Equipment and requirements</h2>
      <dl class="spec">${s.requirements.map((r) => html`<div class="spec__row"><dt>${r.label}</dt><dd>${inline(r.detail)}</dd></div>`)}</dl>
    </section>

    <section class="block" aria-labelledby="avail-h">
      <h2 class="h2" id="avail-h">Availability and coverage</h2>
      <div class="prose"><p>${inline(s.availability)}</p>
      ${s.scope === 'national'
        ? html`<p>Remote and mail-in services are available across the United States. In-person services are limited to <a href="/washington-service-area.html">Washington State</a>.</p>`
        : html`<p>In-person service covers ${site.serviceArea.cities.join(', ')} and the wider ${site.serviceArea.summary} area. Shops outside Washington can use our <a href="/services.html#nationwide">remote and mail-in services</a>.</p>`}
      </div>
    </section>

    <section id="process" class="block" aria-labelledby="process-h">
      <h2 class="h2" id="process-h">How it works</h2>
      <ol class="steps">${s.steps.map((st) => html`<li class="steps__item" data-reveal><h3 class="steps__t">${st.t}</h3><p>${inline(st.d)}</p></li>`)}</ol>
    </section>

    <section class="block block--request" aria-labelledby="howreq-h">
      <h2 class="h2" id="howreq-h">How to request this service</h2>
      <div class="prose"><p>Use the request form and choose <strong>${ctaLabel.replace('Request ', '')}</strong>, or call ${telLink()}. Include the VIN and, if you have it, the module part number and photos of the module label. We reply with whether the job can be done, what it needs, and next steps.</p></div>
      ${button(requestHref(s.requestType), ctaLabel, 'primary')}
    </section>

    <section id="faq" class="block" aria-labelledby="faq-h">
      <h2 class="h2" id="faq-h">Frequently asked questions</h2>
      ${faqList(s.faqs)}
    </section>

    ${caseStudies.length || guides.length
      ? html`<section class="block" aria-labelledby="kc-h"><h2 class="h2" id="kc-h">${caseStudies.length ? 'Technical case studies and guides' : 'Technical guides'}</h2>
        <ul class="article-list">${[...caseStudies, ...guides].map((a) => html`<li><a href="${a.path}"><span class="article-list__type">${a.typeLabel}</span><span class="article-list__title">${a.title}</span></a></li>`)}</ul></section>`
      : ''}
    ${caseStudies.length ? '' : verifyBox(['No verified case study for this service yet. Add one in src/content/knowledge/ with type: case-study and services: [' + s.slug + '] and it will appear here automatically.'], 'Case study slot')}

    ${s.externalRefs?.length ? html`<section class="block" aria-labelledby="refs-h"><h2 class="h3" id="refs-h">External references</h2><ul class="refs">${s.externalRefs.map((r) => html`<li><a href="${r.url}" rel="noopener">${r.label}</a></li>`)}</ul></section>` : ''}
  </div>
</div>

${related(s.related)}
${ctaBand({ type: s.requestType })}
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

export { plain };
