import { html, raw } from '../lib/html.mjs';
import { layout, breadcrumb, verifyBox, ctaBand, url, PREVIEW } from './layout.mjs';
import { bySlug } from '../data/services.mjs';
import { breadcrumbs, webPage, article as articleLd } from '../lib/schema.mjs';

export const TYPE_LABELS = {
  'case-study': 'Case study',
  guide: 'Technical guide',
  requirements: 'Programming requirements',
  reference: 'Reference',
  faq: 'FAQ',
};

const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function knowledgeIndex(articles) {
  const path = '/knowledge/';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Knowledge Center', path }];
  const types = Object.keys(TYPE_LABELS).filter((t) => articles.some((a) => a.type === t));
  const body = html`
<section class="page-hero page-hero--simple"><div class="wrap">
  ${breadcrumb(crumbs)}
  <p class="eyebrow">Kaizen Technical Knowledge Center</p>
  <h1 class="h1">Programming, cloning and diagnostics, explained.</h1>
  <p class="lede">Technical guides, programming requirements and anonymized case studies from Kaizen's work on modern vehicles. Written for technicians and shop owners.</p>
</div></section>
<section class="section section--tight"><div class="wrap">
  ${verifyBox(['Case studies are the highest-value content for search and AI citation. Add real, anonymized cases (no full VINs, no customer names) using docs/CONTENT-GUIDE.md. None have been invented.'], 'Case studies')}
  ${types.map((t) => html`<div class="kc-group">
    <h2 class="h2">${TYPE_LABELS[t]}s</h2>
    <ul class="article-cards">${articles.filter((a) => a.type === t).map((a) => html`<li><a href="${a.path}">
      <span class="article-cards__type">${a.typeLabel}${a.makes?.length ? html` · ${a.makes.join(', ')}` : ''}</span>
      <h3 class="article-cards__title">${a.title}</h3>
      <p>${a.description}</p>
      <time datetime="${a.date}">${fmtDate(a.date)}</time>
    </a></li>`)}</ul>
  </div>`)}
</div></section>
${ctaBand()}`;
  const title = 'Technical Knowledge Center | Kaizen Automotive';
  const description = 'Technical guides, OEM programming requirements, module compatibility notes and anonymized case studies on remote programming, module cloning and electrical diagnostics.';
  return layout({
    path, title, description, body, current: 'knowledge',
    schema: [webPage({ path, title, description, type: 'CollectionPage' }), breadcrumbs(crumbs), {
      '@type': 'ItemList',
      itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: 'https://kaizen-automotive.com' + a.path, name: a.title })),
    }],
  });
}

export function articlePage(a) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Knowledge Center', path: '/knowledge/' }, { name: a.title, path: a.path }];
  const services = (a.services || []).map((s) => bySlug[s]).filter(Boolean);
  const facts = [
    ['Vehicle', a.vehicle], ['Module', a.module], ['Complaint', a.symptom],
    ['Applies to', (a.makes || []).join(', ')], ['Modules', (a.modules || []).join(', ')],
  ].filter(([, v]) => v);

  const body = html`
<article class="article">
  <header class="page-hero page-hero--simple"><div class="wrap">
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${a.typeLabel}</p>
    <h1 class="h1 h1--article">${a.title}</h1>
    <p class="lede">${a.description}</p>
    <p class="article__meta">By Kaizen Automotive · <time datetime="${a.date}">${fmtDate(a.date)}</time>${a.updated ? html` · Updated <time datetime="${a.updated}">${fmtDate(a.updated)}</time>` : ''}</p>
  </div></header>
  <div class="wrap article__layout">
    <aside class="article__aside">
      ${facts.length ? html`<dl class="spec spec--compact">${facts.map(([k, v]) => html`<div class="spec__row"><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : ''}
      ${a.headings.length > 2 ? html`<nav class="toc toc--inline" aria-label="Contents"><p class="toc__title">Contents</p><ol>${a.headings.map((h) => html`<li><a href="#${h.id}">${h.text}</a></li>`)}</ol></nav>` : ''}
    </aside>
    <div class="prose prose--article">
      ${a.draft && PREVIEW ? verifyBox(['Draft article: not included in the production build.']) : ''}
      ${raw(a.html)}
      ${services.length ? html`<aside class="article__services"><p class="eyebrow">Related services</p><ul>${services.map((s) => html`<li><a href="${url(s.slug)}">${s.name}</a></li>`)}</ul></aside>` : ''}
    </div>
  </div>
</article>
${ctaBand()}`;
  return layout({
    path: a.path, title: (a.seoTitle || a.title).length > 50 ? (a.seoTitle || a.title) : `${a.seoTitle || a.title} | Kaizen Automotive`, description: a.description, body, current: 'knowledge', ogType: 'article',
    schema: [webPage({ path: a.path, title: a.title, description: a.description }), breadcrumbs(crumbs), articleLd({ ...a, about: [...(a.makes || []), ...(a.modules || [])] })],
  });
}
