import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero: animated connection diagram (Roy 2026-12-20).
 * One SVG, three setups; site.js cycles them and the tabs switch them.
 *  - MS906 Pro series: one USB port on the tablet's top edge. The USB-to-Ethernet adapter plugs into it; the VCI cable plugs into the adapter.
 *  - MS909 / MS919 / Ultra: two USB ports side by side on the top edge. VCI in one, adapter in the other.
 *  - Windows laptop + J2534 device: J2534 into one USB port, adapter into another.
 * The VCI / J2534 sits in the OBD port under the dash, driver footwell (zoom callout top left).
 */

const NET = ' L 940 180 L 940 134';
const GROUND = 'M 334 452 C 334 505 356 532 404 532';
const P = {
  906: {
    vci: `${GROUND} L 462 532 C 498 532 496 194 600 194 C 690 194 735 190 768 190`,
    tail: 'M 784 202 C 784 224 760 216 760 236',
    eth: 'M 852 190 L 890 196',
  },
  909: {
    vci: `${GROUND} L 462 532 C 498 532 496 194 600 194 C 680 194 716 204 716 236`,
    tail: 'M 784 202 C 784 224 740 216 740 236',
    eth: 'M 852 190 L 890 196',
  },
  pc: {
    vci: `${GROUND} L 446 532 C 478 532 482 446 504 446`,
    tail: 'M 830 446 L 858 446',
    eth: 'M 942 446 C 978 446 962 300 952 216',
  },
};
P[906].toDev = `${P[906].vci} L 784 202 C 784 224 760 216 760 236`;
P[906].devNet = `M 760 236 C 760 216 784 224 784 202 L 852 190 L 890 196${NET}`;
P[909].toDev = P[909].vci;
P[909].devNet = `M 740 236 C 740 216 784 224 784 202 L 852 190 L 890 196${NET}`;
P.pc.toDev = P.pc.vci;
P.pc.devNet = `M 830 446 L 942 446 C 978 446 962 300 952 216${NET}`;

const label = ([x, y, a = 'middle'], t) => `<text x="${x}" y="${y}" text-anchor="${a}" class="conn__lbl">${t}</text>`;

const cable = (d) => `<path d="${d}" class="conn__cable"/><path d="${d}" class="conn__cable-hi"/>`;
// Same pace as the home map: 4/56 dash moving 60 units per 6 s.
const flow = (d, back = false) => `<path d="${d}" class="conn__flow${back ? ' conn__flow--back' : ''}"/>`;

