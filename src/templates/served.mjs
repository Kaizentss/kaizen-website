import { html } from '../lib/html.mjs';
import { served } from '../data/served.mjs';

const fmt = (n) => n.toLocaleString('en-US');
const realStates = served.states.filter((s) => s.code !== 'PR');

export function servedMap({ full = false, id = 'served' } = {}) {
  const byState = {};
  for (const c of served.cities) (byState[c.st] ||= []).push(c);
  return html`<section class="served" id="${id}" aria-labelledby="${id}-title"><div class="wrap">
  <div class="served__panel">
    <div class="served__head">
      <p class="eyebrow">Where we've worked</p>
      <h2 class="h2" id="${id}-title">Remote jobs completed, by client location.</h2>
    </div>
    <ul class="served__stats">
      <li><strong>${fmt(served.clients)}</strong><span>Client shops served</span></li>
      <li><strong>${fmt(served.total)}</strong><span>Remote jobs completed</span></li>
      <li><strong>${realStates.length}</strong><span>States</span></li>
      <li><strong>${fmt(served.cities.length)}</strong><span>US cities</span></li>
    </ul>
    <img class="served__map" src="/assets/img/served-map.svg" width="1000" height="600" loading="lazy" decoding="async" alt="Dotted map of the United States with a red pin for every city where Kaizen completed remote jobs, and arcs from Washington to the busiest cities">
    <h3 class="served__h">${full ? 'By state' : 'Top states'}</h3>
    <ol class="served__states">${(full ? served.states : served.states.slice(0, 12)).map((s) => full && byState[s.code]
      ? html`<li><details><summary><span>${s.name}</span><b>${fmt(s.n)}</b></summary><ul>${byState[s.code].map((c) => html`<li><span>${c.city}</span><b>${fmt(c.n)}</b></li>`)}</ul></details></li>`
      : html`<li><span>${s.name}</span><b>${fmt(s.n)}</b></li>`)}${!full ? '' : html`<li><details><summary><span>Canada</span><b>${fmt(served.canada)}</b></summary><ul>${served.canadaCities.map((c) => html`<li><span>${c.city}</span><b>${fmt(c.n)}</b></li>`)}</ul></details></li>`}</ol>
    ${full ? '' : html`<h3 class="served__h">Top cities</h3>
    <ol class="served__states served__states--cities">${served.cities.slice(0, 12).map((c) => html`<li><span>${c.city}, ${c.st}</span><b>${fmt(c.n)}</b></li>`)}</ol>
    <p class="more-link"><a class="link-arrow" href="/about.html#served">Every state and city</a></p>`}
    <p class="served__note">Completed remote jobs, June 2022 to December 2026, counted by the client shop's city.</p>
  </div>
</div></section>`;
}
