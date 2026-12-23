import { served } from './served.mjs';
/**
 * The three service tabs (Roy 2026-12-19): Remote, Mobile, Mail-in.
 * Each renders one page via src/templates/category.mjs. Copy is Roy's own
 * wording, kept short. `photo` names come from src/data/photos.mjs.
 * `link` on an item points to a deeper service page where one exists.
 */
export const categories = [
  {
    id: 'remote',
    slug: 'remote',
    name: 'Remote',
    navSum: 'Pre-scan, post-scan, programming and diagnostics, nationwide.',
    title: 'Remote programming and diagnostics',
    metaTitle: 'Remote OEM Programming, Scans and Diagnostics | Kaizen Automotive',
    metaDescription: 'Remote pre-repair scans, post-repair scans, OEM programming and diagnostics assisted by OEM software, for repair shops anywhere in the US.',
    lede: 'Pre-scan, post-scan, programming and diagnostics. Remote, with OEM software.',
    hero: 'ford-cluster-after-programming',
    // Owner-stated ranking (Roy 2026-12-19).
    badge: { stars: 5, logo: '/assets/img/autel-logo.svg', logoAlt: 'Autel', credit: 'Autel® and the Autel logo are trademarks of Autel Intelligent Technology Corp., Ltd. Remote Expert is an Autel platform.', text: 'Highly ranked in the United States on Autel Remote Expert Platform as an independent company.' },
    // Autel Remote Expert profile, from Roy's screenshot 2026-12-20 (region, order counts, expert block left out).
    profile: {
      name: 'Kaizen RemoteExpert',
      // Roy 2026-12-20: only provider name + rating; emerald logo is the one on the platform.
      sections: [
        { h: 'Service provider', rows: [['Name', 'Kaizen Automotive'], ['Rating', '5.0/5.0', 5], ['Client shops served', served.clients.toLocaleString('en-US')], ['Remote jobs completed', served.total.toLocaleString('en-US')]] },
      ],
      // Designated order code from Roy 2026-12-20 (case-sensitive). Steps rebuilt from Autel's how-to PDF.
      code: 'dGv6bT',
      steps: [
        { img: '/assets/img/designate-1.webp', t: 'Open Remote Expert' },
        { img: '/assets/img/designate-2.webp', t: 'Tap Me' },
        { img: '/assets/img/designate-3.webp', t: 'Tap Designated Expert' },
        { img: '/assets/img/designate-4.webp', t: 'Tap Add, enter the code, tap OK' },
      ],
    },
    // Hero = animated connection diagram (Roy 2026-12-20), replaces the cluster photo.
    heroDiagram: true,
    // Under the connection tabs; opens /remote-pricing.html (Roy 2026-12-23).
    pricingTab: 'Programming Pricing',
    kit: {
      needs: [
        { or: 'Option 1', t: 'Autel tablet with Remote Expert', d: 'With its VCI and a USB cable.' },
        { or: 'Option 2', t: 'Windows laptop', d: 'With a J2534 device, an Ethernet (ENET) cable, or the OEM VCI.' },
        { t: 'Wired internet', d: 'USB-to-Ethernet adapter, plugged into your internet provider.' },
      ],
      // Roy 2026-12-20. MS906 Pro: supported once activated by the supplier or vendor.
      devices: [
        { device: 'Autel MaxiSYS Ultra', iface: 'MaxiFlash VCMI' },
        { device: 'Autel MaxiSYS Ultra EV', iface: 'MaxiFlash VCMI' },
        { device: 'Autel MaxiSYS MS919', iface: 'MaxiFlash VCMI' },
        { device: 'Autel MaxiSYS MS909', iface: 'MaxiFlash VCI' },
        { device: 'Autel MaxiSYS MS909 EV', iface: 'MaxiFlash VCI' },
        { device: 'Autel MaxiSYS MS906 Pro MAX', iface: 'MaxiVCI V200' },
        { device: 'Autel MaxiSYS MS906 Pro2-TS', iface: 'MaxiVCI V200' },
        { device: 'Autel MaxiSYS MS906 Pro', iface: 'MaxiVCI V200', note: 'Remote Expert must be activated by your supplier or vendor.' },
        { device: 'Autel MaxiFlash XLink', iface: 'Integrated XLink VCI' },
      ],
    },
    requestType: 'remote-programming',
    items: [
      { t: 'Pre-scan', d: 'Full-vehicle scan before the repair.', photo: 'proof-topix-modules-responded', gallery: 'pre-scan' },
      { t: 'Post-scan', d: 'Full-vehicle scan after the repair.', photo: 'proof-witech-pcm-no-codes', gallery: 'post-scan' },
      { t: 'Programming', d: 'Module programming, coding and setup with OEM software.', photo: 'proof-techline-sps-complete', gallery: 'programming' },
      { t: 'Diagnostics', d: 'Diagnostics assisted by OEM software.', photo: 'diag-fjds-bcm-codes', gallery: 'diagnostics' },
    ],
    makesLink: true,
    // Service schema (audit 2026-12-21). Nationwide, for repair businesses.
    service: { name: 'Remote OEM programming and diagnostics', scope: 'national', audience: ['Independent repair shops', 'Collision repair centers', 'Dealerships', 'Fleets'] },
    // FAQ (audit 2026-12-21, pending Roy's approval): states WHAT and WHERE only, never HOW.
    faqs: [
      { q: 'Can you program modules remotely anywhere in the US?', a: 'Yes. We run remote sessions for repair shops anywhere in the United States, Monday to Friday, 5 am to 6 pm Pacific.' },
      { q: 'What does my shop need for a remote session?', a: 'An Autel tablet with Remote Expert and its VCI, or a Windows laptop with a J2534 device, an Ethernet (ENET) cable or the OEM VCI. Plus a wired internet connection.' },
      { q: 'Which makes do you support?', a: 'Domestic, Asian and European makes, with factory software for each. See [all of the makes we support](/manufacturers.html).' },
      { q: 'Can you program a 2026 Subaru Outback with Subaru SSM5?', a: 'Yes. Your shop needs a Windows laptop on site and one of these pass-thru devices: CarDAQ 3, CarDAQ 4, AEZ Flasher 3 or Snap-on Pass Thru 4.' },
      { q: 'Can I send the job through Autel Remote Expert?', a: 'Yes. Designate Kaizen as your expert with the designated order code dGv6bT (case-sensitive), then send the order from your tablet.' },
      { q: 'Do you do pre-repair and post-repair scans for collision shops?', a: 'Yes. Full-vehicle pre-scans and post-scans, remote, with OEM software.' },
      { q: 'Can this replace a trip to the dealer for programming?', a: 'For programming, coding and setup, often yes. The work is done at your shop with OEM software, so the vehicle stays in your bay.' },
    ],
  },
  {
    id: 'mobile',
    slug: 'mobile',
    name: 'Mobile',
    navSum: 'On site across Washington, or at our Lynnwood center.',
    showAddress: true,
    title: 'Mobile in Washington',
    metaTitle: 'Mobile ADAS, Programming & Diagnostics, WA | Kaizen Automotive',
    metaDescription: 'Seattle-founded mobile service for dealerships, independent shops, car lots and collision centers: ADAS, programming, diagnostics, A/C, SRS and high-voltage shutoff.',
    lede: 'Seattle-founded. We partner with dealerships, independent shops, refurbishing car lots and collision repair centers.',
    hero: 'gmc-duramax-onsite',
    requestType: 'local-service',
    partners: ['Dealerships', 'Independent repair shops', 'Refurbishing car lots', 'Collision repair centers'],
    items: [
      { t: 'ADAS systems and programming', d: 'Calibration and programming for camera and radar systems.', photo: 'adas-tacoma-calibration-frame', link: 'adas-calibration' },
      { t: 'Mechanical jobs', d: 'On site, or at our Calibration and Diagnostics Center in Lynnwood, WA.', photo: 'chevy-silverado-hd-bay' },
      { t: 'Mobile A/C service', d: 'R-134a and R-1234yf.', photo: 'mobile-ac-service' },
      { t: 'Electrical and communication diagnostics', d: 'Mobile diagnostics, down to the circuit and the network.', photo: 'diag-backprobe-meter', link: 'electrical-diagnostics' },
      { t: 'SRS systems', d: 'Replacement and diagnostics for deployed systems.', photo: 'diag-autel-ford-system-scan' },
      { t: 'High-voltage shutoff', d: 'OEM software and procedures to make the vehicle safe before collision or other repair work.', photo: 'tesla-frunk-open' },
      { t: 'Connector repair and replacement', d: 'Electrical connector repair and replacement, with the diagnostics behind it.', photo: 'harness-connector-repair' },
      { t: 'Warning lights', d: 'A light on the dash? We isolate the problem and resolve it.', photo: 'adas-cruise-warning' },
      { t: 'Automotive locksmithing', d: 'Specializing in security: transponder and smart keys, all keys lost, immobilizer relearn and lockouts.', photo: 'key-smart-fob', link: 'key-programming' },
      { t: 'Mobile module programming', d: 'OEM module programming and coding with factory software, at your shop or lot.', photo: 'ram-1500-onsite', link: 'local-oem-programming' },
    ],
  },
  {
    id: 'mail-in',
    slug: 'mail-in',
    name: 'Mail-in',
    navSum: 'Ship the module. Cloning, VIN and mileage correction, recovery.',
    title: 'Mail-in module services',
    metaTitle: 'Mail-In Module Cloning & VIN Correction | Kaizen Automotive',
    metaDescription: 'Ship your module to Kaizen: cloning, VIN correction, odometer mileage correction, flash recovery, engine-swap security and used module reset.',
    lede: 'Ship the module to us. It comes back ready to install.',
    hero: 'dme-on-bench-mat',
    requestType: 'module-cloning',
    items: [
      { t: 'Module cloning', d: 'Transfer the original module\u2019s data to the replacement.', photo: 'dme-donor-jumpers', link: 'module-cloning' },
      { t: 'VIN correction', d: 'Set the module to the vehicle\u2019s VIN.', photo: 'dme-label-used-replacement' },
      { t: 'Mileage correction', d: 'For replacement or refurbished odometers, set to the vehicle\u2019s actual mileage.', photo: 'gm-cluster-programmed' },
      { t: 'Factory flash recovery', d: 'Tuned or failed flash, back to the factory flash.', photo: 'fem-board-led', link: 'failed-module-recovery' },
      { t: 'Security for engine swaps', d: 'Security delete for engine swaps.', photo: 'gm-ecm-in-truck' },
      { t: 'Used module reset', d: 'Virginize a used module so it programs and syncs like a new one.', photo: 'gm-module-in-hand' },
    ],
    steps: [
      { t: 'Submit a request', d: 'Tell us the vehicle, the modules and the work needed.' },
      { t: 'Receive instructions', d: 'We confirm the job, pricing and shipping details.' },
      { t: 'Ship', d: 'Package and ship the modules as instructed, with tracking.' },
      { t: 'Bench work and return', d: 'We complete and verify the work and ship the modules back.' },
    ],
    verify: ['Roy is sending more mail-in notes (VIN and security). Add them here.', 'Confirm typical bench turnaround and whether return shipping is included or quoted.'],
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