/* ---------- Vehicle: modern SUV, facing right, metallic silver ---------- */
const car = `
<g class="conn__car">
  <ellipse cx="262" cy="524" rx="250" ry="12" fill="url(#cGround)"/>
  <path class="conn__body" d="M 46 488 C 36 488 30 480 30 468 L 30 424 C 30 400 36 374 46 352 L 64 318 C 70 306 82 300 98 299 L 290 296 C 307 296 318 300 329 311 L 372 354 C 381 362 393 365 406 366 L 462 373 C 482 376 491 388 493 404 L 495 446 C 495 470 489 488 470 488 L 444 488 A 54 54 0 0 0 336 488 L 174 488 A 54 54 0 0 0 66 488 Z"/>
  <path class="conn__body-hi" d="M 64 318 C 70 306 82 300 98 299 L 290 296 C 307 296 318 300 329 311 L 372 354 C 381 362 393 365 406 366 L 462 373 C 482 376 491 388 493 404"/>
  <path class="conn__glass" d="M 96 312 L 288 309 C 299 309 306 312 313 319 L 350 357 L 100 361 Z"/>
  <path class="conn__glass-hi" d="M 150 312 L 196 312 L 170 358 L 124 358 Z"/>
  <rect x="212" y="309" width="12" height="52" class="conn__pillar"/>
  <path d="M 96 312 L 132 312 L 120 361 L 100 361 Z" class="conn__pillar"/>
  <path d="M 42 404 L 490 398" class="conn__crease"/>
  <path d="M 104 294 L 284 291" class="conn__rail"/>
  <path d="M 66 488 A 54 54 0 0 1 174 488 M 336 488 A 54 54 0 0 1 444 488" class="conn__arch"/>
  <path d="M 174 486 L 336 486" class="conn__rocker"/>
  <path d="M 452 452 L 492 450" class="conn__intake"/>
  <path d="M 224 362 L 226 470 M 352 360 C 358 394 356 440 344 474 M 128 362 C 124 400 130 446 160 474" class="conn__seam"/>
  <rect x="180" y="380" width="22" height="5" rx="2.5" class="conn__handle"/><rect x="304" y="378" width="22" height="5" rx="2.5" class="conn__handle"/>
  <path d="M 350 352 L 374 344 L 382 358 L 360 364 Z" class="conn__mirror"/>
  <path d="M 452 378 L 488 384 C 492 386 492 392 488 393 L 456 390 Z" class="conn__headlight"/><path d="M 456 397 L 490 399" class="conn__drl"/>
  <path d="M 31 362 L 44 358 L 42 392 L 30 394 Z" class="conn__taillight"/>
  <path d="M 470 488 L 496 476 L 495 446" class="conn__trim"/><rect x="440" y="440" width="50" height="8" rx="3" class="conn__grille"/>
  <path d="M 30 440 L 60 440" class="conn__trim"/>
  ${[120, 390].map((cx) => `<g class="conn__wheel"><circle cx="${cx}" cy="476" r="45" class="conn__tire"/><circle cx="${cx}" cy="476" r="31" class="conn__rim"/>
    <g class="conn__spokes">${[0, 72, 144, 216, 288].map((a) => `<path d="M ${cx - 1.5} ${476 - 9} L ${cx - 7} ${476 - 29} L ${cx - 3} ${476 - 29} Z M ${cx + 1.5} ${476 - 9} L ${cx + 7} ${476 - 29} L ${cx + 3} ${476 - 29} Z" transform="rotate(${a} ${cx} 476)"/>`).join('')}</g>
    <circle cx="${cx}" cy="476" r="8" class="conn__hubcap"/></g>`).join('')}
  <!-- footwell cutaway: OBD port under the dash, driver side -->
  <rect x="296" y="404" width="62" height="64" rx="10" class="conn__cut"/>
  <path d="M 300 414 L 354 410" class="conn__cut-dash"/>
  <circle cx="334" cy="444" r="22" class="conn__ring"/>
</g>`;

/* ---------- Zoom callout: under the dash, driver footwell ---------- */
const callout = (dev) => `
<g class="conn__zoom">
  <path d="M 372 226 L 338 422" class="conn__leader"/>
  <circle cx="400" cy="132" r="92" class="conn__zoom-bg"/>
  <g clip-path="url(#cZoom)"><g transform="translate(400 132) scale(.885) translate(-186 -152)">
    <rect x="80" y="46" width="214" height="214" fill="url(#cZoomBg)"/>
    <path d="M 80 46 L 294 46 L 294 128 C 240 142 160 138 80 160 Z" class="conn__dash"/>
    <path d="M 80 160 C 160 138 240 142 294 128" class="conn__dash-edge"/>
    <path d="M 238 60 L 300 30 L 312 52 L 252 86 Z" class="conn__column"/>
    <path d="M 252 132 L 236 214 M 276 128 L 268 206" class="conn__pedal-arm"/>
    <rect x="220" y="208" width="30" height="34" rx="5" class="conn__pedal" transform="rotate(-8 235 225)"/>
    <rect x="260" y="200" width="20" height="44" rx="5" class="conn__pedal" transform="rotate(-4 270 222)"/>
    <path d="M 80 236 C 160 228 240 238 294 232 L 294 260 L 80 260 Z" class="conn__floor"/>
    <path d="M 122 146 L 178 142 L 174 160 L 128 163 Z" class="conn__obd"/>
    <g class="conn__pins">${Array.from({ length: 8 }, (_, i) => `<circle cx="${133 + i * 5.6}" cy="150" r="1.4"/><circle cx="${135 + i * 5.2}" cy="156" r="1.4"/>`).join('')}</g>
    ${dev}
  </g></g>
  <circle cx="400" cy="132" r="92" class="conn__zoom-ring"/>
  <text x="400" y="22" text-anchor="middle" class="conn__lbl">OBD port, driver footwell</text>
</g>`;

const zoomVci = `<g class="conn__zvci"><path d="M 126 160 L 176 157 L 180 214 C 180 222 174 226 166 226 L 138 228 C 130 228 124 224 124 216 Z"/><rect x="128" y="160" width="48" height="10" rx="3" class="conn__zvci-band"/><text x="152" y="200" text-anchor="middle">VCI</text><circle cx="168" cy="214" r="3.5" class="conn__led"/><path d="M 152 228 C 152 250 176 262 210 270" class="conn__zcable"/></g>`;
const zoomJ = `<g class="conn__zvci conn__zvci--j"><path d="M 128 160 L 174 157 L 176 176 L 130 178 Z"/><rect x="112" y="178" width="80" height="44" rx="8"/><text x="152" y="205" text-anchor="middle">J2534</text><circle cx="182" cy="188" r="3.5" class="conn__led"/><path d="M 152 222 C 152 250 176 262 210 270" class="conn__zcable"/></g>`;

