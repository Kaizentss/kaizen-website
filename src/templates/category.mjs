import { html } from '../lib/html.mjs';
import { layout, breadcrumb, button, requestHref, verifyBox, faqList, url, photo, addrLink, phoneButton, noVin, quickAnswers } from './layout.mjs';
import { site, equipmentNote } from '../data/site.mjs';
import { gallerySets } from '../data/gallery.mjs';
import { breadcrumbs, webPage, service as serviceLd, faqPage } from '../lib/schema.mjs';
import { collisionBanner, regionList } from './collision.mjs';
import { caseBlock } from './knowledge.mjs';
import { toolLinks } from '../data/make-focus.mjs';
import { connSvg, connTabs } from './remote-connect.mjs';

/** One service tab page: Remote, Mobile or Mail-in. */
export function categoryPage(c, { articles = [] } = {}) {
  const path = url(c.slug);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services.html' }, { name: c.name, path }];
  const n = c.items.length;
  const cols = n % 4 === 0 ? 4 : n % 5 === 0 ? 5 : 3;
  const body = html`
<section class="vhero vhero--page${c.heroDiagram ? ' vhero--conn' : ''}">
  ${c.heroDiagram ? connSvg() : photo(c.hero, { cls: 'vhero__img', eager: true, label: c.name })}
  <div class="wrap vhero__inner"><div class="vhero__copy">
    ${breadcrumb(crumbs)}
    <h1 class="vhero__title vhero__title--page">${c.title}</h1>
    <p class="vhero__lede">${c.lede}</p>
    ${c.badge ? html`<p class="rank-badge">${c.badge.logo ? html`<span class="rank-badge__brand"><span class="rank-badge__logo"><img src="${c.badge.logo}" alt="${c.badge.logoAlt}" width="120" height="18"></span>${c.badge.stars ? html`<span class="rank-badge__stars" role="img" aria-label="${c.badge.stars} out of 5 stars">${'\u2605'.repeat(c.badge.stars)}</span>` : ''}</span>` : ''}${c.badge.big ? html`<span class="rank-badge__big">${c.badge.big}</span>` : ''}<span class="rank-badge__text">${c.badge.text}</span></p>` : ''}
    <div class="hero__actions">
      ${button(requestHref(c.requestType), c.cta, 'primary', `data-track="cta-${c.slug}" data-pulse`)}
      ${phoneButton()}
    </div>
    ${c.heroDiagram ? connTabs() : ''}
    ${c.pricingTab ? html`<a class="conn__tab conn__tab--price" href="${url('remote-pricing')}" data-track="pricing-tab">${c.pricingTab}<svg viewBox="0 0 26 14" aria-hidden="true"><path d="M1 7h23M18 1.5 24 7l-6 5.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : ''}
  </div></div>
</section>

<div class="wrap svc cat">
  ${verifyBox(c.verify)}
  ${c.quick ? quickAnswers(c.quick, { track: c.slug, label: c.cta }) : ''}
  ${c.collision ? collisionBanner({ track: c.slug }) : ''}
  ${c.partners ? html`<ul class="chips chips--big cat__partners" aria-label="Who we partner with">${c.partners.map((p) => html`<li>${p}</li>`)}</ul>` : ''}

  ${c.showAddress && site.address ? html`<p class="cat__center"><strong>${site.address.name}</strong> ${addrLink('link-strong')}</p>` : ''}

  <h2 class="sr-only">What we do</h2>
  <ul class="cat__items cat__items--${cols}">${c.items.map((it) => {
    const inner = html`${it.photo ? photo(it.photo, { cls: 'cat__img', square: true, sizes: `(max-width: 900px) 50vw, ${Math.round(100 / cols)}vw` }) : html`<span class="cat__img cat__img--none" aria-hidden="true"></span>`}<span class="cat__text"><strong>${it.t}</strong><span>${it.d}</span></span>`;
    const g = it.gallery && gallerySets[it.gallery];
    if (g) {
      // Card opens the photo viewer at frame 1; the other frames ride along hidden (site.js lightbox).
      const [first, ...rest] = g;
      return html`<li class="cat__item" data-lightbox="${it.t}"><button type="button" class="cat__link gallery__open" data-full="${first.src}" data-alt="${first.alt}" aria-label="Open ${g.length} photos: ${it.t}">${inner}<span class="cat__count" aria-hidden="true">${g.length} photos</span></button>${rest.map((f) => html`<button type="button" class="gallery__open" data-full="${f.src}" data-alt="${f.alt}" hidden tabindex="-1">${f.alt}</button>`)}</li>`;
    }
    return html`<li class="cat__item">${it.link ? html`<a class="cat__link" href="${url(it.link)}">${inner}</a>` : html`<div class="cat__link">${inner}</div>`}</li>`;
  })}</ul>

  ${c.facts ? html`<section class="svc__block" aria-labelledby="facts-h">
    <h2 class="h2" id="facts-h">${c.name} programming at a glance</h2>
    <dl class="glance">${c.facts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
  </section>` : ''}

  ${c.profile ? html`<section class="re-profile" aria-labelledby="re-h">
    <h2 class="h2" id="re-h">Find us on Autel Remote Expert</h2>
    ${c.profile.note ? html`<p class="cat__note">${c.profile.note}</p>` : ''}
    <div class="re-top">
    <div class="re-card">
      <div class="re-card__head">
        <span class="re-card__logo"><picture><source type="image/webp" srcset="/assets/img/remote-expert-logo-128.webp 1x, /assets/img/remote-expert-logo-256.webp 2x"><img src="/assets/img/remote-expert-logo-128.png" width="64" height="64" alt="Kaizen RemoteExpert logo" decoding="async"></picture></span>
        <strong class="re-card__name">${c.profile.name}</strong>
        <span class="re-card__fav"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#e8333a" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.5h2c.7-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg><span>Favorite</span></span>
      </div>
      <div class="re-card__body">${c.profile.sections.map((sec) => html`<div class="re-card__sec"><h3>${sec.h}</h3><dl>${sec.rows.map(([k, v, stars]) => html`<div><dt>${k}</dt><dd>${stars ? html`<span class="re-stars" role="img" aria-label="${stars} out of 5 stars">${'\u2605'.repeat(stars)}</span> ` : ''}${v}</dd></div>`)}</dl></div>`)}</div>
    </div>
    ${c.profile.code ? html`<div class="re-code">
      <h3>Designate us as your expert</h3>
      <p>Designated order code</p>
      <div class="re-code__row"><code class="re-code__val">${c.profile.code}</code><button type="button" class="re-code__copy" data-copy="${c.profile.code}">Copy</button></div>
      <p class="fineprint">Case-sensitive.</p>
    </div>` : ''}
    </div>
    ${c.profile.steps ? html`<ol class="re-steps" data-lightbox="Designate us on Autel Remote Expert">${c.profile.steps.map((st, k) => html`<li><button type="button" class="gallery__open re-steps__btn" data-full="${st.img}" data-alt="Step ${k + 1}: ${st.t}${k === c.profile.steps.length - 1 && c.profile.code ? ` (code ${c.profile.code})` : ''}" aria-label="View step ${k + 1}: ${st.t}"><img src="${st.img}" width="700" height="525" alt="Autel Remote Expert tablet, step ${k + 1}: ${st.t}" loading="lazy" decoding="async"><span><b>${k + 1}</b> ${st.t}</span></button></li>`)}</ol>` : ''}
  </section>` : ''}
  ${c.kit ? html`<section class="kit" aria-labelledby="kit-h">
    <h2 class="h2" id="kit-h">What you need</h2>
    <ul class="kit__grid kit__grid--3">${c.kit.needs.map((k) => html`<li>${k.or ? html`<span class="kit__or">${k.or}</span>` : ''}<strong>${k.t}</strong><span>${k.d}</span></li>`)}</ul>
    <p class="cat__note"><strong>${equipmentNote}</strong></p>
    ${c.kit.limits ? html`<ul class="price-need__list kit__limits">${c.kit.limits.map((l) => html`<li><strong>${l.t}</strong><span>${l.d}</span></li>`)}</ul>` : ''}
    ${c.kit.fit ? html`<h3 class="kit__h">Which setup fits</h3>
    <table class="kit__table kit__table--fit"><thead><tr><th scope="col">You have</th><th scope="col">Used for</th><th scope="col">Limits</th></tr></thead><tbody>${c.kit.fit.map((f) => html`<tr><td>${f.t}</td><td>${f.use}</td><td>${f.limit}</td></tr>`)}</tbody></table>
    <p class="mk-links"><a class="link-arrow" href="${requestHref()}" data-track="cta-${c.slug}-compat">Have us check compatibility</a> <a class="link-arrow" href="/knowledge/remote-programming-checklist.html">Remote programming checklist</a></p>` : ''}
    <h3 class="kit__h">Autel devices with Remote Expert</h3>
    <table class="kit__table"><thead><tr><th scope="col">Autel device</th><th scope="col">Interface</th></tr></thead><tbody>${c.kit.devices.map((d) => html`<tr><td>${d.device}${d.note ? html`<small>${d.note}</small>` : ''}</td><td>${d.iface}</td></tr>`)}</tbody></table>
  </section>` : ''}
  ${c.badge?.credit ? html`<p class="fineprint cat__credit">${c.badge.credit}</p>` : ''}
  ${c.makesLink ? html`<section class="svc__block" aria-labelledby="tools-h">
    <h2 class="h2" id="tools-h">Factory software by make</h2>
    <ul class="kit__grid kit__grid--tools">${toolLinks.map((t) => html`<li><strong>${t.t}</strong><span>${t.links.map(([n, h], i) => html`${i ? ', ' : ''}<a href="${h}">${n}</a>`)}</span></li>`)}</ul>
    <p class="more-link"><a class="link-arrow" href="/manufacturers.html">See all of the makes we support</a></p>
  </section>` : ''}

  ${c.modules ? html`<section class="svc__block" aria-labelledby="mods-h">
    <h2 class="h2" id="mods-h">Modules we program remotely</h2>
    <ul class="chips chips--big">${c.modules.map((m) => html`<li>${m}</li>`)}</ul>
    <p class="cat__note">It depends on the make, the model year and what the manufacturer allows. Send the VIN and the module, and we will confirm.</p>
  </section>` : ''}

  ${c.steps ? html`<section class="svc__block" aria-labelledby="steps-h">
    <h2 class="h2" id="steps-h">${c.stepsTitle || 'How mail-in works'}</h2>
    <ol class="big-steps big-steps--4">${c.steps.map((st, i) => html`<li><span class="big-steps__n">${String(i + 1).padStart(2, '0')}</span><strong>${st.t}</strong><span>${st.d}</span></li>`)}</ol>
  </section>` : ''}

  ${c.regions ? html`<section class="svc__block" aria-labelledby="area-h">
    <h2 class="h2" id="area-h">Areas we serve</h2>
    ${regionList()}
  </section>` : ''}

  ${c.faqs?.length ? html`<section class="svc__block cat__faq" aria-labelledby="faq-h">
    <h2 class="h2" id="faq-h">Questions</h2>
    ${faqList(c.faqs, 'faq', { openFirst: false })}
    ${c.endCta ? html`<div class="hero__actions cat__end">${button(requestHref(c.requestType), c.cta, 'primary', `data-track="cta-${c.slug}-bottom" data-pulse`)}${phoneButton()}</div>${noVin()}` : ''}
  </section>` : ''}

  ${c.cases ? caseBlock(articles.filter(c.cases.pick), { title: c.cases.title }) : ''}
</div>`;
  return layout({ path, title: c.metaTitle, description: c.metaDescription, body, current: 'services', schema: [
    webPage({ path, title: c.metaTitle, description: c.metaDescription }),
    breadcrumbs(crumbs),
    ...(c.service ? [serviceLd({ slug: c.slug, name: c.service.name, lede: c.metaDescription, scope: c.service.scope, audience: c.service.audience })] : []),
    ...(c.faqs?.length ? [faqPage(c.faqs)] : []),
  ] });
}
