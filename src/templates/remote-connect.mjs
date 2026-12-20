import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero: animated connection diagram (Roy 2026-12-20).
 * One SVG, three setups; site.js cycles them and the tabs switch them.
 *  - MS906 Pro series: one USB port on the tablet's top edge. The USB-to-Ethernet adapter plugs into it; the VCI cable plugs into the adapter.
 *  - MS909 / MS919 / Ultra: two USB ports side by side on the top edge. VCI in one, adapter in the other.
 *  - Windows laptop + J2534 device: J2534 into one USB port, adapter into another.
 * The VCI / J2534 sits in the OBD port under the dash, driver footwell (zoom callout top left).
 */

/*
 * Layout (viewBox -620 0 1640 600). The car is drawn in its own coordinates and placed with CAR;
 * devices, adapter and router are drawn in device coordinates and placed with DEV. Cables from the
 * car to the device are in final coordinates.
 */
const CAR = 'translate(-231.2 -290) scale(1.6)';
const DEV = 'translate(224 58) scale(.8)';
const NET = ' L 940 180 L 940 134';
const FOOT = 'M 313 481 C 313 530 330 556 380 556';
const P = {
  906: {
    vci: `${FOOT} L 584 556 C 620 556 606 172 690 172 C 770 172 812 210 838 210`,
    tail: 'M 776 202 C 776 222 648 206 648 220',
    eth: 'M 852 190 L 890 196',
    devNet: `M 648 220 C 648 206 776 222 776 202 L 852 190 L 890 196${NET}`,
  },
  909: {
    vci: `${FOOT} L 584 556 C 620 556 606 186 680 186 C 712 186 733 204 733 232`,
    tail: 'M 776 202 C 776 222 658 206 658 220',
    eth: 'M 852 190 L 890 196',
    devNet: `M 658 220 C 658 206 776 222 776 202 L 852 190 L 890 196${NET}`,
  },
  pc: {
    vci: `${FOOT} L 548 556 C 584 556 584 412 603 412`,
    tail: 'M 862 443 L 870 443 C 876 443 872 446 878 446',
    eth: 'M 962 446 C 990 446 970 300 952 216',
    devNet: `M 862 443 L 878 446 L 962 446 C 990 446 970 300 952 216${NET}`,
  },
};

const label = ([x, y, a = 'middle'], t) => `<text x="${x}" y="${y}" text-anchor="${a}" class="conn__lbl">${t}</text>`;

const cable = (d) => `<path d="${d}" class="conn__cable"/><path d="${d}" class="conn__cable-hi"/>`;
// Same pace as the home map: 4/56 dash moving 60 units per 6 s.
const flow = (d, back = false) => `<path d="${d}" class="conn__flow${back ? ' conn__flow--back' : ''}"/>`;

const wheel = (cx, cy = 488) => `
  <g class="conn__wheel">
    <circle cx="${cx}" cy="${cy}" r="35" class="conn__tire"/>
    <circle cx="${cx}" cy="${cy}" r="31.5" class="conn__tire-wall"/>
    <circle cx="${cx}" cy="${cy}" r="25" class="conn__rim"/>
    <circle cx="${cx}" cy="${cy}" r="19" class="conn__disc"/>
    <path d="M ${cx + 10} ${cy - 16} A 19 19 0 0 1 ${cx + 19} ${cy + 1} L ${cx + 13} ${cy + 1} A 13 13 0 0 0 ${cx + 7} ${cy - 10} Z" class="conn__caliper"/>
    <g class="conn__spokes">${Array.from({ length: 7 }, (_, i) => `<path d="M ${cx - 1.6} ${cy - 6} C ${cx - 3} ${cy - 14} ${cx - 6} ${cy - 20} ${cx - 7.5} ${cy - 24} L ${cx - 1.2} ${cy - 24.5} Z M ${cx + 1.6} ${cy - 6} C ${cx + 3} ${cy - 14} ${cx + 4.5} ${cy - 20} ${cx + 5} ${cy - 24.5} L ${cx + 0.6} ${cy - 24.5} Z" transform="rotate(${i * 360 / 7} ${cx} ${cy})"/>`).join('')}</g>
    <circle cx="${cx}" cy="${cy}" r="24.5" class="conn__rim-lip"/>
    <circle cx="${cx}" cy="${cy}" r="6" class="conn__hubcap"/>
  </g>`;

