import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero (Roy 2026-12-20): real photos in the background, like the home map.
 * Two Kaizen jobs, cut out from their bays (Roy 2026-12-20): Tesla Model Y with a Windows laptop
 * on an Ethernet cable, GMC Sierra with an Autel tablet and VCI. They swap with the tabs. Plates blurred at the source.
 * Kaizen <-> internet <-> device <-> VCI <-> diagnostic port, data both ways at the home-map pace.
 * Voltage maintainer on the car: red clamp +, black clamp -.
 * Laptop screen = Tesla Toolbox "Routine Completed / Passed" from a Kaizen job (VIN blurred).
 * Coordinates are in a 1260 x 1160 space; the stage is the right 65% of the hero.
 */

const W = 1260;
const H = 1160;

const carW = { tesla: 1082, gmc: 841, bmw: 1010 };
const CAR_H = 520;
const CAR_BOTTOM = 905;
const CAR_CX = 580;

const link = (d) => `<path d="${d}" class="conn__line"/><path d="${d}" class="conn__flow"/><path d="${d}" class="conn__flow conn__flow--back"/>`;
const label = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="conn__lbl">${t}</text>`;

const KAIZEN = [190, 150];
const GLOBE = [700, 140];

const ZOOM = [1110, 300];
const VCI = [1000, 930];

const carImg = (id) => {
  const cw = Math.round(carW[id] * CAR_H / 880);
  return `<image href="/assets/hero/car-${id}.webp" x="${CAR_CX - cw / 2}" y="${CAR_BOTTOM - CAR_H}" width="${cw}" height="${CAR_H}" class="conn__car" mask="url(#cCarMask)"/>`;
};
// Driver footwell (driver side = right side of a head-on photo), low behind the front wheel.
const footwell = (id) => {
  const cw = Math.round(carW[id] * CAR_H / 880);
  return [Math.round(CAR_CX + cw / 2 - 40), CAR_BOTTOM - 110];
};

// Diagnostic port close-up: 16-pin DLC with the VCI plugged in.
const pins = Array.from({ length: 16 }, (_, k) => {
  const row = k < 8 ? 0 : 1;
  const col = k % 8;
  return `<rect x="${-56 + col * 14 + (row ? 4 : 0)}" y="${-30 + row * 20}" width="6" height="10" rx="1.5"/>`;
}).join('');
// Zoom callout: 16-pin diagnostic port under the dash, with the scene's own plug in it.
// enet = black DoIP/ENET plug with a small display and a yellow cable (Tesla); vci = grey OBD lead (Autel, ICOM).
const zoom = (kind) => `
<g class="conn__zoom" transform="translate(${ZOOM[0]} ${ZOOM[1]})">
  <circle r="104" class="conn__zoom-bg"/>
  <g clip-path="url(#cZoomClip)">
    <path d="M -104 -104 H 104 V -40 C 40 -30 -40 -30 -104 -40 Z" class="conn__dash"/>
    <circle cx="-70" cy="-96" r="56" class="conn__wheel"/>
  </g>
  <g transform="translate(0 -6)">
    <path d="M -74 -44 H 74 L 64 22 H -64 Z" class="conn__dlc"/>
    <g class="conn__dlc-pins">${pins}</g>
    ${kind === 'enet'
      ? `<path d="M -60 18 H 60 L 52 70 H -52 Z" class="conn__plug conn__plug--enet"/>
    <rect x="-26" y="30" width="52" height="22" rx="3" class="conn__plug-lcd"/><text x="0" y="47" text-anchor="middle" class="conn__plug-lcd-t">8.8.8</text>
    <rect x="-16" y="70" width="32" height="22" rx="5" class="conn__plug conn__plug--enet"/>
    <path d="M 0 92 C 0 122 30 142 64 152" class="conn__plug-cable conn__plug-cable--enet"/>`
      : `<path d="M -58 18 H 58 L 50 64 H -50 Z" class="conn__plug"/>
    <rect x="-22" y="64" width="44" height="26" rx="6" class="conn__plug"/>
    <path d="M 0 90 C 0 120 30 140 60 150" class="conn__plug-cable"/>
    <circle cx="36" cy="40" r="4" class="conn__led"/>`}
  </g>
  <circle r="104" class="conn__zoom-ring"/>
