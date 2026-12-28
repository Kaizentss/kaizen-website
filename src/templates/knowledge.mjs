import { html, raw } from '../lib/html.mjs';
import { layout, breadcrumb, verifyBox, url, makeLogo, button, requestHref, phoneButton, noVin, REVIEW } from './layout.mjs';
import { COLLISION_PATH } from '../data/collision.mjs';
import { bySlug } from '../data/services.mjs';
import { makeBySlug } from '../data/makes.mjs';
import { makePages, makeHref } from '../data/make-pages.mjs';
import { FINDER_PATH, faultCodes, symptomGroups, remoteOptions, remoteLinks } from '../data/symptoms.mjs';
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
export const articleList = (list) => html`<ul class="article-list">${list.map((a) => html`<li><a href="${a.path}"><span class="article-list__type">${a.typeLabel}${{ remote: ' · Remote', 'in-person': ' · Washington' }[a.delivery] || ''}</span><span class="article-list__title">${a.title}</span></a></li>`)}</ul>`;

/** "Case studies" block for service pages: up to `max` jobs, then a link to all of them. */
export const caseBlock = (list, { title = 'Case studies', max = 6 } = {}) => (list.length ? html`<section class="svc__block" aria-labelledby="kc-h"><h2 class="h2" id="kc-h">${title}</h2>
    ${articleList(list.slice(0, max))}
    <p class="more-link"><a class="link-arrow" href="/knowledge/">All case studies</a> <a class="link-arrow" href="${FINDER_PATH}">Find a fault code or symptom</a></p></section>` : '');

/** Services that moved to the Remote page; older articles still list them. */
const MERGED = new Set(['remote-oem-programming', 'remote-ecu-programming', 'remote-bcm-programming', 'remote-tcm-programming', 'j2534-remote-programming', 'autel-remote-expert', 'remote-diagnostics']);
const REMOTE_LINK = { name: 'Remote OEM programming', href: '/remote.html', id: '/remote.html#service' };

/** Request button of an article: what a shop with this problem would ask for. `cta` in the front matter wins. */
const CTA = { remote: 'Request Remote Programming', program: 'Get Help With a Replacement Module', mailin: 'Request Module Cloning', adas: 'Schedule ADAS Calibration', site: 'Request Programming Help', keys: 'Request Diagnostics', hands: 'Request Electrical Diagnostics' };
const articleCta = (a) => a.cta || (a.collision && a.remoteOption === 'hands' ? 'Request Collision Sublet Service' : CTA[a.remoteOption]) || 'Request Service / Ask for Estimate';

