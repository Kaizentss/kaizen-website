import { html, raw } from '../lib/html.mjs';
import { layout, breadcrumb, verifyBox, url, makeLogo, button, requestHref, phoneButton, REVIEW } from './layout.mjs';
import { COLLISION_PATH } from '../data/collision.mjs';
import { bySlug } from '../data/services.mjs';
import { makeBySlug } from '../data/makes.mjs';
import { makePages, makeHref } from '../data/make-pages.mjs';
import { breadcrumbs, webPage, article as articleLd } from '../lib/schema.mjs';

export const TYPE_LABELS = {
  'case-study': 'Case study',
  guide: 'Technical guide',
  requirements: 'Programming requirements',
  reference: 'Reference',
  faq: 'FAQ',
};

const TYPE_PLURALS = { 'case-study': 'Case studies', requirements: 'Programming requirements' };

/** How a case study job was done, from its ticket (`delivery` in the front matter). Left out when the ticket does not say. */
export const DELIVERY = { remote: 'Remote', 'in-person': 'In person, Washington' };

/** Linked article titles. Case studies say how the job was done when it is on record. */
export const articleList = (list) => html`<ul class="article-list">${list.map((a) => html`<li><a href="${a.path}"><span class="article-list__type">${a.typeLabel}${a.delivery === 'remote' ? ' · Remote' : ''}</span><span class="article-list__title">${a.title}</span></a></li>`)}</ul>`;

/** "Case studies" block for service pages: up to `max` jobs, then a link to all of them. */
export const caseBlock = (list, { title = 'Case studies', max = 6 } = {}) => (list.length ? html`<section class="svc__block" aria-labelledby="kc-h"><h2 class="h2" id="kc-h">${title}</h2>
    ${articleList(list.slice(0, max))}
    <p class="more-link"><a class="link-arrow" href="/knowledge/">All case studies</a></p></section>` : '');

/** Service links of a case study: the commercial page that matches how the job was done comes first. */
const serviceLinks = (a) => [
  ...(a.delivery === 'remote' ? [{ name: 'Remote OEM programming', href: '/remote.html', id: '/remote.html#service' }, { name: 'Remote programming prices', href: '/remote-pricing.html' }] : []),
  ...(a.collision ? [{ name: 'Collision sublet services', href: COLLISION_PATH, id: `${COLLISION_PATH}#service` }] : []),
  ...(a.services || []).map((s) => bySlug[s]).filter(Boolean).map((s) => ({ name: s.name, href: url(s.slug), id: `${url(s.slug)}#service` })),
];

const makeName = (slug) => makeBySlug[slug]?.name || slug;

/** Case study photos: src/assets/cases/<name>.webp + .jpg, made by scripts/case-photos.py. */
const casePhoto = (p, cls) => html`<picture class="${cls}"><source type="image/webp" srcset="/assets/cases/${p.name}.webp"><img src="/assets/cases/${p.name}.jpg" width="800" height="600" alt="${p.alt}" loading="lazy" decoding="async"></picture>`;

