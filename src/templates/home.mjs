import { html } from '../lib/html.mjs';
import { layout, button, requestHref, url, ctaBand, photo, makeLogo, phoneButton, faqList } from './layout.mjs';
import { slots, workGroups, manifest, alt as photoAlt } from '../data/photos.mjs';
import { washington } from '../data/services.mjs';
import { makes } from '../data/makes.mjs';
import { makePages, makeHref } from '../data/make-pages.mjs';
import { collisionBanner } from './collision.mjs';
import { site, equipmentList, equipmentNote } from '../data/site.mjs';
import { webPage, faqPage } from '../lib/schema.mjs';
import { served } from '../data/served.mjs';

const homeFaqs = [
  { q: 'Who offers remote automotive programming nationwide?', a: 'Kaizen Automotive provides remote OEM programming to repair shops across the United States. Your technician connects the vehicle with a supported Autel tablet, a Windows laptop and interface, or a TOPDON RLink Lite, and Kaizen runs the manufacturer\'s programming software remotely. See [remote OEM programming](/remote.html).' },
  { q: 'Can a used ECU, BCM or TCM be made to work in my vehicle?', a: 'Often, yes. Many used modules can be cloned from the vehicle\'s original module, which transfers its VIN, security and configuration data. Some can be reprogrammed instead. Kaizen confirms which approach fits the part before you buy or ship anything.' },
  { q: 'Does Kaizen provide local service in Washington State?', a: 'Yes. Kaizen provides in-person OEM programming, advanced electrical and network diagnostics, ADAS calibration and key programming across Greater Puget Sound from Arlington to Olympia, including Marysville, Everett, Lynnwood, Seattle, Bellevue, Renton, Kent, Federal Way, Tacoma, Puyallup and Lacey.' },
  { q: 'Can someone program a module without towing the vehicle to a dealer?', a: 'Often, yes. Nationwide, Kaizen programs replacement modules and transmissions remotely while the vehicle stays at the repair shop. In Washington, Kaizen also comes to the shop.' },
  { q: 'Who can diagnose a difficult electrical problem near Seattle?', a: 'Kaizen Automotive does [electrical and network diagnostics](/electrical-diagnostics.html) for repair shops, collision centers and dealerships across Greater Puget Sound, on site or at its Lynnwood center.' },
  { q: 'Who does mobile ADAS calibration for body shops in Washington?', a: 'Kaizen Automotive comes to body shops from Arlington to Olympia for [camera, radar, blind-spot and surround-view calibration](/adas-calibration.html), including Everett, Bellevue, Seattle, Kent and Tacoma.' },
  { q: 'Do you take sublet work from collision shops and dealerships?', a: 'Yes. In Washington, Kaizen handles OEM programming, ADAS calibration, pre-repair and post-repair scans, SRS and electrical diagnostics as sublet work for collision centers and dealerships, at your shop or at the Lynnwood center. Remote programming and scans are available nationwide.' },
  { q: 'What do I need for a remote programming session?', a: 'Any one of these:', list: equipmentList, stack: true, after: `Plus wired internet, a programming power supply and the vehicle's VIN. ${equipmentNote}` },
];

/** The three service tabs, as photo tiles (home and services page). */
export const serviceTiles = [
  { slug: 'remote', slot: 'remote', name: 'Remote', tag: 'Pre-scan, post-scan, programming, diagnostics.' },
  { slug: 'mobile', photo: 'programming-lightning-bay', name: 'Mobile', tag: 'On site across Washington.' },
  { slug: 'mail-in', slot: 'mailin', name: 'Mail-in', tag: 'Ship the module to us.' },
];
export const homeTiles = serviceTiles;

export function tileGrid(tiles, { big = true } = {}) {
  return html`<ul class="tiles${big ? ' tiles--big' : ''}">${tiles.map((t, i) => html`<li class="tile" data-reveal>
    <a href="${url(t.slug)}" class="tile__link">
      ${photo(t.photo || slots[t.slot] || slots.service[t.slug], { cls: 'tile__img', sizes: '(max-width: 760px) 100vw, 33vw', label: t.name })}
      <span class="tile__text"><span class="tile__name">${t.name}</span><span class="tile__tag">${t.tag}</span></span>
    </a></li>`)}</ul>`;
}

// Roy 2026-12-20: hand-curated home wall. Opens on the lit-up board, then bench and vehicle shots alternate
// (checkerboard on 4 columns), with greens, silvers and cars in the bay spread out so no two similar shots touch.
const HOME_WALL = [
  'fem-board-led', 'tesla-model-y-bay-programming', 'dme-bench-connectors', 'chevy-tahoe-bay',
  'range-rover-velar-bay', 'fem-mcu-chip', 'adas-tacoma-calibration-frame', 'dme-install-this-one',
  'fem-board-full', 'bmw-x5-bay', 'dme-label-used-replacement', 'adas-gti-target-stand',
  'adas-windshield-camera-level', 'fem-eeprom-chip', 'tesla-frunk-open', 'dme-donor-jumpers',
  'dme-connectors-mat', 'adas-corner-reflector-setup', 'bmw-ekpm-module', 'jeep-wrangler-bay',
  'adas-camera-angle-gauge', 'dme-marked-ok', 'tesla-model-y', 'gm-tcm-in-hand',
  'wrx-engine-beside-car', 'solterra-parking-sensor-angle', 'solterra-front-adas-bay', 'wrx-engine-belt-drive',
];
function homeWall() {
  const used = new Set([slots.washington, ...homeTiles.map((t) => t.photo || slots[t.slot]), ...Object.values(slots.service)]);
  return HOME_WALL.filter((x) => manifest[x] && !used.has(x));
}

