import { html } from '../lib/html.mjs';
import { layout, button, requestHref, url, ctaBand, photo } from './layout.mjs';
import { slots } from '../data/photos.mjs';
import { washington } from '../data/services.mjs';
import { makes } from '../data/makes.mjs';
import { site } from '../data/site.mjs';
import { webPage, faqPage } from '../lib/schema.mjs';

const homeFaqs = [
  { q: 'Who offers remote automotive programming nationwide?', a: 'Kaizen Automotive provides remote OEM programming to repair shops across the United States. Your technician connects a J2534 pass-thru interface or a supported Autel tool to the vehicle, and Kaizen runs the manufacturer\'s programming software remotely.' },
  { q: 'Can a used ECU, BCM or TCM be made to work in my vehicle?', a: 'Often, yes. Many used modules can be cloned from the vehicle\'s original module, which transfers its VIN, security and configuration data. Some can be reprogrammed instead. Kaizen confirms which approach fits the part before you buy or ship anything.' },
  { q: 'Does Kaizen provide local service in Washington State?', a: 'Yes. Kaizen provides in-person OEM programming, advanced electrical and network diagnostics, ADAS calibration and key programming across Greater Puget Sound, including Seattle, Bellevue, Lynnwood, Everett, Kent, Renton, Auburn and Tacoma.' },
  { q: 'What do I need for a remote programming session?', a: 'A J2534-compliant interface or supported Autel tool, a Windows laptop with stable internet at the vehicle, a programming power supply, and the vehicle\'s VIN.' },
];

export const homeTiles = [
  { slug: 'remote-oem-programming', slot: 'remote', name: 'Remote programming', tag: 'Your bay. Our OEM software.' },
  { slug: 'module-cloning', slot: 'cloning', name: 'Module cloning', tag: 'Used module, original data.' },
  { slug: 'bench-programming', slot: 'bench', name: 'Bench & board-level', tag: 'Off the car. Back to life.' },
  { slug: 'mail-in-module-programming', slot: 'mailin', name: 'Mail-in', tag: 'Ship the module to us.' },
  { slug: 'electrical-diagnostics', slot: 'diagnostics', name: 'Diagnostics', tag: 'Electrical and network faults. WA.' },
  { slug: 'adas-calibration', slot: 'adas', name: 'ADAS calibration', tag: 'Cameras and radar. WA.' },
];

export function tileGrid(tiles, { big = true } = {}) {
  return html`<ul class="tiles${big ? ' tiles--big' : ''}">${tiles.map((t, i) => html`<li class="tile" data-reveal>
    <a href="${url(t.slug)}" class="tile__link">
      ${photo(t.photo || slots[t.slot] || slots.service[t.slug], { cls: 'tile__img', sizes: '(max-width: 760px) 100vw, 33vw', label: t.name })}
      <span class="tile__text"><span class="tile__name">${t.name}</span><span class="tile__tag">${t.tag}</span></span>
    </a></li>`)}</ul>`;
}

export function kaizenWay() {
  const items = slots.way.filter((w) => w.photo);
  return html`<section class="section section--flush" aria-labelledby="way-title">
  <div class="wrap">
    <p class="eyebrow">The Kaizen way</p>
    <h2 class="h2 sr-only" id="way-title">The Kaizen way</h2>
    <ul class="way">${items.map((w) => html`<li class="way__item" data-reveal>${photo(w.photo, { cls: 'way__img', sizes: '(max-width: 760px) 100vw, 50vw' })}<p class="way__line">${w.line}</p></li>`)}</ul>
  </div>
</section>`;
}