</g>`;

// Autel MaxiFlash VCI (after Roy's reference photo): dark navy body, black end caps, red AUTEL.
const autelVci = `
<g transform="translate(${VCI[0]} ${VCI[1]})" class="conn__vci">
  <rect x="-48" y="-78" width="96" height="156" rx="10" class="conn__avci-body"/>
  <path d="M -48 -50 V -68 Q -48 -78 -38 -78 H 38 Q 48 -78 48 -68 V -50 Z M -48 50 V 68 Q -48 78 -38 78 H 38 Q 48 78 48 68 V 50 Z" class="conn__avci-cap"/>
  <text x="0" y="-26" text-anchor="middle" class="conn__avci-brand">AUTEL</text>
  <text x="0" y="-8" text-anchor="middle" class="conn__avci-t">MaxiFlash VCI</text>
  <circle cx="-18" cy="34" r="4" class="conn__vci-led conn__blink"/><circle cx="0" cy="34" r="4" class="conn__vci-led conn__blink conn__blink--2"/><circle cx="18" cy="34" r="4" class="conn__vci-led conn__vci-led--pwr"/>
</g>`;

// BMW ICOM Next (after Roy's reference photo): brushed aluminium body, black end caps, light strip.
const icom = `
<g transform="translate(${VCI[0]} ${VCI[1]})" class="conn__vci">
  <rect x="-96" y="-42" width="192" height="84" rx="10" class="conn__icom-body"/>
  <path d="M -96 -32 Q -96 -42 -86 -42 H -62 V 42 H -86 Q -96 42 -96 32 Z M 96 -32 Q 96 -42 86 -42 H 62 V 42 H 86 Q 96 42 96 32 Z" class="conn__icom-cap"/>
  <path d="M -62 -10 H 62" class="conn__icom-strip"/>
  <text x="0" y="22" text-anchor="middle" class="conn__icom-t">ICOM NEXT</text>
  <circle cx="-74" cy="-22" r="4" class="conn__vci-led conn__blink"/><circle cx="74" cy="-22" r="4" class="conn__vci-led conn__vci-led--pwr"/>
</g>`;

// Autel MaxiSYS tablet (after Roy's reference photo): black rugged rubber corners, red AUTEL on the bottom bezel.
const tablet = `
<g class="conn__tablet" transform="translate(880 470)">
  <rect x="0" y="0" width="360" height="270" rx="30" class="conn__tab-shell"/>
  <path d="M 0 70 V 30 Q 0 0 30 0 H 70 V 16 H 34 Q 16 16 16 34 V 70 Z M 360 70 V 30 Q 360 0 330 0 H 290 V 16 H 326 Q 344 16 344 34 V 70 Z M 0 200 V 240 Q 0 270 30 270 H 70 V 254 H 34 Q 16 254 16 236 V 200 Z M 360 200 V 240 Q 360 270 330 270 H 290 V 254 H 326 Q 344 254 344 236 V 200 Z" class="conn__tab-bumper"/>
  <rect x="104" y="-6" width="18" height="8" rx="2" class="conn__usb"/><rect x="128" y="-6" width="18" height="8" rx="2" class="conn__usb"/>
  <image href="/assets/img/designate-4.webp" x="30" y="24" width="300" height="206" preserveAspectRatio="xMidYMid slice"/>
  <text x="180" y="252" text-anchor="middle" class="conn__tab-brand">AUTEL</text>
