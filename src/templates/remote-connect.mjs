import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero (Roy 2026-12-20): real photos in the background, like the home map.
 * Two Kaizen jobs, cut out from their bays (Roy 2026-12-20): Tesla Model Y with a Windows laptop
 * on an ENET OBD cable, GMC Sierra with an Autel tablet and VCI. They swap with the tabs. Plates blurred at the source.
 * Kaizen <-> internet <-> device <-> VCI <-> diagnostic port, data both ways at the home-map pace.
 * Voltage maintainer on the car: red clamp +, black clamp -.
 * Laptop screen = Tesla Toolbox "Routine Completed / Passed" from a Kaizen job (VIN blurred).
 * Coordinates are in a 1260 x 1160 space; the stage is the right 65% of the hero.
 */

const W = 1260;
const H = 1160;

const carW = { tesla: 1143, gmc: 841, bmw: 1010 };
const CAR_H = 520;
const CAR_BOTTOM = 905;
const CAR_CX = 580;

const link = (d) => `<path d="${d}" class="conn__line"/><path d="${d}" class="conn__flow"/><path d="${d}" class="conn__flow conn__flow--back"/>`;
const label = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="conn__lbl">${t}</text>`;

// Roy 2026-12-20: Kaizen + Internet use the empty top-left of the hero; nothing may be cropped.
const X0 = -700;
const KAIZEN = [-520, 108];
const GLOBE = [300, 108];

const VCI = [1000, 930];

const carImg = (id, lazy) => {
  const cw = Math.round(carW[id] * CAR_H / 880);
  return `<image ${lazy ? 'data-' : ''}href="/assets/hero/car-${id}.webp" x="${CAR_CX - cw / 2}" y="${CAR_BOTTOM - CAR_H}" width="${cw}" height="${CAR_H}" class="conn__car" mask="url(#cCarMask)"/>`;
};
// Roy 2026-12-20: the port is under the dash at the driver's footwell, seen from the viewer's side of each photo.
// Tesla/GMC head-on: viewer's right, at the cowl behind the raised hood. BMW (front 3/4 from the driver side): lower A-pillar / front door.
// Points are in each car photo's own pixels (880 px tall); dz = where the small callout sits relative to the port.
const PORT = { tesla: [755, 301], gmc: [610, 345], bmw: [265, 410] };
const DZ = { tesla: [84, -60], gmc: [84, -60], bmw: [-96, -60] };
const footwell = (id) => {
  const k = CAR_H / 880;
  const cw = Math.round(carW[id] * k);
  return [Math.round(CAR_CX - cw / 2 + PORT[id][0] * k), Math.round(CAR_BOTTOM - CAR_H + PORT[id][1] * k)];
};

// Diagnostic port close-up: 16-pin DLC with the VCI plugged in.
const pins = Array.from({ length: 16 }, (_, k) => {
  const row = k < 8 ? 0 : 1;
  const col = k % 8;
  return `<rect x="${-56 + col * 14 + (row ? 4 : 0)}" y="${-30 + row * 20}" width="6" height="10" rx="1.5"/>`;
}).join('');
// Zoom callout: 16-pin diagnostic port under the dash, with the scene's own plug in it.
// enet = black DoIP/ENET plug with a small display and a yellow cable (Tesla); vci = grey OBD lead (Autel, ICOM).
const zoom = (kind, [zx, zy]) => `
<g class="conn__zoom" transform="translate(${zx} ${zy}) scale(.4)">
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