const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function knowledgeIndex(articles) {
  const path = '/knowledge/';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Knowledge Center', path }];
  const types = Object.keys(TYPE_LABELS).filter((t) => articles.some((a) => a.type === t));
  // Case studies run A-Z by make, with a make picker that jumps to the first card of each make.
  const cases = articles.filter((a) => a.type === 'case-study').sort((a, b) => makeName(a.makes[0]).localeCompare(makeName(b.makes[0])) || a.title.localeCompare(b.title));
  const firstOfMake = new Map();
  for (const a of cases) if (!firstOfMake.has(a.makes[0])) firstOfMake.set(a.makes[0], a);
  const body = html`
<section class="page-hero page-hero--simple"><div class="wrap">
  ${breadcrumb(crumbs)}
  <p class="eyebrow">Kaizen Technical Knowledge Center</p>
  <h1 class="h1">Programming, cloning and diagnostics, explained.</h1>
  <p class="lede">Case studies, technical guides and programming requirements for modern vehicles. Written for technicians and shop owners.</p>
</div></section>
<section class="section section--tight"><div class="wrap">
  ${types.map((t) => html`<div class="kc-group">
    <h2 class="h2">${TYPE_PLURALS[t] || TYPE_LABELS[t] + 's'}</h2>
    ${t === 'case-study' && firstOfMake.size > 6 ? html`<nav aria-label="Case studies by make"><ul class="case-makes">${[...firstOfMake.keys()].map((m) => html`<li><a href="#${m}">${makeName(m)}</a></li>`)}</ul></nav>` : ''}
    <ul class="article-cards${t === 'case-study' ? ' article-cards--cases' : ''}">${(t === 'case-study' ? cases : articles.filter((a) => a.type === t)).map((a) => html`<li${firstOfMake.get(a.makes[0]) === a ? html` id="${a.makes[0]}"` : ''}><a href="${a.path}">
      ${a.type !== 'case-study' ? '' : a.photos.length ? casePhoto(a.photos[0], 'article-cards__img') : html`<span class="article-cards__img article-cards__img--logo">${makeLogo(makeName(a.makes[0]))}</span>`}
      <span class="article-cards__type">${a.type === 'case-study' && a.makes.length ? a.makes.map(makeName).join(', ') : html`${a.typeLabel}${a.makes?.length ? html` · ${a.makes.map(makeName).join(', ')}` : ''}`}</span>
      <h3 class="article-cards__title">${a.title}</h3>
      <p>${a.description}</p>
      <time datetime="${a.date}">${fmtDate(a.date)}</time>
    </a></li>`)}</ul>
  </div>`)}
</div></section>`;
  const title = 'Technical Knowledge Center | Kaizen Automotive';
  const description = 'Case studies by vehicle and symptom, technical guides and OEM programming requirements on remote programming, module cloning and electrical diagnostics.';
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
  const services = serviceLinks(a);
  const makeLinks = a.type === 'case-study' ? a.makes.filter((m) => makePages[m]) : [];
  const facts = [
    ['Vehicle', a.vehicle], ['Module', a.module], ['Complaint', a.symptom], ['Codes', a.codes],
    ['Service', DELIVERY[a.delivery]], ['OEM software', a.software],
    ['Applies to', a.type === 'case-study' ? '' : (a.makes || []).map(makeName).join(', ')], ['Modules', (a.modules || []).join(', ')],
  ].filter(([, v]) => v);

  const body = html`
<article class="article">
  <header class="page-hero page-hero--simple"><div class="wrap">
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${a.typeLabel}</p>
    <h1 class="h1 h1--article">${a.title}</h1>
    <p class="lede">${a.description}</p>
    <p class="article__meta">By <a href="/about.html">Kaizen Automotive</a> · <time datetime="${a.date}">${fmtDate(a.date)}</time>${a.updated ? html` · Updated <time datetime="${a.updated}">${fmtDate(a.updated)}</time>` : ''}</p>
  </div></header>
  <div class="wrap article__layout">
    <aside class="article__aside">
      ${facts.length ? html`<dl class="spec spec--compact">${facts.map(([k, v]) => html`<div class="spec__row"><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>` : ''}
      ${a.type !== 'case-study' && a.headings.length > 2 ? html`<nav class="toc toc--inline" aria-label="Contents"><p class="toc__title">Contents</p><ol>${a.headings.map((h) => html`<li><a href="#${h.id}">${h.text}</a></li>`)}</ol></nav>` : ''}
    </aside>
    <div class="prose prose--article">
      ${a.draft && REVIEW ? verifyBox(['Draft article: not included in the production build.']) : ''}
      ${a.photos.length ? html`<ul class="case-photos case-photos--${a.photos.length}" data-lightbox="${a.vehicle || a.title}">${a.photos.map((p) => html`<li><button type="button" class="gallery__open" data-full="/assets/cases/${p.name}.webp" data-alt="${p.alt}" aria-label="Open photo: ${p.alt}">${casePhoto(p, 'case-photos__img')}</button></li>`)}</ul>` : ''}
      ${raw(a.html)}
      ${services.length || makeLinks.length ? html`<aside class="article__services"><p class="eyebrow">Related services</p><ul>${services.map((s) => html`<li><a href="${s.href}">${s.name}</a></li>`)}${makeLinks.map((m) => html`<li><a href="${makeHref(m)}">${makeName(m)} programming and diagnostics</a></li>`)}</ul>${a.type === 'case-study' ? html`<div class="hero__actions">${button(requestHref(), 'Request Service / Ask for Estimate', 'primary', `data-track="cta-case-${a.slug}"`)}${phoneButton()}</div>` : ''}</aside>` : ''}
    </div>
  </div>
</article>`;
  return layout({
    path: a.path, title: (a.seoTitle || a.title).length > 50 ? (a.seoTitle || a.title) : `${a.seoTitle || a.title} | Kaizen Automotive`, description: a.description, body, current: 'knowledge', ogType: 'article',
    schema: [webPage({ path: a.path, title: a.title, description: a.description }), breadcrumbs(crumbs), articleLd({ ...a, mentions: [...services.filter((s) => s.id).map((s) => s.id), ...makeLinks.map((m) => `${makeHref(m)}#service`)], about: [...(a.makes || []).map(makeName), ...(a.modules || []), ...(a.type === 'case-study' ? [a.vehicle, a.module, a.symptom, a.codes].filter(Boolean) : [])] })],
  });
}
