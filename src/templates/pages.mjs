import { html, raw, inline } from '../lib/html.mjs';
import { photo, layout, breadcrumb, button, requestHref, telLink, smsLink, phoneNote, mailLink, addrLink, noVin, serviceRows, verifyBox, ctaBand, url, makeLogo } from './layout.mjs';
import { national, washington, services, requestTypes, serviceGroups } from '../data/services.mjs';
import { makes } from '../data/makes.mjs';
import { makePages, makeHref } from '../data/make-pages.mjs';
import { site, deliveryModes } from '../data/site.mjs';
import { breadcrumbs, webPage, faqPage, person } from '../lib/schema.mjs';
import { tileGrid, serviceTiles } from './home.mjs';
import { collisionBanner } from './collision.mjs';
import { categories } from '../data/categories.mjs';
import { servedMap } from './served.mjs';
import { slots, manifest, alt as photoAlt, workGroups } from '../data/photos.mjs';

const fallbackSlot = (x) => (x.scope === 'wa' ? 'diagnostics' : x.group === 'Remote programming' ? 'remote' : 'bench');
const svcTiles = (list) => tileGrid(list.map((x) => ({ slug: x.slug, name: x.navTitle || x.name, tag: x.summary, photo: slots.service[x.slug] || slots[fallbackSlot(x)] })), { big: false });

function simpleHero({ crumbs, eyebrow, title, lede, actions = '', img = '' }) {
  if (img) {
    return html`<section class="vhero vhero--page">
    ${photo(slots[img] || img, { cls: 'vhero__img', eager: true, label: title })}
    <div class="wrap vhero__inner">
      ${breadcrumb(crumbs)}
      ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1 class="vhero__title vhero__title--page">${title}</h1>
      ${lede ? html`<p class="vhero__lede">${inline(lede)}</p>` : ''}
      ${actions}
    </div></section>`;
  }
  return html`<section class="page-hero page-hero--simple"><div class="wrap">
    ${breadcrumb(crumbs)}
    <p class="eyebrow">${eyebrow}</p>
    <h1 class="h1">${title}</h1>
    ${lede ? html`<p class="lede">${inline(lede)}</p>` : ''}
    ${actions}
  </div></section>`;
}

/** Remote, mobile, Lynnwood center and mail-in, told apart in one place (Services and Contact). */
const modeList = () => html`<ul class="mk-avail">${deliveryModes.map((m) => html`<li><a href="${m.href}"><h3 class="h3">${m.t}</h3><span class="mk-avail__where">${m.where}</span><span>${m.d}</span></a></li>`)}</ul>`;

/* ───────────── Services directory: the three tabs ───────────── */
export function servicesPage() {
  const path = '/services.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path }];
  const body = html`
${simpleHero({ crumbs, eyebrow: '', title: 'Remote, mobile or mail-in', img: 'gm-cluster-after-tcm' })}
<section class="section section--tight"><div class="wrap">
  ${tileGrid(serviceTiles, { big: false })}
  ${collisionBanner({ track: 'services' })}
</div></section>
<section class="section section--tight"><div class="wrap svc">
  <section class="svc__block" aria-labelledby="modes-h">
    <h2 class="h2" id="modes-h">One company, four ways to get service</h2>
    <p class="cat__note">${site.identity}</p>
    ${modeList()}
  </section>
  <section class="svc__block" aria-labelledby="all-h">
    <h2 class="h2" id="all-h">All services</h2>
    ${serviceRows([...washington, ...national])}
  </section>
</div></section>`;
  const title = 'Remote, Mobile and Mail-In Services | Kaizen Automotive';
  const description = 'Remote OEM programming for shops nationwide, mobile and in-center service in Washington, and mail-in module work. Pick what fits and request service.';
  return layout({ path, title, description, body, current: 'services', schema: [webPage({ path, title, description, type: 'CollectionPage' }), breadcrumbs(crumbs)] });
}

