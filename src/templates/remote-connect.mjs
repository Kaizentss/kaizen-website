import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero (Roy 2026-12-20): a real photo in the background, like the home map.
 * Tesla Model Y head-on with the frunk up (Kaizen job photo, KAIZEN plate added), a voltage
 * maintainer on the car, and the remote equipment beside it. Real photos of the Autel tablet and
 * the Windows laptop swap with the tabs. Data runs both ways on every link at the home-map pace.
 * The VCI sits in the OBD port under the dash, driver footwell (driver side = right side of the photo).
 * Coordinates are in the photo's own space: 1260 x 1160.
 */

const W = 1260;
const H = 1160;

const link = (d, cls = '') => `<path d="${d}" class="conn__line${cls}"/><path d="${d}" class="conn__flow"/><path d="${d}" class="conn__flow conn__flow--back"/>`;
const label = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="conn__lbl">${t}</text>`;

const OBD = [1004, 452];
const ADAPTER = [1188, 470];
const GLOBE = [1122, 176];
const KAIZEN = [150, 150];

const setups = [
  {
    id: 'tab',
    tab: 'Autel tablet',
    img: '/assets/hero/tablet.webp', x: 880, y: 640, w: 340, h: 340,
    port: [1022, 670],
    name: 'Autel tablet + VCI',
  },
  {
    id: 'pc',
    tab: 'Windows laptop',
    img: '/assets/hero/laptop.webp', x: 860, y: 680, w: 380, h: 312,
    port: [1210, 800],
    name: 'Windows laptop + J2534, ENET or OEM VCI',
  },
];

const setup = (s) => `
<g class="conn__setup" data-setup="${s.id}">
  ${link(`M ${OBD[0]} ${OBD[1]} C ${OBD[0] + 10} 560 ${s.port[0] - 20} 600 ${s.port[0]} ${s.port[1]}`)}
  ${link(`M ${s.port[0] + 24} ${s.port[1] - 4} C ${s.port[0] + 80} ${s.port[1] - 40} ${ADAPTER[0] + 10} 560 ${ADAPTER[0] + 10} ${ADAPTER[1] + 12}`)}
  <image href="${s.img}" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" class="conn__photo"/>
  ${label(1240, s.y + s.h + 34, s.name, 'end')}
</g>`;

const svg = `<svg class="conn__svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMax slice" role="img" aria-labelledby="conn-t">
  <title id="conn-t">How a remote job connects: VCI in the OBD port under the dash, Autel tablet or Windows laptop, USB-to-Ethernet adapter, internet, Kaizen. A voltage maintainer holds the battery during programming.</title>
  <defs>
    <radialGradient id="cSphere" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#2c4a5a"/><stop offset="1" stop-color="#0d161b"/></radialGradient>
    <radialGradient id="cPhotoFade" cx=".55" cy=".5" r=".62"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="cPhotoMask"><rect width="${W}" height="${H}" fill="url(#cPhotoFade)"/></mask>
  </defs>
  <image href="/assets/hero/tesla-front.webp" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" mask="url(#cPhotoMask)"/>

  <!-- voltage maintainer on the car: leads into the frunk -->
  <path d="M 498 842 C 470 700 430 560 452 432" class="conn__lead conn__lead--red"/>
  <path d="M 522 842 C 520 700 500 560 486 440" class="conn__lead"/>
  <image href="/assets/hero/maintainer.webp" x="420" y="826" width="170" height="201" class="conn__photo"/>
  ${label(505, 1062, 'Voltage maintainer')}

  <!-- adapter, internet, Kaizen -->
  ${link(`M ${ADAPTER[0]} ${ADAPTER[1]} C ${ADAPTER[0] + 20} 380 ${GLOBE[0] + 40} 280 ${GLOBE[0]} ${GLOBE[1] + 60}`)}
  ${link(`M ${GLOBE[0] - 64} ${GLOBE[1]} C 900 90 420 80 ${KAIZEN[0] + 60} ${KAIZEN[1]}`)}
  ${setups.map(setup).join('')}

  <rect x="${ADAPTER[0] - 30}" y="${ADAPTER[1] - 10}" width="60" height="22" rx="5" class="conn__node"/>
  ${label(ADAPTER[0] + 30, ADAPTER[1] + 44, 'USB-to-Ethernet', 'end')}

  <circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="66" class="conn__ring"/>
  <circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="52" class="conn__sphere"/>
  <ellipse cx="${GLOBE[0]}" cy="${GLOBE[1]}" rx="22" ry="52" class="conn__mer"/>
  <path d="M ${GLOBE[0] - 52} ${GLOBE[1]} H ${GLOBE[0] + 52} M ${GLOBE[0] - 45} ${GLOBE[1] - 26} H ${GLOBE[0] + 45} M ${GLOBE[0] - 45} ${GLOBE[1] + 26} H ${GLOBE[0] + 45}" class="conn__mer"/>
  ${label(GLOBE[0], GLOBE[1] + 100, 'Internet')}

  <circle cx="${KAIZEN[0]}" cy="${KAIZEN[1]}" r="62" class="conn__ring"/>
  <circle cx="${KAIZEN[0]}" cy="${KAIZEN[1]}" r="50" class="conn__badge"/>
  <image href="/assets/img/kaizen-mark-192.webp" x="${KAIZEN[0] - 34}" y="${KAIZEN[1] - 34}" width="68" height="68"/>
  ${label(KAIZEN[0], KAIZEN[1] + 96, 'Kaizen')}

  <circle cx="${OBD[0]}" cy="${OBD[1]}" r="9" class="conn__pin"/>
  <circle cx="${OBD[0]}" cy="${OBD[1]}" r="20" class="conn__ring conn__ring--pulse"/>
  ${label(OBD[0] - 26, OBD[1] + 8, 'OBD port · driver footwell', 'end')}
</svg>`;

export const connSvg = () => raw(`<div class="conn__stage" data-conn-stage data-active="tab">${svg}</div>`);

export const connTabs = () => html`<div class="conn__tabs" role="tablist" aria-label="Connection setups" data-conn>${setups.map((s, i) => html`<button type="button" role="tab" class="conn__tab" data-conn-tab="${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${s.tab}</button>`)}</div>`;