/* ---------- Autel-style rugged tablet (USB ports on the top edge) ---------- */
const tile = (x, y, c, glyph, hot = false) => `<g${hot ? ' class="conn__tile-hot"' : ''}><rect x="${x}" y="${y}" width="40" height="40" rx="9" fill="${c}"/>${glyph}</g>`;
const tablet = (ports) => `
<g class="conn__dev conn__dev--tab">
  <ellipse cx="660" cy="446" rx="160" ry="9" fill="url(#cGround)"/>
  <rect x="520" y="240" width="280" height="196" rx="24" class="conn__tab-shell"/>
  <rect x="526" y="246" width="268" height="184" rx="20" class="conn__tab-edge"/>
  ${[[512, 232], [768, 232], [512, 404], [768, 404]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="40" rx="14" class="conn__bumper"/>`).join('')}
  <rect x="552" y="264" width="216" height="150" rx="6" class="conn__screen"/>
  <image href="/assets/img/autel-logo.svg" x="636" y="248" width="48" height="10"/>
  <g class="conn__ui">
    <rect x="552" y="264" width="216" height="14" class="conn__ui-bar"/>
    <circle cx="560" cy="271" r="2.5" fill="#9aa4a8"/><rect x="740" y="269" width="22" height="4" rx="2" fill="#9aa4a8"/>
    ${tile(566, 288, '#d7262e', '<path d="M 576 316 L 578 306 L 598 306 L 600 316 Z M 578 318 h 3 M 595 318 h 3" stroke="#fff" stroke-width="3" fill="none"/>')}
    ${tile(616, 288, '#1f8fe5', '<path d="M 626 318 L 628 308 L 642 308 L 644 318 Z" fill="#fff"/><circle cx="646" cy="300" r="5" fill="#fff"/>', true)}
    ${tile(666, 288, '#f08a1c', '<circle cx="686" cy="302" r="5" fill="#fff"/><path d="M 676 320 C 676 310 696 310 696 320 Z" fill="#fff"/>')}
    ${tile(716, 288, '#1f8fe5', '<text x="736" y="313" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">ADAS</text>')}
    ${tile(566, 344, '#e6b422', '<rect x="575" y="354" width="22" height="18" rx="2" fill="#fff"/>')}
    ${tile(616, 344, '#8f9aa0', '<circle cx="636" cy="364" r="9" fill="none" stroke="#fff" stroke-width="4"/>')}
    ${tile(666, 344, '#2fb350', '<path d="M 686 352 L 686 368 M 679 362 L 686 369 L 693 362" stroke="#fff" stroke-width="4" fill="none"/>')}
    ${tile(716, 344, '#f08a1c', '<text x="736" y="369" text-anchor="middle" fill="#fff" font-size="13" font-weight="900" font-style="italic">VCI</text>')}
    <rect x="566" y="394" width="190" height="12" rx="6" class="conn__pill"/>
    <rect x="566" y="394" width="190" height="12" rx="6" class="conn__pill-fill"/>
    <text x="661" y="403.5" text-anchor="middle" class="conn__pill-t">Remote Expert: connected</text>
  </g>
  ${ports.map((x) => `<rect x="${x - 8}" y="235" width="16" height="7" rx="1.5" class="conn__usb"/>`).join('')}
  