export function manufacturersPage() {
  const path = '/manufacturers.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Manufacturers', path }];
  const origins = ['Domestic', 'Asian', 'European'];
  const faqs = [
    { q: 'Which vehicle manufacturers does Kaizen support?', a: `Kaizen works on ${makes.map((m) => m.name).join(', ')} vehicles, using each manufacturer\'s own service software. Support for a specific job depends on the model year, the module and the procedure the manufacturer allows.` },
    { q: 'Do you support Tesla?', a: 'Yes. Kaizen supports Tesla vehicles using Tesla Toolbox 3.' },
    { q: 'Can you program BMW, Mercedes-Benz or Ford modules remotely?', a: 'Remote programming is available for many modules on these brands through a compatible interface. Some procedures require specific hardware. Send the VIN and module to confirm.' },
    { q: 'Do you use manufacturer software?', a: 'Yes. OEM programming is performed with the manufacturer\'s own service software. Kaizen is independent and not affiliated with any vehicle manufacturer.' },
  ];
  const body = html`
${simpleHero({ crumbs, eyebrow: 'Manufacturer directory', title: 'Supported vehicle manufacturers', lede: 'Domestic, Asian and European. We confirm every job against the VIN.' , img: 'tesla-model-y-bay-programming' })}
<section class="section section--tight"><div class="wrap">
  ${verifyBox(['Software names are the public OEM tools for each make. Confirm any you do not use (e.g. Porsche PIWIS, Bentley ODIS, Volvo VIDA, Mitsubishi MUT-III) before launch.'])}
  ${origins.map((o) => html`<div class="mfr-group">
    <h2 class="h2">${o} makes</h2>
    <div class="table-wrap"><table class="mfr-table">
      <thead><tr><th scope="col">Make</th><th scope="col">Factory software</th></tr></thead>
      <tbody>${makes.filter((m) => m.origin === o).map((m) => html`<tr>
        <th scope="row">${makePages[m.slug]
          ? html`<a class="mfr-make mfr-make--link" href="${makeHref(m.slug)}">${makeLogo(m.name, 'mfr-logo')}<span>${m.full}</span></a>`
          : html`<span class="mfr-make">${makeLogo(m.name, 'mfr-logo')}<span>${m.full}</span></span>`}</th>
        <td>${m.platforms.join(', ')}</td>
      </tr>`)}</tbody>
    </table></div>
  </div>`)}
  <p class="fineprint">Manufacturer software names are listed to describe each manufacturer's service ecosystem, and logos are trademarks of their owners. Listing does not imply affiliation or endorsement.</p>
</div></section>
<section class="section section--tight section--panel"><div class="wrap home-faq">
  <div><p class="eyebrow">Questions</p><h2 class="h2">Manufacturer coverage</h2></div>
  <div class="faq">${faqs.map((f) => html`<details class="faq__item"><summary><h3 class="faq__q">${f.q}</h3><span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__a"><p>${f.a}</p></div></details>`)}</div>
</div></section>`;
  const title = 'OEM Programming by Make: Supported Vehicles | Kaizen Automotive';
  const description = 'Find your make. Factory software programming for GM, Ford, Stellantis, Tesla, Toyota, Honda, Nissan, BMW, Mercedes, VW and more.';
  return layout({ path, title, description, body, current: 'manufacturers', schema: [webPage({ path, title, description, type: 'CollectionPage' }), breadcrumbs(crumbs), faqPage(faqs)] });
}

/* ───────────── About ───────────── */
export function aboutPage() {
  const path = '/about.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'About', path }];
  const goals = ['Keep vehicles and repairs in-house.', 'Reduce unnecessary dealership visits and tow-outs.', 'Avoid extended dealership wait times.', 'Reduce repair cycle times.', 'Expand their technical capabilities.', 'Improve operational efficiency and customer satisfaction.', 'Maintain greater control over the repair process.'];
  const body = html`