export function homePage({ articles }) {
  const body = html`
<section class="vhero" aria-labelledby="hero-title">
  ${photo(slots.hero, { cls: 'vhero__img', eager: true, label: 'hero: technician programming a module' })}
  <div class="wrap vhero__inner">
    <p class="eyebrow">Remote nationwide · In person in Washington</p>
    <h1 class="vhero__title" id="hero-title">OEM Programming, Module Cloning <span class="hero__amp">&amp;</span> Diagnostics</h1>
    <p class="vhero__lede">For repair shops. The car stays in your bay.</p>
    <div class="hero__actions">
      ${button(requestHref(), 'Request service', 'primary', 'data-track="cta-hero"')}
      <a class="btn btn--ghost" href="tel:${site.phone.e164}" data-track="phone"><span>${site.phone.display}</span></a>
    </div>
  </div>
</section>

<section class="badges" aria-label="Capabilities">
  <ul class="wrap badges__list">
    ${site.credentials.nastf ? html`<li>NASTF licensed</li>` : ''}
    <li>OEM software</li><li>J2534 pass-thru</li><li>Autel Remote Expert</li><li>Bench &amp; board-level</li>
  </ul>
</section>

<section class="section section--flush" aria-labelledby="svc-title">
  <div class="wrap">
    <h2 class="h2 sr-only" id="svc-title">Services</h2>
    ${tileGrid(homeTiles)}
    <p class="more-link"><a class="link-arrow" href="/services.html">All services</a></p>
  </div>
</section>

${kaizenWay()}

<section class="section section--flush" aria-labelledby="proof-title">
  <div class="wrap">
    <p class="eyebrow">Proof</p>
    <h2 class="h2" id="proof-title">Front radar. Before and after.</h2>
    <div class="ba">
      <figure class="ba__item" data-reveal>${photo(slots.proof[0], { cls: 'ba__img', sizes: '(max-width: 760px) 50vw, 40vw' })}<figcaption><span>Before</span>4.3°</figcaption></figure>
      <figure class="ba__item" data-reveal>${photo(slots.proof[1], { cls: 'ba__img', sizes: '(max-width: 760px) 50vw, 40vw' })}<figcaption><span>After</span>0.9°</figcaption></figure>
    </div>
    <p class="more-link"><a class="link-arrow" href="/work.html">More proof from real jobs</a></p>
  </div>
</section>

<section class="section section--panel" aria-labelledby="how-title">
  <div class="wrap">
    <p class="eyebrow">Remote programming</p>
    <h2 class="h2" id="how-title">Three steps. No shipping the car.</h2>
    <ol class="big-steps">
      <li data-reveal><span class="big-steps__n">1</span><strong>Connect</strong><span>Your J2534 or Autel tool, laptop and battery support.</span></li>
      <li data-reveal><span class="big-steps__n">2</span><strong>We program</strong><span>Factory software, run remotely by our specialist.</span></li>
      <li data-reveal><span class="big-steps__n">3</span><strong>Done</strong><span>Coded, relearned and scanned before we disconnect.</span></li>
    </ol>
  </div>
</section>

${slots.gallery.length ? html`<section class="section section--flush" aria-labelledby="gal-title">
  <div class="wrap">
    <p class="eyebrow">From our bays</p>
    <h2 class="h2" id="gal-title">Real jobs. Real modules.</h2>
    <ul class="gallery">${slots.gallery.map((g) => html`<li data-reveal>${photo(g, { cls: 'gallery__img', sizes: '(max-width: 760px) 50vw, 25vw' })}</li>`)}</ul>
    <p class="more-link"><a class="link-arrow" href="/work.html">See all our work</a></p>
  </div>
</section>` : ''}

<section class="section section--light" aria-labelledby="makes-title">
  <div class="wrap">
    <p class="eyebrow">Makes we work on</p>
    <h2 class="h2 sr-only" id="makes-title">Makes we work on</h2>
    <ul class="make-wall">${makes.map((m) => html`<li>${m.name}</li>`)}</ul>
    <a class="link-arrow link-arrow--dark" href="/manufacturers.html">Check your vehicle</a>
  </div>
</section>

<section class="split" aria-labelledby="wa-title">
  ${photo(slots.washington, { cls: 'split__img', sizes: '(max-width: 900px) 100vw, 50vw', label: 'Washington: on-site job' })}
  <div class="split__body">
    <p class="eyebrow">Washington State</p>
    <h2 class="h2" id="wa-title">We come to your shop.</h2>
    <ul class="chips">${site.serviceArea.cities.map((c) => html`<li>${c}</li>`)}</ul>
    <ul class="mini-links">${washington.map((s) => html`<li><a href="${url(s.slug)}">${s.navTitle || s.name}</a></li>`)}</ul>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="wrap home-faq">
    <h2 class="h2" id="faq-title">Quick answers</h2>
    <div class="faq">${homeFaqs.map((f) => html`<details class="faq__item"><summary><h3 class="faq__q">${f.q}</h3><span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__a"><p>${f.a}</p></div></details>`)}</div>
  </div>
</section>

${ctaBand()}
`;

  const title = 'Remote OEM Programming & Module Cloning | Kaizen Automotive';
  const description = 'Nationwide remote OEM programming, ECU, BCM and TCM programming and module cloning for shops, plus local diagnostics and ADAS calibration in Washington.';
  return layout({ path: '/index.html', title, description, body, schema: [webPage({ path: '/', title, description }), faqPage(homeFaqs)] });
}


