import { html } from '../lib/html.mjs';
import { layout, button, requestHref, telLink, mailLink, serviceRows, url, verifyBox, ctaBand } from './layout.mjs';
import { national, washington, bySlug } from '../data/services.mjs';
import { makes } from '../data/makes.mjs';
import { site } from '../data/site.mjs';
import { webPage, faqPage } from '../lib/schema.mjs';

const homeFaqs = [
  { q: 'Who offers remote automotive programming nationwide?', a: 'Kaizen Automotive provides remote OEM programming to repair shops across the United States. Your technician connects a J2534 pass-thru interface or a supported Autel tool to the vehicle, and Kaizen runs the manufacturer\'s programming software remotely.' },
  { q: 'Can a used ECU, BCM or TCM be made to work in my vehicle?', a: 'Often, yes. Many used modules can be cloned from the vehicle\'s original module, which transfers its VIN, security and configuration data. Some can be reprogrammed instead. Kaizen confirms which approach fits the part before you buy or ship anything.' },
  { q: 'Does Kaizen provide local service in Washington State?', a: 'Yes. Kaizen provides in-person OEM programming, advanced electrical and network diagnostics, ADAS calibration and key programming across Greater Puget Sound, including Seattle, Bellevue, Lynnwood, Everett, Kent, Renton, Auburn and Tacoma.' },
  { q: 'What do I need for a remote programming session?', a: 'A J2534-compliant interface or supported Autel tool, a Windows laptop with stable internet at the vehicle, a programming power supply, and the vehicle\'s VIN.' },
];