</g>`;

/* ---------- Windows laptop ---------- */
const keys = () => {
  let k = '';
  for (let r = 0; r < 4; r++) {
    const y = 416 + r * 7.5, inset = 12 - r * 3, w = (290 - 2 * inset) / 14;
    for (let c = 0; c < 14; c++) k += `<rect x="${(525 + inset + c * w).toFixed(1)}" y="${y}" width="${(w - 2).toFixed(1)}" height="5.5" rx="1"/>`;
  }
  return k;
};
const laptop = `
<g class="conn__dev conn__dev--pc">
  <ellipse cx="668" cy="456" rx="185" ry="9" fill="url(#cGround)"/>
  <rect x="534" y="244" width="268" height="166" rx="10" class="conn__pc-lid"/>
  <rect x="542" y="252" width="252" height="148" rx="3" fill="url(#cWin)"/>
  <path d="M 600 400 C 610 330 690 300 794 312 L 794 400 Z" fill="url(#cBloom)" opacity=".85"/>
  <path d="M 542 400 C 560 350 640 330 720 360 C 760 375 780 395 790 400 Z" fill="url(#cBloom2)" opacity=".7"/>
  <g class="conn__pc-win">
    <rect x="592" y="272" width="152" height="92" rx="5" fill="#f3f5f7"/>
    <rect x="592" y="272" width="152" height="14" rx="5" fill="#e2e6ea"/><rect x="592" y="280" width="152" height="6" fill="#e2e6ea"/>
    <circle cx="734" cy="279" r="2.2" fill="#c42b1c"/><circle cx="726" cy="279" r="2.2" fill="#9aa4a8"/><circle cx="718" cy="279" r="2.2" fill="#9aa4a8"/>
    <rect x="602" y="296" width="70" height="6" rx="3" fill="#2b3a42"/>
    <rect x="602" y="310" width="120" height="4" rx="2" fill="#b9c1c5"/><rect x="602" y="319" width="96" height="4" rx="2" fill="#b9c1c5"/>
    <rect x="602" y="336" width="132" height="8" rx="4" fill="#dfe4e8"/><rect x="602" y="336" width="132" height="8" rx="4" class="conn__pc-prog"/>
    <text x="602" y="357" class="conn__pc-t">Programming module</text>
  </g>
  <rect x="542" y="390" width="252" height="10" fill="rgba(20,28,34,.82)"/>
  <g transform="translate(646 391.5)"><rect width="3.4" height="3.4" fill="#4cc2ff"/><rect x="4" width="3.4" height="3.4" fill="#4cc2ff"/><rect y="4" width="3.4" height="3.4" fill="#4cc2ff"/><rect x="4" y="4" width="3.4" height="3.4" fill="#4cc2ff"/></g>
  ${[660, 670, 680, 690].map((x) => `<rect x="${x}" y="392" width="6" height="6" rx="1.5" fill="#9aa4a8"/>`).join('')}
  <path d="M 520 410 L 816 410 L 846 452 L 490 452 Z" class="conn__pc-deck"/>
  <g class="conn__pc-keys">${keys()}</g>
  <rect x="632" y="444" width="72" height="5" rx="2" class="conn__pc-pad"/>
  <path d="M 490 452 L 846 452 L 842 458 L 494 458 Z" class="conn__pc-front"/>
  <rect x="500" y="440" width="9" height="6" rx="1.5" class="conn__usb"/><rect x="826" y="440" width="9" height="6" rx="1.5" class="conn__usb"/>
</g>`;

/* ---------- USB-to-Ethernet adapter, router, internet ---------- */
const adapter = (x, y, input) => `
<g class="conn__adapter">
  <rect x="${x}" y="${y}" width="84" height="24" rx="7"/>
  <rect x="${x + 76}" y="${y + 6}" width="12" height="12" rx="2" class="conn__rj"/>
  ${input ? `<rect x="${x - 4}" y="${y + 7}" width="8" height="10" rx="1.5" class="conn__usb"/>` : ''}
  <circle cx="${x + 66}" cy="${y + 12}" r="2.5" class="conn__blink"/>
</g>`;

const router = `
<g class="conn__router">
  <path d="M 906 182 L 898 140 M 974 182 L 982 140" class="conn__antenna"/>
  <rect x="888" y="180" width="104" height="36" rx="8"/>
  ${[904, 916, 928, 940].map((x, i) => `<circle cx="${x}" cy="198" r="3" class="conn__blink${i ? ` conn__blink--${(i % 3) + 1}` : ''}"/>`).join('')}
</g>
<g class="conn__globe">
  <circle cx="940" cy="84" r="50" class="conn__sphere"/>
  <ellipse cx="940" cy="84" rx="20" ry="50" class="conn__mer"><animate attributeName="rx" values="50;2;50" dur="6s" repeatCount="indefinite"/></ellipse>
  <ellipse cx="940" cy="84" rx="2" ry="50" class="conn__mer"><animate attributeName="rx" values="2;50;2" dur="6s" repeatCount="indefinite"/></ellipse>
  <path d="M 890 84 L 990 84 M 896 60 C 920 66 960 66 984 60 M 896 108 C 920 102 960 102 984 108" class="conn__mer"/>
