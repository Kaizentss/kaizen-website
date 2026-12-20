import { html, raw } from '../lib/html.mjs';

/*
 * Remote page hero: animated connection diagram (Roy 2026-12-20).
 * Three setups share one SVG; site.js cycles them and the tabs switch them.
 *  - MS906 Pro series: one USB port, so the VCI cable goes into the USB-to-Ethernet adapter, which plugs into the tablet.
 *  - MS909 / MS919 / Ultra: VCI USB straight into the tablet, adapter in the second port.
 *  - Windows laptop + J2534 device.
 */

const P = {
  eth: 'M 700 179 L 742 179',
  s906: {
    vci: 'M 300 401 C 380 401 340 181 636 181',
    usb: 'M 660 190 L 660 214 C 660 236 604 230 604 250',
    toDev: 'M 300 401 C 380 401 340 181 636 181 L 660 190 L 660 214 C 660 236 604 230 604 250',
    devNet: 'M 604 250 C 604 230 660 236 660 214 L 660 190 L 700 179 L 742 179',
  },
  s909: {
    vci: 'M 300 401 C 352 401 356 330 410 330',
    usb: 'M 604 250 C 604 222 652 226 660 190',
    toDev: 'M 300 401 C 352 401 356 330 410 330',
    devNet: 'M 604 250 C 604 222 652 226 660 190 L 700 179 L 742 179',
  },
  pc: {
    vci: 'M 300 401 C 340 401 352 384 392 384',
    usb: 'M 664 384 C 712 384 690 222 666 190',
    toDev: 'M 300 401 C 340 401 352 384 392 384',
    devNet: 'M 664 384 C 712 384 690 222 666 190 L 700 179 L 742 179',
  },
};

// Moving data packets along a path. dir 1 = along the path, -1 = back.
const dots = (path, { n = 3, dur = 2.6, cls = 'conn__dot', dir = 1, r = 4.5 } = {}) =>
  Array.from({ length: n }, (_, i) => `<circle class="${cls}" r="${r}"><animateMotion dur="${dur}s" begin="${(-i * dur / n).toFixed(2)}s" repeatCount="indefinite" path="${path}"${dir < 0 ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ''}/></circle>`).join('');

const badge = (x, y, n) => `<g class="conn__badge"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${n}</text></g>`;

const tablet = (two) => `
  <g class="conn__dev">
    <rect x="410" y="250" width="230" height="152" rx="20" class="conn__shell"/>
    <rect x="404" y="244" width="30" height="30" rx="10" class="conn__bumper"/><rect x="616" y="244" width="30" height="30" rx="10" class="conn__bumper"/>
    <rect x="404" y="378" width="30" height="30" rx="10" class="conn__bumper"/><rect x="616" y="378" width="30" height="30" rx="10" class="conn__bumper"/>
    <rect x="430" y="268" width="190" height="116" rx="6" class="conn__screen"/>
    <g class="conn__bars"><rect x="446" y="290" width="120" height="8" rx="4"/><rect x="446" y="310" width="150" height="8" rx="4"/><rect x="446" y="330" width="90" height="8" rx="4"/><rect x="446" y="350" width="130" height="8" rx="4"/></g>
    <rect x="596" y="246" width="16" height="6" rx="2" class="conn__port"/>
    ${two ? '<rect x="406" y="322" width="6" height="16" rx="2" class="conn__port"/>' : ''}
  </g>`;

const laptop = `
  <g class="conn__dev">
    <rect x="420" y="236" width="216" height="140" rx="10" class="conn__shell"/>
    <rect x="434" y="250" width="188" height="112" rx="4" class="conn__screen"/>
    <g class="conn__win"><rect x="506" y="282" width="20" height="20"/><rect x="530" y="282" width="20" height="20"/><rect x="506" y="306" width="20" height="20"/><rect x="530" y="306" width="20" height="20"/></g>
    <path d="M 392 376 L 664 376 L 680 396 L 376 396 Z" class="conn__shell"/>
    <rect x="500" y="380" width="56" height="5" rx="2.5" class="conn__port"/>
  </g>`;

const vci = (label) => `
  <g class="conn__vci"><rect x="244" y="388" width="58" height="27" rx="7"/><rect x="250" y="397" width="10" height="9" rx="2" class="conn__led"/><text x="290" y="406" text-anchor="end">${label}</text></g>`;