</g>`;

// Roy 2026-12-20: Tesla = Windows laptop + Ethernet cable; BMW = Windows laptop + OEM VCI (ISTA screen); GMC = Autel tablet + VCI.
const setups = [
  {
    id: 'pc', tab: 'Laptop + Ethernet', car: 'tesla',
    device: `<image href="/assets/hero/laptop-toolbox.webp" x="880" y="440" width="380" height="312" class="conn__photo"/>`,
    devPort: [1000, 745], devNet: [900, 470],
    name: 'Windows laptop', cable: 'Ethernet cable', plug: 'enet', nameAt: [1055, 790],
  },
  {
    id: 'oem', tab: 'Laptop + OEM VCI', car: 'bmw',
    device: `<image href="/assets/hero/laptop-ista.webp" x="880" y="440" width="380" height="312" class="conn__photo"/>`,
    devPort: [1000, 745], devNet: [900, 470],
    name: 'Windows laptop', vci: icom, vciName: 'BMW ICOM Next', plug: 'vci', nameAt: [1055, 790],
  },
  {
    id: 'tab', tab: 'Autel tablet', car: 'gmc',
    device: tablet,
    devPort: [1000, 742], devNet: [990, 466],
    name: 'Autel tablet', vci: autelVci, vciName: 'Autel VCI', plug: 'vci', nameAt: [1060, 790],
  },
];

const setup = (s) => {
  const port = footwell(s.car);
  const top = s.vci === autelVci ? 78 : 42, side = s.vci === autelVci ? 48 : 96;
  const toCar = s.vci
    ? `${link(`M ${s.devPort[0]} ${s.devPort[1]} C ${s.devPort[0]} 800 ${VCI[0]} 820 ${VCI[0]} ${VCI[1] - top}`)}
  ${link(`M ${VCI[0] - side} ${VCI[1]} C ${port[0] + 40} ${VCI[1]} ${port[0] + 20} ${port[1] + 60} ${port[0]} ${port[1]}`)}`
    : `<path d="M ${s.devPort[0]} ${s.devPort[1]} C ${s.devPort[0]} 900 ${port[0] + 50} 900 ${port[0]} ${port[1]}" class="conn__eth"/>
  ${link(`M ${s.devPort[0]} ${s.devPort[1]} C ${s.devPort[0]} 900 ${port[0] + 50} 900 ${port[0]} ${port[1]}`)}
  ${label(s.devPort[0] + 30, 900, s.cable)}`;
  return `
<g class="conn__setup" data-setup="${s.id}">
  ${link(`M ${GLOBE[0] + 66} ${GLOBE[1] + 10} C 820 200 ${s.devNet[0] - 40} 330 ${s.devNet[0]} ${s.devNet[1]}`)}
  ${toCar}
  <path d="M ${port[0] + 10} ${port[1] - 14} L ${ZOOM[0] - 60} ${ZOOM[1] + 86}" class="conn__leader"/>
  <circle cx="${port[0]}" cy="${port[1]}" r="9" class="conn__pin"/>
  <circle cx="${port[0]}" cy="${port[1]}" r="20" class="conn__ring conn__ring--pulse"/>
  ${s.device}
  ${s.vci || ''}
  ${zoom(s.plug)}
  ${label(s.nameAt[0], s.nameAt[1] + 20, s.name)}