export function homePage({ articles }) {
  const body = html`
<section class="vhero vhero--map" aria-labelledby="hero-title">
  <img class="vhero__map" src="/assets/img/served-map.svg" width="1000" height="600" alt="" fetchpriority="high" decoding="async">
  <div class="wrap vhero__inner">
    <p class="eyebrow">Remote nationwide · In person in Washington</p>
    <h1 class="vhero__title" id="hero-title">OEM Programming, Module Cloning <span class="hero__amp">&amp;</span> Diagnostics</h1>
    <p class="vhero__lede">Replaced a module or transmission? Our technicians program it remotely with factory software. The car stays in your bay.</p>
    <div class="hero__actions">
      ${button(requestHref(), 'Request Service / Ask for Estimate', 'primary', 'data-track="cta-hero" data-pulse')}
      ${phoneButton()}
    </div>
    <ul class="vhero__paths">
      <li><a class="link-arrow" href="/remote.html" data-track="hero-path-remote">Nationwide: remote programming for shops</a></li>
      <li><a class="link-arrow" href="/collision-sublet-services.html" data-track="hero-path-collision">Washington: collision sublets and ADAS</a></li>
    </ul>
    <ul class="vhero__stats">
      <li><strong>${served.clients.toLocaleString('en-US')}</strong><span>Client shops served</span></li>
      <li><strong>${served.total.toLocaleString('en-US')}</strong><span>Remote jobs completed</span></li>
    </ul>
  </div>
</section>

<section class="section section--flush" aria-labelledby="work-title">
  <div class="wrap">
    <h2 class="h2 sr-only" id="work-title">Our work</h2>
    <ul class="gallery" data-lightbox="Our work">${homeWall().map((g) => html`<li data-reveal><button type="button" class="gallery__open" data-full="/assets/photos/${g}-${manifest[g].large ? '1600' : '800'}.webp" data-alt="${photoAlt[g] || ''}" aria-label="Open photo: ${photoAlt[g] || 'Our work'}">${photo(g, { cls: 'gallery__img', sizes: '(max-width: 760px) 50vw, 33vw' })}</button></li>`)}</ul>
    <p class="more-link"><a class="link-arrow" href="/work.html">More of our work</a></p>
  </div>
</section>

<section class="section section--flush" aria-labelledby="svc-title">
  <div class="wrap">
    <p class="eyebrow">Services</p>
    <h2 class="h2 sr-only" id="svc-title">Services</h2>
    ${tileGrid(homeTiles, { big: false })}
    ${collisionBanner({ track: 'home' })}
    <p class="more-link"><a class="link-arrow" href="/services.html">All services</a></p>
  </div>
</section>

<section class="section section--light" aria-labelledby="makes-title">
  <div class="wrap">
    <p class="eyebrow">Makes we work on</p>
    <h2 class="h2 sr-only" id="makes-title">Makes we work on</h2>
    <ul class="logo-wall">${makes.map((m) => makePages[m.slug]
      ? html`<li class="logo-wall__item--link"><a href="${makeHref(m.slug)}">${makeLogo(m.name)}<span>${m.name}</span></a></li>`
      : html`<li>${makeLogo(m.name)}<span>${m.name}</span></li>`)}</ul>
    <a class="link-arrow link-arrow--dark" href="/manufacturers.html">Check your vehicle</a>
  </div>
</section>

<section class="badges" aria-label="Capabilities">
  <ul class="wrap badges__list">
    ${site.credentials.nastf ? html`<li>NASTF licensed</li>` : ''}
    <li>OEM software</li><li>J2534 pass-thru</li><li>Autel Remote Expert</li><li>Bench &amp; board-level</li>
  </ul>
</section>

<section class="split" aria-labelledby="wa-title">
  ${photo(slots.washington, { cls: 'split__img', sizes: '(max-width: 900px) 100vw, 50vw', label: 'Washington: on-site job' })}
  <div class="split__body">
    <p class="eyebrow">Pacific Northwest</p>
    <h2 class="h2" id="wa-title">Local in Washington. Nationwide by remote.</h2>
    <ul class="chips">${site.serviceArea.cities.map((c) => html`<li>${c}</li>`)}</ul>
    <ul class="mini-links">${washington.map((s) => html`<li><a href="${url(s.slug)}">${s.navTitle || s.name}</a></li>`)}</ul>
    <p class="more-link"><a class="link-arrow" href="/about.html">About Kaizen</a></p>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="wrap home-faq">
    <h2 class="h2" id="faq-title">Quick answers</h2>
    ${faqList(homeFaqs, 'faq', { openFirst: false })}
  </div>
</section>

`;

  const title = 'Remote OEM Programming & Module Cloning | Kaizen Automotive';
  const description = 'Nationwide remote OEM programming for repair shops after a module or transmission replacement. Mobile collision sublets and ADAS in Washington. Request service.';
  return layout({ path: '/index.html', title, description, body, schema: [webPage({ path: '/', title, description }), faqPage(homeFaqs)] });
}