// Roy 2026-12-20: Tesla = Windows laptop + ENET OBD cable; BMW = Windows laptop + OEM VCI (ISTA screen); GMC = Autel tablet + VCI.
const setups = [
  {
    id: 'pc', tab: 'Laptop + ENET OBD cable', car: 'tesla', plug: 'enet',
    device: `<image href="/assets/hero/laptop-toolbox.webp" x="860" y="440" width="410" height="301" class="conn__photo"/>`,
    devNet: [900, 470], nameAt: [1070, 790], name: 'Windows laptop',
    // real ENET cable (Roy's photo): OBD plug end toward the car
    kit: `<image href="/assets/hero/hw-enet.webp" x="905" y="830" width="190" height="192" class="conn__photo"/>`,
    kitIn: [1040, 750, 1088, 845], kitOut: [960, 850], kitName: ['ENET OBD cable', 1000, 1060],
  },
  {
    id: 'oem', tab: 'Laptop + OEM VCI', car: 'bmw', plug: 'vci',
    device: `<image href="/assets/hero/laptop-ista.webp" x="860" y="440" width="410" height="301" class="conn__photo"/>`,
    devNet: [900, 470], nameAt: [1070, 790], name: 'Windows laptop',
    kit: `<image href="/assets/hero/hw-icom.webp" x="905" y="808" width="230" height="254" class="conn__photo"/>`,
    kitIn: [1040, 750, 1062, 820], kitOut: [911, 930], kitName: ['BMW ICOM Next', 1050, 1060],
  },
  {
    id: 'tab', tab: 'Autel tablet', car: 'gmc', plug: 'vci',
    // real Autel MaxiSYS + MaxiFlash VCI (Roy's photo)
    device: `<image href="/assets/hero/hw-autel.webp" x="850" y="430" width="410" height="294" class="conn__photo"/>`,
    devNet: [980, 440], nameAt: [1060, 770], name: 'Autel tablet + VCI',
    kitOut: [1150, 720],
  },
];

// Photos of the setups that start hidden get data-href; site.js sets href after window load (audit 2026-12-21: remote LCP).
const lazyHref = (img, lazy) => (lazy ? img.replace('<image href=', '<image data-href=') : img);

const setup = (s, i) => {
  const lazy = i > 0;
  const port = footwell(s.car);
  const z = [port[0] + DZ[s.car][0], port[1] + DZ[s.car][1]];
  const [ox, oy] = s.kitOut;
  const toKit = s.kitIn ? link(`M ${s.kitIn[0]} ${s.kitIn[1]} C ${s.kitIn[0]} 800 ${s.kitIn[2]} 800 ${s.kitIn[2]} ${s.kitIn[3]}`) : '';
  return `
<g class="conn__setup" data-setup="${s.id}">
  ${link(`M ${GLOBE[0] + 66} ${GLOBE[1] + 10} C 820 200 ${s.devNet[0] - 40} 330 ${s.devNet[0]} ${s.devNet[1]}`)}
  ${toKit}
  ${link(`M ${ox} ${oy} C ${ox - 60} ${oy + 40} ${port[0] + 30} ${port[1] + 80} ${port[0]} ${port[1]}`)}
  <path d="M ${port[0]} ${port[1]} L ${z[0]} ${z[1]}" class="conn__leader"/>
  <circle cx="${port[0]}" cy="${port[1]}" r="9" class="conn__pin"/>
  <circle cx="${port[0]}" cy="${port[1]}" r="20" class="conn__ring conn__ring--pulse"/>
  ${lazyHref(s.device, lazy)}
  ${lazyHref(s.kit || '', lazy)}
  ${zoom(s.plug, z)}
  <text x="${z[0]}" y="${z[1] - 52}" text-anchor="middle" class="conn__lbl conn__lbl--sm">Diagnostic port</text>
  ${label(s.nameAt[0], s.nameAt[1] + 20, s.name)}
  ${s.kitName ? label(s.kitName[1], s.kitName[2], s.kitName[0]) : ''}
</g>`;
};

const svg = `<svg class="conn__svg" viewBox="${X0} 0 ${W - X0} ${H}" preserveAspectRatio="xMaxYMin meet" role="img" aria-labelledby="conn-t">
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

  ${setups.map((s, i) => `<g class="conn__setup" data-setup="${s.id}">${carImg(s.car, i > 0)}</g>`).join('')}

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
  ${link(`M ${KAIZEN[0] + 62} ${KAIZEN[1]} C -300 70 60 60 ${GLOBE[0] - 66} ${GLOBE[1]}`)}
  ${setups.map((s, i) => setup(s, i)).join('')}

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