/* ---------- Vehicle: flagship luxury sedan (inspiration only, no badging), facing right, level ---------- */
const BODY = 'M 46 502 C 38 502 34 496 34 488 L 33 462 C 33 452 34 444 37 438 L 42 432 C 46 429 52 428 60 428 L 104 426 C 132 412 168 392 212 388 L 290 386 C 318 386 340 398 362 418 L 380 432 C 386 435 394 436 404 437 L 470 442 C 486 443 495 450 498 460 L 502 482 C 503 494 499 502 490 502 L 440 502 A 38 38 0 0 0 364 502 L 166 502 A 38 38 0 0 0 90 502 Z';
const car = `
<g class="conn__car">
  <ellipse cx="268" cy="524" rx="268" ry="9" fill="url(#cGround)"/>
  <clipPath id="cBodyClip"><path d="${BODY}"/></clipPath>
  <path class="conn__body" d="${BODY}"/>
  <g clip-path="url(#cBodyClip)">
    <rect x="20" y="380" width="500" height="52" fill="url(#cUpper)"/>
    <rect x="20" y="447" width="500" height="3" fill="rgba(255,255,255,.32)"/>
    <rect x="20" y="450" width="500" height="16" fill="rgba(0,0,0,.18)"/>
    <rect x="20" y="466" width="500" height="5" fill="rgba(255,255,255,.07)"/>
    <rect x="20" y="484" width="500" height="20" fill="url(#cLower)"/>
    <rect x="-200" y="380" width="110" height="130" fill="url(#cSheen)" class="conn__sheen"/>
  </g>
  <path d="M 42 432 C 46 429 52 428 60 428 L 104 426 C 132 412 168 392 212 388 L 290 386 C 318 386 340 398 362 418 L 380 432 C 386 435 394 436 404 437 L 470 442 C 486 443 495 450 498 460" class="conn__body-hi"/>
  <!-- glass with chrome surround -->
  <path d="M 116 428 C 146 412 178 398 214 395 L 288 394 C 312 394 330 404 348 420 L 358 430 L 116 432 Z" class="conn__glass"/>
  <path d="M 116 428 C 146 412 178 398 214 395 L 288 394 C 312 394 330 404 348 420 L 358 430 L 116 432 Z" class="conn__chrome"/>
  <path d="M 176 402 L 212 398 L 196 428 L 160 429 Z M 290 397 L 306 398 L 286 429 L 270 429 Z" class="conn__glass-hi"/>
  <rect x="244" y="394" width="8" height="38" class="conn__pillar"/>
  <path d="M 116 428 C 124 423 132 419 140 415 L 144 432 L 116 432 Z" class="conn__pillar"/>
  <path d="M 38 446 C 140 444 340 446 492 452" class="conn__shoulder"/>
  <path d="M 150 482 C 230 480 300 480 372 480" class="conn__rocker-hi"/>
  <path d="M 144 432 C 140 456 144 476 160 492 M 252 432 L 254 498 M 358 432 C 364 456 364 478 358 492" class="conn__seam"/>
  <rect x="210" y="446" width="22" height="4" rx="2" class="conn__handle"/><rect x="324" y="446" width="22" height="4" rx="2" class="conn__handle"/>
  <path d="M 352 420 C 358 412 372 411 380 414 L 382 426 C 374 430 362 431 356 430 Z" class="conn__mirror"/>
  <path d="M 452 446 L 492 452 C 497 454 497 458 493 459 L 458 456 Z" class="conn__headlight"/>
  <path d="M 476 462 L 496 470" class="conn__drl"/><path d="M 470 466 L 492 476" class="conn__drl"/>
  <path d="M 488 470 L 501 476 L 502 494 L 490 497 Z" class="conn__grille"/>
  <path d="M 34 440 L 62 438" class="conn__taillight"/>
  <path d="M 36 482 L 64 482" class="conn__reflector"/>
  <path d="M 90 502 A 38 38 0 0 1 166 502 M 364 502 A 38 38 0 0 1 440 502" class="conn__arch"/>
  <path d="M 166 500 L 364 500" class="conn__rocker"/>
  <text x="252" y="477" text-anchor="middle" class="conn__livery-k">KAIZEN</text>
  ${wheel(128)}${wheel(402)}
  <!-- trunk lid gap: maintainer leads go to the battery in the trunk -->
  <path d="M 42 432 L 100 427" class="conn__trunk-gap"/>
  <circle cx="340" cy="476" r="12" class="conn__ring"/>
</g>`;

// Voltage maintainer on the floor behind the car; leads go into the trunk (battery). Final coordinates.
const maintainer = `
<g class="conn__vm">
  <path d="M -300 492 C -300 430 -210 386 -160 396" class="conn__lead conn__lead--red"/>
  <path d="M -288 492 C -282 440 -170 388 -122 395" class="conn__lead conn__lead--blk"/>
  <rect x="-166" y="390" width="12" height="13" rx="2" class="conn__clamp conn__clamp--red"/><rect x="-128" y="389" width="12" height="13" rx="2" class="conn__clamp"/>
  <rect x="-380" y="490" width="104" height="58" rx="10" class="conn__vm-body"/>
  <rect x="-370" y="499" width="54" height="24" rx="3" class="conn__vm-screen"/>
  <text x="-343" y="516" text-anchor="middle" class="conn__vm-v">13.6V</text>
  <g class="conn__vm-bars">${[0, 1, 2, 3].map((i) => `<rect x="${-308 + i * 6}" y="${516 - i * 4}" width="4" height="${6 + i * 4}" rx="1"/>`).join('')}</g>
  <rect x="-370" y="530" width="84" height="8" rx="4" class="conn__vm-strip"/>
  <text x="-328" y="576" text-anchor="middle" class="conn__lbl">Voltage maintainer</text>
</g>`;