${simpleHero({ crumbs, eyebrow: 'About Kaizen Automotive', title: 'Automotive Expertise. Continuous Improvement.', lede: 'Kaizen is an automotive technology specialist company focused on OEM module programming, advanced electrical diagnostics, and ADAS calibrations. From Toyota to Rolls-Royce, we support a wide range of manufacturers, helping professional automotive repair and collision facilities navigate the increasingly complex technology found in today’s vehicles.', img: 'bmw-x1-hood-battery-support' })}
<section class="section section--tight"><div class="wrap about-block">
  <p class="about-est">Kaizen Automotive was established in ${site.foundingYear} in ${site.foundingCity}.</p>
  <p class="big-line">As the automotive industry continues to evolve, electrical systems, software, and vehicle electronics are becoming some of the most demanding aspects of automotive repair.</p>
  <div class="prose"><p>Our focus is to stay ahead of these advancements through continuous education, investment in technology, and refinement of our diagnostic and programming methods.</p></div>
</div></section>
<section class="section section--tight" id="nationwide"><div class="wrap about-split">
  <h2 class="h2">Nationwide Experience. Local Expertise.</h2>
  <div class="prose">
    <p>Based in Washington State, Kaizen supports professional automotive repair and collision facilities both locally and nationwide.</p>
    <p>Our nationwide exposure allows us to encounter a diverse range of vehicle platforms, electrical failures, programming complications, and emerging automotive technologies. By experiencing these challenges on a national level, our team gains a broader technical perspective that benefits every repair facility we support.</p>
    <p>Through our partnerships, we provide repair facilities with access to OEM software, factory-level programming capabilities, advanced diagnostic resources, and specialized technical expertise without requiring them to independently maintain every manufacturer’s equipment and software.</p>
    <h3 class="h3">Our goal is to help repair facilities:</h3>
    <ul class="about-goals">${goals.map((g) => html`<li>${g}</li>`)}</ul>
  </div>
</div></section>
${servedMap()}
<section class="section section--tight" id="washington"><div class="wrap area">
  <div>
    <h2 class="h2">Washington service area</h2>
    <ul class="area__cities">${site.serviceArea.cities.map((c) => html`<li>${c}</li>`)}</ul>
    <p class="fineprint">Greater Puget Sound, Arlington to Olympia. Service areas, not office locations. Call to confirm availability for your location.</p>
    <p class="area__center"><strong>${site.address.name}</strong><br>${addrLink('link-strong')}</p>
    ${site.hours ? html`<p class="area__hours">${site.hours.map((h, i) => html`${i ? html`<br>` : ''}<strong>${h.label}:</strong> ${h.text}`)}</p>` : ''}
  </div>
  <div>
    <h2 class="h2">Local services</h2>
    ${serviceRows(washington)}
  </div>
</div></section>
<section class="section section--tight section--panel" id="partnerships"><div class="wrap about-split">
  <h2 class="h2">Built Around Partnerships</h2>
  <div class="prose">
    <p>Kaizen is an intentionally small, specialized company that prioritizes its partnered repair facilities.</p>
    <p>Rather than focusing solely on volume and rapid expansion, we prioritize the quality of our service and the relationships we build. Maintaining a focused network of partnered repair facilities allows us to dedicate greater attention to each client, provide responsive technical support, reduce downtime, and improve repair outcomes.</p>
    <p>We believe successful partnerships are built through reliability, transparency, technical competence, accountability, and mutual growth.</p>
    <p><strong>Our success is directly connected to the success of the repair facilities we support.</strong></p>
  </div>
</div></section>
<section class="section section--tight" id="future"><div class="wrap about-split">
  <h2 class="h2">Preparing for the Future of Automotive Repair</h2>
  <div class="prose">
    <p>As vehicles become increasingly software-driven, electronically complex, and electrified, the automotive repair industry must continue to adapt.</p>
    <p>Kaizen recognizes that electrical diagnostics, OEM programming, vehicle communication networks, and advanced driver assistance systems will play an increasingly important role in the future of automotive repair.</p>
    <p>We are committed to continuously improving our technical capabilities, investing in technician development, expanding OEM coverage, and developing more efficient methods of supporting professional repair facilities.</p>
    <p>Our mission is to build lasting relationships with automotive professionals throughout Washington State and across the nation, helping independent repair facilities remain competitive, technically capable, and prepared to service the vehicles of tomorrow.</p>
    <p>As the automotive industry advances, so will Kaizen.</p>
  </div>