</g>
<path d="M 940 180 L 940 134" class="conn__wifi"/>`;

const setup = (id, dev, zoomDev, adapterAt, adapterInput, b) => {
  const p = P[id];
  return `
<g class="conn__setup" data-setup="${id}">
  ${dev}
  ${cable(p.vci)}${cable(p.tail)}${cable(p.eth)}
  ${adapter(adapterAt[0], adapterAt[1], adapterInput)}
  ${callout(zoomDev)}
  ${flow(p.toDev)}${flow(p.devNet)}${flow(p.devNet, true)}
  ${label(b.vci, id === 'pc' ? 'J2534' : 'VCI')}${label(b.usb, 'USB cable')}${label(b.ad, 'USB-to-Ethernet')}${label(b.dev, id === 'pc' ? 'Windows laptop' : 'Autel tablet')}${label(b.net, 'Internet')}
</g>`;
};

const svg = `<svg class="conn__svg" viewBox="0 0 1000 560" role="img" aria-labelledby="conn-t">
  <title id="conn-t">How a remote job connects: VCI or J2534 device in the OBD port under the dash, USB cable, USB-to-Ethernet adapter, Autel tablet or Windows laptop, internet</title>
  <defs>
    <linearGradient id="cBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3cacd"/><stop offset=".45" stop-color="#8b959a"/><stop offset=".55" stop-color="#6c767b"/><stop offset="1" stop-color="#3a4348"/></linearGradient>
    <linearGradient id="cGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c3d47"/><stop offset="1" stop-color="#0e161b"/></linearGradient>
    <radialGradient id="cRim" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e6eaec"/><stop offset=".6" stop-color="#9aa4a8"/><stop offset="1" stop-color="#4b555a"/></radialGradient>
    <radialGradient id="cGround" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <linearGradient id="cTab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b454b"/><stop offset="1" stop-color="#161b1f"/></linearGradient>
    <linearGradient id="cBump" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef3a42"/><stop offset="1" stop-color="#9c0f17"/></linearGradient>
    <linearGradient id="cScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5358"/><stop offset="1" stop-color="#2c3236"/></linearGradient>
    <linearGradient id="cWin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2a6b"/><stop offset="1" stop-color="#1c64c8"/></linearGradient>
    <radialGradient id="cBloom" cx=".7" cy=".9" r=".8"><stop offset="0" stop-color="#7fd0ff"/><stop offset=".5" stop-color="#2f7fe6"/><stop offset="1" stop-color="#1c64c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="cBloom2" cx=".4" cy="1" r=".8"><stop offset="0" stop-color="#b6e3ff"/><stop offset="1" stop-color="#3a8af0" stop-opacity="0"/></radialGradient>
    <linearGradient id="cDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa4a8"/><stop offset="1" stop-color="#5d686d"/></linearGradient>
    <radialGradient id="cSphere" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#2c4a5a"/><stop offset="1" stop-color="#0d161b"/></radialGradient>
    <radialGradient id="cZoomBg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#26343b"/><stop offset="1" stop-color="#0d161b"/></radialGradient>
    <clipPath id="cZoom"><circle cx="400" cy="132" r="92"/></clipPath>
  </defs>
  ${car}
  ${router}
  ${setup('906', tablet([760]), zoomVci, [768, 178], true, { vci: [372, 404, 'start'], usb: [560, 182], ad: [810, 168], dev: [660, 476], net: [882, 90, 'end'] })}
  ${setup('909', tablet([716, 740]), zoomVci, [768, 178], false, { vci: [372, 404, 'start'], usb: [560, 182], ad: [810, 168], dev: [660, 476], net: [882, 90, 'end'] })}
  ${setup('pc', laptop, zoomJ, [858, 434], false, { vci: [372, 404, 'start'], usb: [440, 552], ad: [900, 476], dev: [668, 486], net: [882, 90, 'end'] })}
</svg>`;

export const setups = [
  { id: '906', tab: 'MS906 Pro' },
  { id: '909', tab: 'MS909 / MS919 / Ultra' },
  { id: 'pc', tab: 'Laptop + J2534' },
];

export const connSvg = () => raw(`<div class="conn__stage" data-conn-stage data-active="906" aria-hidden="false">${svg}</div>`);

export const connTabs = () => html`<div class="conn__tabs" role="tablist" aria-label="Connection setups" data-conn>${setups.map((s, i) => html`<button type="button" role="tab" class="conn__tab" data-conn-tab="${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${s.tab}</button>`)}</div>`;
