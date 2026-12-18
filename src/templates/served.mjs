import { html } from '../lib/html.mjs';
import { served } from '../data/served.mjs';

const fmt = (n) => n.toLocaleString('en-US');

export function servedMap({ id = 'served' } = {}) {
  return html`<section class="served" id="${id}" aria-labelledby="${id}-title"><div class="wrap">
  <div class="served__panel">
    <h2 class="sr-only" id="${id}-title">Remote jobs and client shops served</h2>
    <ul class="served__stats">
      <li><strong>${fmt(served.clients)}</strong><span>Client shops served</span></li>
      <li><strong>${fmt(served.total)}</strong><span>Remote jobs completed</span></li>
    </ul>
    <img class="served__map" src="/assets/img/served-map.svg" width="1000" height="600" loading="lazy" decoding="async" alt="Dotted map of the United States with red dots for the cities where Kaizen has completed remote jobs, and animated lines from Washington to them">
  </div>
</div></section>`;
}