</div></section>
<section class="section section--tight section--panel" id="founder"><div class="wrap about-split">
  <h2 class="h2">Our Founder</h2>
  <div class="prose">
    <p>Kaizen was founded by ${site.founder.name}, a Toyota Master Diagnostic Technician who, at the age of 33, has accumulated over 15 years of automotive industry experience, earned ASE A1–A8 and L1 certifications, and completed all Toyota technician certification programs.</p>
    <p>With an extensive technical background developed in the Pacific Northwest, Gino founded Kaizen around a fundamental principle of the Toyota Way: <em>Kaizen</em>, continuous improvement.</p>
    <p>His passion for automotive technology, electrical diagnostics, and professional development continues to shape the company’s direction. This philosophy remains at the core of Kaizen, influencing how we approach diagnostics, develop our technicians, implement technology, and support our partnered repair facilities.</p>
  </div>
</div></section>
<section class="section section--tight"><div class="wrap about-block">
  <p class="big-line">Continuous improvement is more than our name. It’s how we operate.</p>
  <p class="fineprint">${site.legalName} · ${telLink()} · ${mailLink()} · ${addrLink()}</p>
</div></section>`;
  const title = 'About Kaizen Automotive | OEM Programming, Diagnostics & ADAS';
  const description = 'Kaizen Automotive, est. 2019 in Seattle: OEM module programming, electrical diagnostics and ADAS calibration for repair and collision shops in Washington and nationwide.';
  return layout({ path, title, description, body, current: 'about', schema: [webPage({ path, title, description, type: 'AboutPage' }), breadcrumbs(crumbs), person()] });
}

/* ───────────── Contact ───────────── */
export function contactPage() {
  const path = '/contact.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact', path }];
  const body = html`
${simpleHero({ crumbs, eyebrow: 'Contact', title: 'Contact Kaizen Automotive', lede: 'Have a VIN? Request service. For anything else, text or call.' })}
<section class="section section--tight"><div class="wrap contact">
  <dl class="spec spec--wide">
    <div class="spec__row"><dt>Phone</dt><dd>${telLink('link-strong')} · ${smsLink('link-strong', 'Text us')}<br>${phoneNote()}</dd></div>
    <div class="spec__row"><dt>Email</dt><dd>${mailLink('link-strong')}</dd></div>
    <div class="spec__row"><dt>Remote and mail-in</dt><dd>Nationwide</dd></div>
    <div class="spec__row"><dt>In-person service</dt><dd>${site.serviceArea.cities.join(', ')} and Greater Puget Sound</dd></div>
    ${site.address ? html`<div class="spec__row"><dt>${site.address.name}</dt><dd>${addrLink('link-strong')}</dd></div>` : ''}
    ${(site.hours || []).map((h) => html`<div class="spec__row"><dt>${h.label} hours</dt><dd>${h.text}</dd></div>`)}
  </dl>
  <div class="contact__choices">
    <a class="choice" href="${site.requestUrl}" data-track="cta-contact"><span>Request Service / Ask for Estimate</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
    <p class="cat__note">For a specific vehicle. The form asks for the VIN.</p>
    ${noVin('No VIN, or a general question from your shop?')}
  </div>
</div></section>
<section class="section section--tight"><div class="wrap svc">
  <section class="svc__block" aria-labelledby="modes-h">
    <h2 class="h2" id="modes-h">Where we work</h2>
    ${modeList()}
  </section>
</div></section>`;
  const title = 'Contact Kaizen Automotive | Remote Programming & Diagnostics';
  const description = `Contact Kaizen Automotive at ${site.phone.display} or ${site.email} for remote programming, module cloning, diagnostics and Washington local service.`;
  return layout({ path, title, description, body, schema: [webPage({ path, title, description, type: 'ContactPage' }), breadcrumbs(crumbs)] });
}

/* ───────────── Request form ───────────── */
export function requestPage() {
  const path = '/request-service.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Request service', path }];
  const endpoint = site.forms.endpoint;
  const modules = ['ECM / PCM / ECU (engine or powertrain)', 'TCM (transmission)', 'BCM (body)', 'Instrument cluster', 'Immobilizer / keyless module', 'ADAS camera or radar', 'Airbag / restraint module', 'Gateway', 'Other / not sure'];
  const equipment = ['J2534 pass-thru device', 'Autel MaxiSYS tablet', 'Manufacturer (OEM) tool', 'Programming power supply', 'None of these'];
  const body = html`