/** Service links of a case study: the commercial page that matches how the job was done comes first. */
const serviceLinks = (a) => [
  ...(a.delivery === 'remote' || (a.services || []).some((s) => MERGED.has(s)) ? [REMOTE_LINK, { name: 'Remote programming prices', href: '/remote-pricing.html' }] : []),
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
    ${t === 'case-study' ? html`<p class="kc-finder"><a class="link-arrow" href="${FINDER_PATH}">Find a fault code or symptom</a></p>` : ''}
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

/** "Can this be done remotely?" with links to the matching service pages. */
const remoteBlock = (a) => {
  const o = remoteOptions[a.remoteOption];
  if (!o) return '';
  return html`<h2 id="remote">Can this be done remotely?</h2><p>${o.a}</p><p>${o.links.map((l, i) => html`${i ? ' · ' : ''}<a href="${remoteLinks[l][0]}">${remoteLinks[l][1]}</a>`)}</p>`;
};

/** Guides list the case studies behind them (`cases`); a case study links back to those guides. */
const relatedArticles = (a, articles) => (a.type === 'case-study'
  ? articles.filter((g) => g.cases.includes(a.slug))
  : a.cases.map((slug) => articles.find((c) => c.slug === slug)).filter(Boolean));

/** Up to `max` other jobs like this one: same make first, then the next ones in the same symptom group (in a ring, so every job gets links). */
const similarJobs = (a, articles, max = 4) => {
  const cases = articles.filter((c) => c.type === 'case-study' && c.slug !== a.slug);
  const group = symptomGroups.find((g) => g.cases.includes(a.slug))?.cases || [];
  const at = group.indexOf(a.slug);
  const next = [...group.slice(at + 1), ...group.slice(0, Math.max(at, 0))].map((s) => cases.find((c) => c.slug === s)).filter(Boolean);
  return [...new Set([...cases.filter((c) => c.makes.some((m) => a.makes.includes(m))).slice(0, 2), ...next])].slice(0, max);
};

/** Link to the fault code and symptom finder (service pages, make pages and articles). */
export const finderLink = html`<a class="link-arrow" href="${FINDER_PATH}">Find a fault code or symptom</a>`;

/** Fault codes and symptoms from published case studies. */
export function finderPage(articles) {
  const path = FINDER_PATH;
  const bySlugArticle = Object.fromEntries(articles.map((a) => [a.slug, a]));
  const cases = articles.filter((a) => a.type === 'case-study');
  const grouped = symptomGroups.flatMap((g) => g.cases);
  for (const a of cases) if (grouped.filter((s) => s === a.slug).length !== 1) throw new Error(`symptoms.mjs: ${a.slug} must be in exactly one symptom group`);
  for (const s of [...grouped, ...faultCodes.map((c) => c.slug), ...symptomGroups.map((g) => g.guide)]) if (!bySlugArticle[s]) throw new Error(`symptoms.mjs: unknown article ${s}`);
  for (const c of faultCodes) if (!String(bySlugArticle[c.slug].codes || '').includes(c.code)) throw new Error(`symptoms.mjs: ${c.code} is not in the codes of ${c.slug}`);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Knowledge Center', path: '/knowledge/' }, { name: 'Fault codes and symptoms', path }];
  const title = 'Fault Codes and Vehicle Symptoms | Kaizen Automotive';
  const description = `${faultCodes.length} fault codes and ${cases.length} vehicle problems from completed Kaizen jobs, by code, symptom, year, make and model, each with what was found.`;
  const body = html`
<section class="page-hero page-hero--simple"><div class="wrap">
  ${breadcrumb(crumbs)}
  <p class="eyebrow">Kaizen Technical Knowledge Center</p>
  <h1 class="h1">Fault codes and symptoms</h1>
  <p class="lede">Every code and problem here comes from a vehicle we worked on. The same code can have another cause on your vehicle.</p>
</div></section>
<section class="section section--tight"><div class="wrap finder">
  <nav aria-label="On this page"><ul class="case-makes"><li><a href="#codes">Fault codes</a></li>${symptomGroups.map((g) => html`<li><a href="#${g.id}">${g.title}</a></li>`)}</ul></nav>
  <h2 class="h2" id="codes">Fault codes</h2>
  <div class="finder__scroll"><table class="finder__table"><thead><tr><th scope="col">Code</th><th scope="col">What it refers to</th><th scope="col">Vehicle and what we found</th></tr></thead><tbody>${faultCodes.map((c) => html`<tr><th scope="row">${c.code}</th><td>${c.meaning}</td><td><a href="${bySlugArticle[c.slug].path}">${bySlugArticle[c.slug].title}</a></td></tr>`)}</tbody></table></div>
  ${symptomGroups.map((g) => html`<h2 class="h2" id="${g.id}">${g.title}</h2>
  <div class="finder__scroll"><table class="finder__table"><thead><tr><th scope="col">Vehicle</th><th scope="col">Problem</th><th scope="col">Case study</th></tr></thead><tbody>${g.cases.map((s) => bySlugArticle[s]).map((a) => html`<tr><th scope="row">${a.vehicle}</th><td>${a.symptom}</td><td><a href="${a.path}">${a.title}</a></td></tr>`)}</tbody></table></div>
  <p class="more-link"><a class="link-arrow" href="${bySlugArticle[g.guide].path}">${bySlugArticle[g.guide].title}</a></p>`)}
  <aside class="article__services"><p class="eyebrow">Have a vehicle like this?</p><p>Send the year, make, model, symptom and codes. <a href="/remote.html">Remote services</a> are nationwide and <a href="/mobile.html">hands-on service</a> is in Washington.</p><div class="hero__actions">${button(requestHref(), 'Request Service / Ask for Estimate', 'primary', 'data-track="cta-finder"')}${phoneButton()}</div>${noVin()}</aside>
</div></section>`;
  return layout({
    path, title, description, body, current: 'knowledge',
    schema: [webPage({ path, title: 'Fault codes and symptoms', description, type: 'CollectionPage' }), breadcrumbs(crumbs), {
      '@type': 'ItemList', itemListElement: cases.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: 'https://kaizen-automotive.com' + a.path, name: a.title })),
    }],
  });
}