</g>`;
};

const svg = `<svg class="conn__svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMax slice" role="img" aria-labelledby="conn-t">
  <title id="conn-t">How a remote job connects: Kaizen, the internet, your Windows laptop or Autel tablet, the VCI in the vehicle's diagnostic port, and a voltage maintainer on the battery.</title>
  <defs>
    <radialGradient id="cSphere" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#3a1416"/><stop offset="1" stop-color="#0d161b"/></radialGradient>
    <radialGradient id="cGround" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="cGlow" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#2a3d47" stop-opacity=".9"/><stop offset="1" stop-color="#0d161b" stop-opacity="0"/></radialGradient>
    <linearGradient id="cCarFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".14" stop-color="#fff"/></linearGradient>
    <mask id="cCarMask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect x="0" y="${CAR_BOTTOM - CAR_H}" width="${W}" height="${CAR_H + 60}" fill="url(#cCarFade)"/></mask>
    <linearGradient id="cAlu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edef"/><stop offset=".5" stop-color="#b9c1c5"/><stop offset="1" stop-color="#8f999e"/></linearGradient>
    <clipPath id="cZoomClip"><circle r="104"/></clipPath>
  </defs>
  <ellipse cx="${CAR_CX}" cy="560" rx="620" ry="460" fill="url(#cGlow)"/>
  <ellipse cx="${CAR_CX}" cy="${CAR_BOTTOM - 6}" rx="420" ry="46" fill="url(#cGround)"/>

  ${setups.map((s) => `<g class="conn__setup" data-setup="${s.id}">${carImg(s.car)}</g>`).join('')}

  <!-- voltage maintainer: red +, black - -->
  <path d="M 360 846 C 380 740 470 680 530 606" class="conn__lead conn__lead--red"/>
  <path d="M 360 846 C 380 740 470 680 530 606" class="conn__amp"/>
  <path d="M 388 846 C 420 750 560 700 650 612" class="conn__lead"/>
  <g transform="translate(530 606)" class="conn__clamp conn__clamp--pos"><path d="M -14 -6 L 0 -22 L 14 -6 L 8 10 H -8 Z"/><circle cy="-40" r="15"/><text y="-34" text-anchor="middle">+</text></g>
  <g transform="translate(650 612)" class="conn__clamp conn__clamp--neg"><path d="M -14 -6 L 0 -22 L 14 -6 L 8 10 H -8 Z"/><circle cy="-40" r="15"/><text y="-34" text-anchor="middle">&#8722;</text></g>
  <image href="/assets/hero/maintainer.webp" x="300" y="826" width="150" height="178" class="conn__photo"/>
  <circle cx="375" cy="900" r="8" class="conn__charge"/>
  ${label(375, 1036, 'Voltage maintainer')}

  <!-- Kaizen <-> internet -->
  ${link(`M ${KAIZEN[0] + 62} ${KAIZEN[1]} C 360 90 520 90 ${GLOBE[0] - 66} ${GLOBE[1]}`)}
  ${setups.map(setup).join('')}
  ${label(ZOOM[0], ZOOM[1] - 122, 'Diagnostic port')}

  <circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="66" class="conn__ring conn__ring--glow"/>
  <circle cx="${GLOBE[0]}" cy="${GLOBE[1]}" r="52" class="conn__sphere"/>
  <ellipse cx="${GLOBE[0]}" cy="${GLOBE[1]}" rx="22" ry="52" class="conn__mer"/>
  <path d="M ${GLOBE[0] - 52} ${GLOBE[1]} H ${GLOBE[0] + 52} M ${GLOBE[0] - 45} ${GLOBE[1] - 26} H ${GLOBE[0] + 45} M ${GLOBE[0] - 45} ${GLOBE[1] + 26} H ${GLOBE[0] + 45}" class="conn__mer"/>
  ${label(GLOBE[0], GLOBE[1] + 100, 'Internet')}

  <circle cx="${KAIZEN[0]}" cy="${KAIZEN[1]}" r="62" class="conn__ring conn__ring--glow"/>
  <circle cx="${KAIZEN[0]}" cy="${KAIZEN[1]}" r="50" class="conn__badge"/>
  <image href="/assets/img/kaizen-mark-192.webp" x="${KAIZEN[0] - 34}" y="${KAIZEN[1] - 34}" width="68" height="68"/>
  ${label(KAIZEN[0], KAIZEN[1] + 96, 'Kaizen')}
</svg>`;

export const connSvg = () => raw(`<div class="conn__stage" data-conn-stage data-active="pc">${svg}</div>`);

export const connTabs = () => html`<div class="conn__tabs" role="tablist" aria-label="Connection setups" data-conn>${setups.map((s, i) => html`<button type="button" role="tab" class="conn__tab" data-conn-tab="${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${s.tab}</button>`)}</div>`;