${simpleHero({ crumbs, eyebrow: 'Request service', title: 'Request service or a quote', lede: 'Tell us about the vehicle and the job. We review every request and reply with whether we can do it, what it needs, and next steps.' })}
<section class="section section--tight"><div class="wrap request">
  <form class="form" id="request-form" ${endpoint ? html`action="${endpoint}" method="post" enctype="multipart/form-data"` : html`action="mailto:${site.email}" method="post" enctype="text/plain"`} data-endpoint="${endpoint || ''}" data-mailto="${site.email}" novalidate>
    <fieldset class="form__set">
      <legend class="form__legend"><span>01</span> What do you need?</legend>
      <div class="field">
        <label for="f-service">Requested service <span class="req" aria-hidden="true">*</span></label>
        <select id="f-service" name="service" required>
          <option value="">Choose a service</option>
          ${requestTypes.map((r) => html`<option value="${r.value}">${r.label}</option>`)}
        </select>
      </div>
      <fieldset class="field field--choices">
        <legend>Services <span class="opt">(tick all that apply)</span></legend>
        ${categories.map((c) => html`<label class="choice-input"><input type="checkbox" name="services" value="${c.slug}" data-type="${c.requestType}"><span>${c.name}</span></label>`)}
      </fieldset>
    </fieldset>

    <fieldset class="form__set">
      <legend class="form__legend"><span>02</span> Vehicle</legend>
      <div class="field-row field-row--3">
        <div class="field"><label for="f-year">Year <span class="req" aria-hidden="true">*</span></label><input id="f-year" name="vehicle_year" inputmode="numeric" pattern="(19|20)[0-9]{2}" maxlength="4" required autocomplete="off"></div>
        <div class="field"><label for="f-make">Make <span class="req" aria-hidden="true">*</span></label><input id="f-make" name="vehicle_make" list="makes" required autocomplete="off"><datalist id="makes">${makes.map((m) => html`<option value="${m.name}">`)}</datalist></div>
        <div class="field"><label for="f-model">Model <span class="req" aria-hidden="true">*</span></label><input id="f-model" name="vehicle_model" required autocomplete="off"></div>
      </div>
      <div class="field">
        <label for="f-vin">VIN <span class="opt">(17 characters, recommended)</span></label>
        <input id="f-vin" name="vin" maxlength="17" pattern="[A-HJ-NPR-Za-hj-npr-z0-9]{17}" autocomplete="off" spellcheck="false" aria-describedby="vin-help" class="mono">
        <p class="help" id="vin-help">The VIN lets us confirm software and part compatibility. It is used only to assess your request.</p>
      </div>
    </fieldset>

    <fieldset class="form__set">
      <legend class="form__legend"><span>03</span> Module and equipment</legend>
      <div class="field-row">
        <div class="field">
          <label for="f-module">Target module</label>
          <select id="f-module" name="target_module"><option value="">Not applicable / not sure</option>${modules.map((m) => html`<option>${m}</option>`)}</select>
        </div>
        <div class="field">
          <label for="f-partno">Module part number <span class="opt">(if known)</span></label>
          <input id="f-partno" name="module_part_number" autocomplete="off" class="mono">
        </div>
      </div>
      <fieldset class="field field--choices">
        <legend>Replacement module condition</legend>
        ${['Original', 'New', 'Used', 'Remanufactured', 'Not applicable'].map((v) => html`<label class="choice-input"><input type="radio" name="module_condition" value="${v}"><span>${v}</span></label>`)}
      </fieldset>
      <fieldset class="field field--choices">
        <legend>Equipment available at the vehicle</legend>
        ${equipment.map((v) => html`<label class="choice-input"><input type="checkbox" name="equipment" value="${v}"><span>${v}</span></label>`)}
      </fieldset>
      <div class="field">
        <label for="f-equip-detail">Interface make and model <span class="opt">(optional)</span></label>
        <input id="f-equip-detail" name="equipment_detail" autocomplete="off">
      </div>
    </fieldset>

    <fieldset class="form__set">
      <legend class="form__legend"><span>04</span> The problem</legend>
      <div class="field">
        <label for="f-desc">Description <span class="req" aria-hidden="true">*</span></label>
        <textarea id="f-desc" name="description" rows="6" required aria-describedby="desc-help"></textarea>
        <p class="help" id="desc-help">Symptoms, codes, what has been tested or replaced, and anything that happened before the problem started.</p>
      </div>
      <div class="field" data-uploads ${endpoint ? '' : 'hidden'}>
        <label for="f-files">Photos or documents <span class="opt">(optional, up to ${site.forms.maxUploadMB} MB total)</span></label>
        <input id="f-files" name="attachments" type="file" multiple accept="image/*,.pdf">
        <p class="help">Module labels, scan reports and wiring photos are helpful.</p>
      </div>
      <p class="help" data-uploads-mailto ${endpoint ? 'hidden' : ''}>You can attach photos of module labels or scan reports in the email this form prepares.</p>
    </fieldset>

    <fieldset class="form__set">
      <legend class="form__legend"><span>05</span> Your details</legend>
      <div class="field-row">
        <div class="field"><label for="f-name">Name or business <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" required autocomplete="organization"></div>
        <div class="field"><label for="f-phone">Phone <span class="req" aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" required autocomplete="tel"></div>
      </div>
      <div class="field"><label for="f-email">Email <span class="req" aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
      <div class="hp" aria-hidden="true"><label for="f-website">Leave this field empty</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
    </fieldset>

    <div class="form__submit">
      <button class="btn btn--primary" type="submit"><span>${endpoint ? 'Send request' : 'Prepare request email'}</span></button>
      <p class="help">${endpoint ? 'We reply by phone or email.' : html`This opens your email app with the request filled in, addressed to ${site.email}. Nothing is sent until you press send in your email app.`} See our <a href="/privacy.html">privacy notice</a>.</p>
    </div>
    <div class="form__status" role="status" aria-live="polite" tabindex="-1" data-status hidden></div>
    <noscript><p class="help">JavaScript is off. You can also call ${site.phone.display} or email ${site.email} with the details above.</p></noscript>
  </form>
  <aside class="request__aside">
    <div class="sticky">
      <p class="eyebrow">Prefer to call?</p>
      <p class="request__phone">${telLink('link-strong')} · ${phoneNote()}</p>
      <p>${mailLink()}</p>
      <h2 class="h3">Have ready</h2>
      <ul class="ticks">
        <li>Year, make, model and VIN</li>
        <li>Module part number and a photo of its label</li>
        <li>The interface you have at the vehicle</li>
        <li>Codes and what has been tried</li>
      </ul>
      ${verifyBox(['Form delivery: no backend exists yet, so the form prepares an email. Set site.forms.endpoint to a form service URL (e.g. Formspree, Basin, Netlify Forms or your own) to enable direct submission and file uploads.'])}
    </div>
  </aside>