/* ---------- Zoom callout: under the dash, driver footwell ---------- */
const callout = (dev) => `
<path d="M 470 212 L 318 470" class="conn__leader"/>
<g class="conn__zoom" transform="translate(100 -6)">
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
  ${ports.map((x) => `<rect x="${x - 8}" y="237" width="16" height="5" rx="1" class="conn__usb"/><rect x="${x - 4.5}" y="230" width="9" height="8" class="conn__ferrule"/><rect x="${x - 7}" y="218" width="14" height="13" rx="3" class="conn__plug"/>`).join('')}
  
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
  <rect x="499" y="439" width="6" height="8" rx="1" class="conn__usb"/><rect x="831" y="439" width="6" height="8" rx="1" class="conn__usb"/>
  <rect x="490" y="440" width="10" height="6" class="conn__ferrule"/><rect x="474" y="437" width="17" height="12" rx="3" class="conn__plug"/>
  <rect x="836" y="440" width="10" height="6" class="conn__ferrule"/><rect x="845" y="437" width="17" height="12" rx="3" class="conn__plug"/>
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
  <g transform="${DEV}">
    ${dev}
    ${cable(p.tail)}${cable(p.eth)}
    ${flow(p.tail)}${flow(p.tail, true)}${flow(p.devNet)}${flow(p.devNet, true)}
  </g>
  ${cable(p.vci)}${flow(p.vci)}${flow(p.vci, true)}
  <g transform="${DEV}">${adapter(adapterAt[0], adapterAt[1], adapterInput)}</g>
  ${callout(zoomDev)}
  ${label(b.vci, id === 'pc' ? 'J2534' : 'VCI')}${label(b.usb, 'USB cable')}${label(b.ad, 'USB-to-Ethernet')}${label(b.dev, id === 'pc' ? 'Windows laptop' : 'Autel tablet')}${label(b.net, 'Internet')}
</g>`;
};

const svg = `<svg class="conn__svg" viewBox="-620 0 1640 600" preserveAspectRatio="xMaxYMid meet" role="img" aria-labelledby="conn-t">
  <title id="conn-t">How a remote job connects: VCI or J2534 device in the OBD port under the dash, USB cable, USB-to-Ethernet adapter, Autel tablet or Windows laptop, internet</title>
  <defs>
    <linearGradient id="cBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7a80"/><stop offset=".3" stop-color="#3a4348"/><stop offset=".62" stop-color="#232a2e"/><stop offset="1" stop-color="#101417"/></linearGradient>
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
    <linearGradient id="cUpper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e7e9" stop-opacity=".22"/><stop offset="1" stop-color="#e3e7e9" stop-opacity="0"/></linearGradient>
    <linearGradient id="cLower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <linearGradient id="cSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="cDisc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8f9aa0"/><stop offset=".8" stop-color="#5d686d"/><stop offset="1" stop-color="#3a4348"/></radialGradient>
    <pattern id="cDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.1" fill="#8796a0"/></pattern>
    <radialGradient id="cFadeG" cx=".62" cy=".62" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".7" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="cFade"><rect x="-620" y="0" width="1640" height="600" fill="url(#cFadeG)"/></mask>
    <clipPath id="cZoom"><circle cx="400" cy="132" r="92"/></clipPath>
  </defs>
  <rect x="-620" y="0" width="1640" height="600" fill="url(#cDots)" mask="url(#cFade)"/>
  <path d="M -620 546 L 1020 546" class="conn__floor-line"/>
  <g transform="${CAR}">${car}</g>
  ${maintainer}
  ${setup('906', tablet([648]), zoomVci, [768, 178], true, { vci: [318, 588], usb: [660, 160], ad: [872, 190], dev: [752, 440], net: [928, 130, 'end'] })}
  ${setup('909', tablet([636, 658]), zoomVci, [768, 178], false, { vci: [318, 588], usb: [660, 160], ad: [872, 190], dev: [752, 440], net: [928, 130, 'end'] })}
  ${setup('pc', laptop, zoomJ, [878, 434], false, { vci: [318, 588], usb: [470, 588], ad: [960, 446], dev: [758, 450], net: [928, 130, 'end'] })}
  <g transform="${DEV}">${router}</g>
</svg>`;

export const setups = [
  { id: '906', tab: 'MS906 Pro' },
  { id: '909', tab: 'MS909 / MS919 / Ultra' },
  { id: 'pc', tab: 'Laptop + J2534' },
];

export const connSvg = () => raw(`<div class="conn__stage" data-conn-stage data-active="906" aria-hidden="false">${svg}</div>`);

export const connTabs = () => html`<div class="conn__tabs" role="tablist" aria-label="Connection setups" data-conn>${setups.map((s, i) => html`<button type="button" role="tab" class="conn__tab" data-conn-tab="${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${s.tab}</button>`)}</div>`;