export function articlePage(a, articles = []) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Knowledge Center', path: '/knowledge/' }, { name: a.title, path: a.path }];
  const services = serviceLinks(a);
  const related = relatedArticles(a, articles);
  const similar = a.type === 'case-study' ? similarJobs(a, articles) : [];
  const makeLinks = a.type === 'case-study' ? a.makes.filter((m) => makePages[m]) : [];
  const facts = [
    ['Vehicle', a.vehicle], ['Module', a.module], ['Complaint', a.symptom], ['Codes', a.codes],
    ['Part replaced', a.replaced], ['Service performed', a.work], ['Result', a.result],
    ['Where', DELIVERY[a.delivery]], ['OEM software', a.software],
    ['Applies to', a.type === 'case-study' ? '' : (a.makes || []).map(makeName).join(', ')], ['Modules', (a.modules || []).join(', ')],
  ].filter(([, v]) => v);

  const body = html`
<article class="article">
  <header class="page-hero page-hero--simple"><div class="wrap">
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${a.typeLabel}</p>
    <h1 class="h1 h1--article">${a.title}</h1>
    <p class="lede">${a.description}</p>
    <p class="article__meta">By <a href="/about.html">Kaizen Automotive</a> · <time datetime="${a.date}">${fmtDate(a.date)}</time>${a.updated && a.updated !== a.date ? html` · Updated <time datetime="${a.updated}">${fmtDate(a.updated)}</time>` : ''}</p>
    <p class="article__cta"><a class="link-arrow" href="${requestHref()}" data-track="cta-case-${a.slug}-top">${articleCta(a)}</a>${services[0] ? html` <a class="link-arrow" href="${services[0].href}">${services[0].name}</a>` : ''}</p>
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
      ${remoteBlock(a)}
      ${related.length ? html`<h2 id="related">${a.type === 'case-study' ? 'Related guides' : 'Case studies'}</h2>${articleList(related)}` : ''}
      ${similar.length ? html`<h2 id="similar">Similar jobs</h2>${articleList(similar)}` : ''}
      <p class="more-link">${finderLink}</p>
      ${services.length || makeLinks.length ? html`<aside class="article__services"><p class="eyebrow">Related services</p><ul>${services.map((s) => html`<li><a href="${s.href}">${s.name}</a></li>`)}${makeLinks.map((m) => html`<li><a href="${makeHref(m)}">${makeName(m)} programming and diagnostics</a></li>`)}</ul><div class="hero__actions">${button(requestHref(), articleCta(a), 'primary', `data-track="cta-case-${a.slug}"`)}${phoneButton()}</div>${noVin()}</aside>` : ''}
    </div>
  </div>
</article>`;
  return layout({
    path: a.path, title: (a.seoTitle || a.title).length > 50 ? (a.seoTitle || a.title) : `${a.seoTitle || a.title} | Kaizen Automotive`, description: a.description, body, current: 'knowledge', ogType: 'article',
    schema: [webPage({ path: a.path, title: a.title, description: a.description }), breadcrumbs(crumbs), articleLd({ ...a, mentions: [...services.filter((s) => s.id).map((s) => s.id), ...makeLinks.map((m) => `${makeHref(m)}#service`)], about: [...(a.makes || []).map(makeName), ...(a.modules || []), ...(a.type === 'case-study' ? [a.vehicle, a.module, a.symptom, a.codes].filter(Boolean) : [])] })],
  });
}