</div></section>`;
  const title = 'Request Programming, Cloning or Local Service | Kaizen';
  const description = 'Request remote programming, module programming or cloning, Washington local service, electrical diagnostics or ADAS calibration from Kaizen Automotive.';
  return layout({ path, title, description, body, schema: [webPage({ path, title, description }), breadcrumbs(crumbs)] });
}

/* ───────────── Privacy ───────────── */
export function privacyPage() {
  const path = '/privacy.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Privacy', path }];
  const body = html`
${simpleHero({ crumbs, eyebrow: 'Privacy', title: 'Privacy notice' })}
<section class="section section--tight"><div class="wrap"><div class="prose prose--narrow">
  ${verifyBox(['Have this notice reviewed before launch.'])}
  <h2 class="h3">What we collect</h2>
  <p>When you send a service request we receive the details you provide: your name or business, contact details, vehicle information including the VIN, and a description of the problem, plus any files you attach.</p>
  <h2 class="h3">How we use it</h2>
  <p>We use it to assess and respond to your request and to perform the work. We do not sell your information. Vehicle details from service work may be used, anonymized and without VINs or customer details, in technical articles.</p>
  <h2 class="h3">Analytics and advertising</h2>
  <p>This site uses Google tags to measure visits and advertising performance. Google may set cookies for this purpose. You can control ad personalization at <a href="https://adssettings.google.com" rel="noopener">Google Ad Settings</a>.</p>
  <h2 class="h3">Contact</h2>
  <p>Questions about your information: ${mailLink()}.</p>