export function homePage({ articles }) {
  const remote = national.filter((s) => s.group === 'Remote programming');
  const modules = national.filter((s) => s.group !== 'Remote programming');
  const groups = ['Domestic', 'Asian', 'European'].map((o) => ({ o, list: makes.filter((m) => m.origin === o) }));
  const featured = articles.slice(0, 3);

  const body = html`
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">OEM-level automotive technology specialists</p>
      <h1 class="hero__title" id="hero-title">Advanced Automotive Programming, Module Cloning <span class="hero__amp">&amp;</span> Diagnostics</h1>
      <p class="hero__lede">Nationwide remote programming, module cloning and diagnostic support for repair shops, with specialized local services throughout Washington State.</p>
      <div class="hero__actions">
        ${button(requestHref('remote-programming'), 'Request Remote Programming', 'primary', 'data-track="cta-hero-remote"')}
        ${button(requestHref('module-cloning'), 'Request Module Cloning', 'ghost', 'data-track="cta-hero-cloning"')}
        <a class="hero__local" href="${requestHref('local-service')}" data-track="cta-hero-local">Request Local Service in Washington</a>
      </div>
    </div>
    <figure class="link-diagram" aria-labelledby="diagram-cap">
      <ol class="link-diagram__chain">
        <li><span class="link-diagram__k">01</span><span class="link-diagram__v">Vehicle in your bay</span><span class="link-diagram__d">Battery support connected</span></li>
        <li><span class="link-diagram__k">02</span><span class="link-diagram__v">J2534 or Autel interface</span><span class="link-diagram__d">Your existing equipment</span></li>
        <li><span class="link-diagram__k">03</span><span class="link-diagram__v">Laptop with internet</span><span class="link-diagram__d">Secure remote session</span></li>
        <li class="is-kaizen"><span class="link-diagram__k">04</span><span class="link-diagram__v">Kaizen specialist</span><span class="link-diagram__d">OEM software and procedure</span></li>
      </ol>
      <figcaption id="diagram-cap">How a remote programming session connects. The vehicle never leaves your shop.</figcaption>
    </figure>
  </div>
  <div class="wrap hero__split">
    <div class="scope scope--national">
      <p class="scope__label">Nationwide</p>
      <p class="scope__text">Remote OEM programming, remote diagnostics, Autel Remote Expert, and mail-in cloning, bench and board-level work, for shops in all 50 states.</p>
    </div>
    <div class="scope scope--wa">
      <p class="scope__label">Washington State</p>
      <p class="scope__text">In-person OEM programming, electrical and network diagnostics, ADAS calibration and key programming across ${site.serviceArea.summary}.</p>
    </div>
  </div>
</section>

<section class="section" id="nationwide" aria-labelledby="nat-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__num">01</span> Nationwide remote programming</p>
        <h2 class="h2" id="nat-title">Manufacturer software, without buying every subscription.</h2>
      </div>
      <p class="section-head__text">Your technician handles the connection at the vehicle. Kaizen runs the manufacturer's programming procedure remotely, so the job and the customer stay in your shop.</p>
    </div>
    ${serviceRows(remote)}
  </div>
</section>

<section class="section section--panel" aria-labelledby="mod-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__num">02</span> Module programming and cloning</p>
        <h2 class="h2" id="mod-title">When a module has to be replaced, programmed or rescued.</h2>
      </div>
      <p class="section-head__text">New, used and remanufactured modules each need a different approach. We confirm the right one for your part number before you buy a donor or ship anything.</p>
    </div>
    <div class="compare" data-reveal>
      <div class="compare__col">
        <h3 class="compare__h">Program it</h3>
        <p>Best for <strong>new</strong> modules. Manufacturer software loads the correct calibration and VIN, then security and setup procedures are completed.</p>
        <a class="link-arrow" href="${url('remote-oem-programming')}">Remote OEM programming</a>
      </div>
      <div class="compare__col">
        <h3 class="compare__h">Clone it</h3>
        <p>Best for <strong>used</strong> modules. Your original module's data is transferred into the replacement, so the vehicle accepts it with its VIN, security and configuration intact.</p>
        <a class="link-arrow" href="${url('module-cloning')}">Module cloning</a>
      </div>
      <div class="compare__col">
        <h3 class="compare__h">Recover it</h3>
        <p>For modules left unresponsive by a failed flash, or that will not communicate. Recovery on the vehicle, on the bench or at board level.</p>
        <a class="link-arrow" href="${url('failed-module-recovery')}">Failed module recovery</a>
      </div>
    </div>
    ${serviceRows(modules)}
  </div>
</section>

<section class="section" id="washington" aria-labelledby="wa-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__num">03</span> Washington State local services</p>
        <h2 class="h2" id="wa-title">Hands-on work across Greater Puget Sound.</h2>
      </div>
      <p class="section-head__text">For jobs that need a specialist at the vehicle: programming, electrical and network faults, ADAS calibration and key work.</p>
    </div>
    <div class="wa-grid">
      ${serviceRows(washington)}
      <aside class="area-card" aria-label="Service area">
        <p class="area-card__label">Service area</p>
        <ul class="area-card__cities">${site.serviceArea.cities.map((c) => html`<li>${c}</li>`)}</ul>
        <p class="area-card__note">and the wider ${site.serviceArea.summary} region. These are areas we serve, not office locations.</p>
        <a class="link-arrow" href="/washington-service-area.html">Washington service area</a>
      </aside>
    </div>
  </div>
</section>

<section class="section section--panel" aria-labelledby="who-title">
  <div class="wrap who">
    <div>
      <p class="eyebrow"><span class="eyebrow__num">04</span> Who we work with</p>
      <h2 class="h2" id="who-title">A technical extension of your shop.</h2>
      <p class="section-head__text">Kaizen gives automotive businesses access to manufacturer-level programming and diagnostic expertise, so they can finish complex jobs in-house instead of sending vehicles out or investing in every OEM platform.</p>
    </div>
    <ul class="who__list">
      <li><strong>Independent repair shops</strong><span>Finish programming and electrical jobs in-house.</span></li>
      <li><strong>Collision repair facilities</strong><span>Module setup, scans and calibrations after repair.</span></li>
      <li><strong>Dealerships</strong><span>Other-brand programming and overflow.</span></li>
      <li><strong>Transmission specialists</strong><span>TCM programming, cloning and adaptation.</span></li>
      <li><strong>Fleet operators</strong><span>Remote diagnostics and programming without downtime.</span></li>
      <li><strong>Technicians</strong><span>A specialist on call for the hard ones.</span></li>
      <li><strong>Vehicle owners</strong><span>Direct local service in Washington, and mail-in nationwide.</span></li>
    </ul>
  </div>
</section>

<section class="section section--light" aria-labelledby="makes-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__num">05</span> Manufacturer coverage</p>
        <h2 class="h2" id="makes-title">Domestic, Asian and European platforms.</h2>
      </div>
      <p class="section-head__text">Support depends on the model year, module and the procedure the manufacturer allows. Send the VIN and we will confirm before you book.</p>
    </div>
    <div class="makes" data-reveal>
      ${groups.map((g) => html`<div class="makes__group"><h3 class="makes__h">${g.o}</h3><ul>${g.list.map((m) => html`<li>${m.full}</li>`)}</ul></div>`)}
    </div>
    <a class="link-arrow link-arrow--dark" href="/manufacturers.html">Manufacturer directory</a>
  </div>
</section>

<section class="section" aria-labelledby="cap-title">
  <div class="wrap capabilities">
    <div>
      <p class="eyebrow"><span class="eyebrow__num">06</span> Capabilities</p>
      <h2 class="h2" id="cap-title">The tooling behind the work.</h2>
    </div>
    <dl class="spec spec--wide">
      ${site.credentials.nastf ? html`<div class="spec__row"><dt>Security access</dt><dd>NASTF licensed for vehicle security work, including key and immobilizer procedures.</dd></div>` : ''}
      ${site.equipment.map((e) => html`<div class="spec__row"><dt>${e.label}</dt><dd>${e.detail}</dd></div>`)}
      <div class="spec__row"><dt>Service modes</dt><dd>Remote sessions, mail-in bench work, and in-person service in Washington State.</dd></div>
    </dl>
    ${verifyBox(['Add verified credibility indicators: years in business, OEM software subscriptions held, training or certifications, professional memberships, and links to Google/Yelp review profiles. Do not add review text or ratings to the site itself unless they come from a verified source.'])}
  </div>
</section>

${featured.length ? html`<section class="section section--panel" aria-labelledby="kc-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__num">07</span> Knowledge Center</p>
        <h2 class="h2" id="kc-title">Technical notes from the bench.</h2>
      </div>
      <p class="section-head__text">Programming requirements, module compatibility and diagnostic findings, written for technicians.</p>
    </div>
    <ul class="article-cards">${featured.map((a) => html`<li data-reveal><a href="${a.path}"><span class="article-cards__type">${a.typeLabel}</span><h3 class="article-cards__title">${a.title}</h3><p>${a.description}</p></a></li>`)}</ul>
    <a class="link-arrow" href="/knowledge/">All articles</a>
  </div>
</section>` : ''}

<section class="section" id="contact" aria-labelledby="faq-title">
  <div class="wrap home-faq">
    <div>
      <p class="eyebrow"><span class="eyebrow__num">08</span> Common questions</p>
      <h2 class="h2" id="faq-title">Before you call.</h2>
      <p class="section-head__text">Phone ${telLink('link-strong')}<br>Email ${mailLink('link-strong')}</p>
    </div>
    <div class="faq">${homeFaqs.map((f, i) => html`<details class="faq__item" ${i === 0 ? 'open' : ''}><summary><h3 class="faq__q">${f.q}</h3><span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__a"><p>${f.a}</p></div></details>`)}</div>
  </div>
</section>

${ctaBand({ title: 'Have a module that needs programming, cloning or recovery?' })}
`;

  const title = 'Remote OEM Programming & Module Cloning | Kaizen Automotive';
  const description = 'Nationwide remote OEM programming, ECU, BCM and TCM programming and module cloning for shops, plus local diagnostics and ADAS calibration in Washington.';
  return layout({ path: '/index.html', title, description, body, schema: [webPage({ path: '/', title, description }), faqPage(homeFaqs)] });
}

export { bySlug };