const setup = (id, p, dev, vciLabel, devLabel, c2) => `
  <g class="conn__setup" data-setup="${id}">
    <path d="${p.vci}" class="conn__cable"/><path d="${p.usb}" class="conn__cable"/>
    <path d="${p.vci}" class="conn__flow"/><path d="${p.usb}" class="conn__flow"/>
    ${dev}${vci(vciLabel)}
    ${dots(p.toDev, { n: 4, dur: 3 })}
    ${dots(p.devNet, { n: 3, dur: 2.2 })}
    ${dots(p.devNet, { n: 3, dur: 2.2, dir: -1, cls: 'conn__dot conn__dot--in' })}
    ${badge(273, 364, 1)}
    ${badge(c2[0], c2[1], 2)}
    ${badge(525, 432, 4)}
  </g>`;

const svg = `<svg class="conn__svg" viewBox="0 0 860 470" role="img" aria-labelledby="conn-t">
  <title id="conn-t">How a remote job connects: vehicle, VCI, USB cable, USB-to-Ethernet adapter, tablet or laptop, internet</title>
  <g class="conn__car">
    <path d="M 18 440 L 18 404 Q 20 386 46 381 L 98 372 L 152 318 Q 162 308 180 308 L 262 308 Q 282 308 294 322 L 334 372 L 354 378 Q 370 383 370 400 L 370 440 Z"/>
    <path d="M 116 372 L 160 326 L 224 326 L 224 372 Z" class="conn__glass"/><path d="M 236 372 L 236 326 L 270 326 Q 281 326 289 336 L 316 372 Z" class="conn__glass"/>
    <circle cx="98" cy="440" r="30" class="conn__wheel"/><circle cx="296" cy="440" r="30" class="conn__wheel"/>
    <circle cx="98" cy="440" r="11" class="conn__hub"/><circle cx="296" cy="440" r="11" class="conn__hub"/>
  </g>
  <g class="conn__net">
    <circle cx="790" cy="86" r="54" class="conn__globe"/>
    <ellipse cx="790" cy="86" rx="22" ry="54" class="conn__globe"/><path d="M 736 86 L 844 86 M 744 60 L 836 60 M 744 112 L 836 112" class="conn__globe"/>
    <rect x="742" y="166" width="96" height="26" rx="6" class="conn__modem"/>
    <circle cx="760" cy="179" r="3.5" class="conn__blink"/><circle cx="772" cy="179" r="3.5" class="conn__blink conn__blink--2"/><circle cx="784" cy="179" r="3.5" class="conn__blink conn__blink--3"/>
    <path d="M 790 140 L 790 166" class="conn__cable"/>
  </g>
  <g class="conn__adapter"><rect x="636" y="170" width="66" height="22" rx="5"/><rect x="694" y="174" width="10" height="14" rx="2" class="conn__port"/></g>
  <path d="${P.eth}" class="conn__cable"/><path d="${P.eth}" class="conn__flow"/>
  ${setup('906', P.s906, tablet(false), 'VCI', 'Tablet', [420, 226])}
  ${setup('909', P.s909, tablet(true), 'VCI', 'Tablet', [350, 346])}
  ${setup('pc', P.pc, laptop, 'J2534', 'Windows laptop', [340, 366])}
  ${badge(669, 146, 3)}
  ${badge(790, 222, 5)}
</svg>`;

export const setups = [
  { id: '906', tab: 'MS906 Pro series', note: 'One USB port: the VCI plugs into the USB-to-Ethernet adapter, and the adapter plugs into the tablet.' },
  { id: '909', tab: 'MS909, MS919, Ultra', note: 'Two USB ports: the VCI plugs straight into the tablet, the adapter into the second port.' },
  { id: 'pc', tab: 'Windows laptop + J2534', note: 'A J2534 device on the vehicle, a Windows laptop and a wired internet connection.' },
];

export function connDiagram() {
  return html`<div class="conn" data-conn>
    <div class="conn__tabs" role="tablist" aria-label="Connection setups">${setups.map((s, i) => html`<button type="button" role="tab" class="conn__tab" data-conn-tab="${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${s.tab}</button>`)}</div>
    <div class="conn__stage" data-active="906">${raw(svg)}</div>
    <ol class="conn__legend"><li><b>1</b>VCI or J2534 device</li><li><b>2</b>USB cable</li><li><b>3</b>USB-to-Ethernet adapter</li><li><b>4</b>Autel tablet or Windows laptop</li><li><b>5</b>Internet provider</li></ol>
    <p class="conn__note" data-conn-note aria-live="polite">${setups[0].note}</p>
    <script type="application/json" data-conn-notes>${raw(JSON.stringify(Object.fromEntries(setups.map((s) => [s.id, s.note]))))}</script>
  </div>`;
}