</div></div></section>`;
  const title = 'Privacy Notice | Kaizen Automotive';
  const description = 'How Kaizen Automotive collects and uses information submitted through service requests and website analytics.';
  return layout({ path, title, description, body, schema: [webPage({ path, title, description }), breadcrumbs(crumbs)] });
}

/* ───────────── 404 ───────────── */
export function notFoundPage() {
  const body = html`
<section class="page-hero page-hero--simple notfound"><div class="wrap">
  <p class="eyebrow">Error 404</p>
  <h1 class="h1">This page could not be found.</h1>
  <p class="lede">The address may have changed. These are the most requested pages:</p>
  <ul class="notfound__links">
    <li><a href="/remote.html">Remote</a></li>
    <li><a href="/module-cloning.html">Module cloning</a></li>
    <li><a href="/services.html">All services</a></li>
    <li><a href="${site.requestUrl}" data-track="cta-list">Request Service / Ask for Estimate</a></li>
    <li><a href="/">Home</a></li>
  </ul>
</div></section>`;
  return layout({ path: '/404.html', title: 'Page not found | Kaizen Automotive', description: 'The requested page could not be found.', body, noindex: true });
}

export { url };

/* ───────────── Our work ───────────── */
export function workPage() {
  const path = '/work.html';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Our work', path }];
  const groups = workGroups.map((g) => ({ ...g, list: g.photos.filter((x) => manifest[x]) })).filter((g) => g.list.length);
  const body = html`
<h1 class="sr-only">Kaizen Automotive job photos</h1>
<nav class="jump" aria-label="Sections"><div class="wrap"><ul class="jump__list">${groups.map((g) => html`<li><a href="#w-${g.id}">${g.title}</a></li>`)}</ul></div></nav>
${groups.map((g) => html`<section class="section section--flush work-sec" id="w-${g.id}" aria-labelledby="w-${g.id}-h"><div class="wrap">
  <h2 class="h2" id="w-${g.id}-h">${g.title}</h2>
  <ul class="gallery gallery--work${g.id === 'proof' ? ' gallery--receipts' : ''}" data-lightbox="${g.title}">${g.list.map((x) => html`<li data-reveal><figure><button type="button" class="gallery__open" data-full="/assets/photos/${x}-${manifest[x].large ? '1600' : '800'}.webp" data-alt="${photoAlt[x] || ''}" aria-label="Open photo: ${photoAlt[x] || g.title}">${manifest[x].sq ? raw(`<picture class="gallery__img"><source type="image/webp" srcset="/assets/photos/${x}-sq.webp"><img src="/assets/photos/${x}-sq.jpg" width="600" height="600" alt="${(photoAlt[x] || '').replace(/"/g, '&quot;')}" loading="lazy" decoding="async"></picture>`) : photo(x, { cls: 'gallery__img', sizes: '(max-width: 760px) 50vw, 25vw' })}</button></figure></li>`)}</ul>
</div></section>`)}`;
  const title = 'Our Work: Programming, Cloning & Diagnostic Jobs | Kaizen';
  const description = 'Photos from real Kaizen jobs: module cloning and bench programming, electrical and network diagnosis, ADAS faults and on-site programming.';
  const imgs = groups.flatMap((g) => g.list).map((x) => ({ '@type': 'ImageObject', contentUrl: `${site.url}/assets/photos/${x}-800.jpg`, caption: photoAlt[x] || '' }));
  return layout({ path, title, description, body, current: 'work', schema: [webPage({ path, title, description, type: 'CollectionPage' }), breadcrumbs(crumbs), { '@type': 'ImageGallery', name: 'Kaizen Automotive job photos', image: imgs }] });
}
