import { served } from './served.mjs';
import { startingPrice } from './pricing.mjs';
import { makes } from './makes.mjs';
import { site, equipmentList, equipmentNote, sessionNeeds } from './site.mjs';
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
    title: 'Remote OEM programming for repair shops nationwide',
    metaTitle: 'Remote OEM Programming for Shops Nationwide | Kaizen Automotive',
    metaDescription: 'Replaced a module or transmission? We program, code and set it up remotely with factory software. Autel, J2534 or TOPDON RLink Lite. Send the VIN to request.',
    lede: 'Replaced a module or transmission? Our technicians program, code and set it up with factory software. The vehicle stays in your bay.',
    cta: 'Request Remote Programming',
    quick: [
      ['Can Kaizen help?', 'A new, used or remanufactured module or transmission that needs programming, coding or a relearn.'],
      ['Can it be done remotely?', 'Yes, for most programming and coding. We confirm your vehicle and module first.'],
      ['Your shop needs', '[One supported setup](#kit-h), wired internet and a programming power supply.'],
      ['Send us', 'The module, whether it is new or used, and the equipment you have.'],
      ['We do', 'Program, code, configure and run the relearns the manufacturer calls for, then check for codes.'],
    ],
    hero: 'ford-cluster-after-programming',
    // Owner-stated ranking (Roy 2026-12-19).
    badge: { stars: 5, logo: '/assets/img/autel-logo.svg', logoAlt: 'Autel', credit: 'Autel® and the Autel logo are trademarks of Autel Intelligent Technology Corp., Ltd. Remote Expert is an Autel platform. TOPDON and RLink are trademarks of their owner.', text: 'Highly ranked in the United States on Autel Remote Expert Platform as an independent company.' },
    // Autel Remote Expert profile, from Roy's screenshot 2026-12-20 (region, order counts, expert block left out).
    profile: {
      name: site.platformName,
      note: 'Kaizen RemoteExpert is Kaizen Automotive. Same company, same team.',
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
    // Checkable facts in one place, for shops and for search and AI answers (Roy 2026-12-24, P5).
    facts: [
      ['Where', 'Repair shops anywhere in the US'],
      ['Makes', `${makes.length}, domestic, Asian and European`],
      ['Prices', `From ${startingPrice}, by make and model year`],
      ['Hours', 'Mon–Fri, 5 am – 6 pm Pacific'],
    ],
    kit: {
      // Which setup fits (Roy 2026-12-24, P4). General use only; every job is still checked against the VIN.
      fit: [
        { t: 'Autel tablet with Remote Expert', use: 'Programming, coding and scans on many makes.', limit: 'Some makes and modules need factory software on a laptop.' },
        { t: 'Laptop with a J2534 device', use: 'Factory software over pass-thru, such as Ford FDRS, GM SPS2 and Toyota Techstream.', limit: 'The device has to work with that make\u2019s software.' },
        { t: 'Laptop with an ENET OBD cable', use: 'BMW, MINI, Rolls-Royce and Tesla.', limit: 'Some BMW Group chassis need a BMW ICOM.' },
        { t: 'Laptop with an OEM VCI, or equal', use: 'Newer Jaguar and Land Rover vehicles.', limit: 'The interface has to be supported for that vehicle.' },
        { t: 'TOPDON RLink Lite', use: 'Remote programming on supported vehicles.', limit: 'Tell us the VIN and the module first.' },
      ],
      needs: [
        { or: 'Option 1', t: 'Autel tablet with Remote Expert', d: 'With its VCI and a USB cable. Models are listed below.' },
        { or: 'Option 2', t: 'Windows laptop', d: 'With a J2534 device, an ENET OBD cable, or the OEM VCI.' },
        // Roy 2026-12-23: RLink Lite only, no other RLink models.
        { or: 'Option 3', t: 'TOPDON RLink Lite', d: 'Connected to the vehicle at your shop.' },
        { or: 'Every session', t: 'Wired internet', d: 'USB-to-Ethernet adapter, plugged into your internet provider.' },
        { or: 'Every session', t: 'Programming power supply', d: 'Holds the battery voltage steady. A trickle charger is not enough.' },
        { or: 'Every session', t: 'VIN and module details', d: 'Part number, and whether it is new, used or remanufactured.' },
      ],
      limits: [
        { t: 'Not every combination works.', d: 'The vehicle, the module and your interface all have to be supported.' },
        { t: 'Some vehicles need an extra interface.', d: 'Older GM may need a Tech 2, for example. We tell you before the session.' },
        { t: 'Calibrations that need targets', d: 'are done in person, in Washington.' },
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
      { t: 'Programming', d: 'ECM, PCM, BCM, TCM and more. Programmed, coded and set up with OEM software.', photo: 'proof-techline-sps-complete', gallery: 'programming' },
      { t: 'Diagnostics', d: 'Diagnostics assisted by OEM software.', photo: 'diag-fjds-bcm-codes', gallery: 'diagnostics' },
    ],
    makesLink: true,
    modules: ['Engine (ECM / PCM)', 'Transmission (TCM)', 'Body control (BCM)', 'ABS and brake', 'Power steering', 'Airbag (SRS)', 'Camera and radar', 'Headlight', 'Gateway', 'Instrument cluster'],
    endCta: true,
    cases: { title: 'Remote jobs we completed', pick: (a) => a.delivery === 'remote' },
    stepsTitle: 'How to get a module programmed',
    steps: [
      { t: 'Request service', d: 'Send the VIN, the module and the equipment you have.' },
      { t: 'We confirm', d: 'Whether it can be done remotely, what it needs and the price.' },
      { t: 'Connect the vehicle', d: 'Your technician plugs in, with battery support on. The vehicle stays in your bay.' },
      { t: 'We program and verify', d: 'With OEM software, followed by a check for codes.' },
    ],
    // Service schema (audit 2026-12-21). Nationwide, for repair businesses.
    service: { name: 'Remote OEM programming and diagnostics', scope: 'national', audience: ['Independent repair shops', 'Collision repair centers', 'Dealerships', 'Fleets'] },
    // FAQ (audit 2026-12-21, pending Roy's approval): states WHAT and WHERE only, never HOW.
    faqs: [
      { q: 'Can you program modules remotely anywhere in the US?', a: 'Yes. We run remote sessions for repair shops anywhere in the United States, Monday to Friday, 5 am to 6 pm Pacific.' },
      { q: 'How many shops has Kaizen worked with remotely?', a: `${served.clients.toLocaleString('en-US')} client shops and ${served.total.toLocaleString('en-US')} completed remote jobs, from June 2022 to December 17, 2026, counted from our Autel Remote Expert orders.` },
      { q: 'When is remote programming not the right choice?', a: 'When the fault has not been found yet, when a calibration needs targets, when the module does not communicate, or when the vehicle or your equipment is not supported. In Washington we can [come to you](/mobile.html). For many used or failed modules, [mail-in](/mail-in.html) fits better.' },
      { q: 'What does my shop need for a remote session?', a: 'Any one of these:', list: equipmentList, stack: true, after: `Plus ${sessionNeeds[0].t.toLowerCase()}, a programming power supply and the VIN. ${equipmentNote}` },
      { q: 'Can you program a replacement module without the vehicle leaving our shop?', a: 'Yes, when the make, the module and your equipment support it. Your technician installs the module and connects the vehicle, and we program it with OEM software. Used modules are different: some can be programmed, some need [module cloning](/module-cloning.html).' },
      { q: 'Can you remotely program a replacement transmission or TCM?', a: 'Often, yes. A new, used or remanufactured transmission usually needs its control module programmed to the vehicle, and we do that with factory software through your equipment. See [when a replacement transmission needs programming](/knowledge/replacement-transmission-programming.html).' },
      { q: 'Can you program a new PCM or configure a replacement BCM without a dealer visit?', a: 'Often, yes. We program the PCM or BCM, write the vehicle configuration and complete the security setup the manufacturer allows remotely. If it still will not start, see [no start after a module replacement](/knowledge/no-start-after-module-replacement.html).' },
      { q: 'Can you help after module programming failed?', a: 'Often. If the module still responds we may be able to finish the job remotely. If it does not, it may need [bench recovery](/failed-module-recovery.html). It depends on the make, the module and its condition, so tell us what software was used and where it stopped.' },
      { q: 'Can I use an Autel MaxiFlash?', a: 'Yes, as the interface for a supported Autel tablet with Remote Expert. The [device list](#kit-h) shows which MaxiFlash goes with each tablet. If you plan to use it with a laptop instead, tell us the exact model and we confirm it for the job.' },
      { q: 'Do you do remote J2534 programming?', a: 'Yes. With a J2534 pass-thru device and a Windows 10 or 11 laptop at the vehicle, we run the manufacturer\u2019s own software through your device. Tell us which device you have and we will confirm it for the job.' },
      { q: 'Do you support remote programming on the TOPDON RLink Lite?', a: 'Yes. Send the VIN, the module and tell us you have an RLink Lite. All equipment is verified case by case.' },
      { q: 'Can you program through an ENET OBD cable?', a: 'Yes, for BMW, MINI, Rolls-Royce and Tesla, with a Windows 10 or 11 laptop at the vehicle. Some BMW Group chassis need a BMW ICOM instead. All equipment is verified case by case.' },
      { q: 'How much does remote programming cost?', a: `It starts at ${startingPrice}. The price depends on the make, the model year and the module. See [prices by make](/remote-pricing.html).` },
      { q: 'Can you help diagnose an electrical or communication fault remotely?', a: 'Yes. We assist with OEM software while your technician tests at the vehicle. In Washington we can also come to you for [electrical diagnostics](/electrical-diagnostics.html).' },
      { q: 'Which modules can you program remotely?', a: 'ECM and PCM, BCM, TCM, brake, steering, airbag, camera, radar and body modules, among others. It depends on the make, the model year and what the manufacturer allows, so send the VIN and the module and we will confirm.' },
      { q: 'Which makes do you support?', a: 'Domestic, Asian and European makes, with factory software for each. See [all of the makes we support](/manufacturers.html).' },
      { q: 'Can you program a 2026 Subaru Outback with Subaru SSM5?', a: 'Yes. Your shop needs a Windows laptop on site and one of these pass-thru devices: CarDAQ 3, CarDAQ 4, AEZ Flasher 3 or Snap-on Pass Thru 4. All equipment is verified case by case.' },
      { q: 'Can I send the job through Autel Remote Expert?', a: 'Yes. On Autel Remote Expert we appear as Kaizen RemoteExpert, which is Kaizen Automotive, the same company. Designate us with the order code dGv6bT (case-sensitive), then send the order from your tablet.' },
      { q: 'Do you do pre-repair and post-repair scans for collision shops?', a: 'Yes. Full-vehicle pre-scans and post-scans, remote, with OEM software.' },
      { q: 'We are a collision shop in Washington. Can you come to us?', a: 'Yes. See our [collision sublet services](/collision-sublet-services.html).' },
      { q: 'Can this replace a trip to the dealer for programming?', a: 'For programming, coding and setup, often yes. The work is done at your shop with OEM software, so the vehicle stays in your bay.' },
    ],
  },
  {
    id: 'mobile',
    slug: 'mobile',
    name: 'Mobile',
    navSum: 'On site across Washington, or at our Lynnwood center.',
    showAddress: true,
    // Roy 2026-12-23: Mobile leads with collision and dealer sublets ("#1 is collision").
    title: 'Mobile collision and dealer sublets in Washington',
    metaTitle: 'Mobile Collision & Dealer Sublet Services, WA | Kaizen Automotive',
    metaDescription: 'One visit for programming, ADAS calibration, scans and electrical faults. We come to collision centers and dealers from Everett to Tacoma. Request a sublet.',
    lede: 'We come to collision centers, dealerships and used-car lots from Arlington to Olympia.',
    cta: 'Request Collision Sublet Service',
    quick: [
      ['Can Kaizen help?', 'Programming, ADAS calibration, scans, SRS and electrical faults on vehicles at your shop or lot.'],
      ['Can it be done remotely?', 'Programming and scans often can. Outside Washington, use [nationwide remote programming](/remote.html).'],
      ['Your shop needs', 'The vehicle with its repairs finished, and a safe place to work. Some calibrations need a level floor and clear space.'],
      ['Send us', 'The repair estimate or the list of replaced parts, and your shop location.'],
      ['We do', 'Tell you what the vehicle needs, do the work with factory software and give you the reports.'],
    ],
    hero: 'gmc-duramax-onsite',
    requestType: 'local-service',
    collision: true,
    partners: ['Collision repair centers', 'Dealerships', 'Independent mechanical shops', 'Multi-location repair groups', 'Used-car retailers and reconditioning lots'],
    regions: true,
    endCta: true,
    cases: { title: 'Jobs we solved in person', pick: (a) => a.delivery === 'in-person' && a.collision },
    // Collision work first, general work after it.
    items: [
      { t: 'ADAS systems and programming', d: 'Calibration and programming for camera and radar systems.', photo: 'adas-tacoma-calibration-frame', link: 'adas-calibration' },
      { t: 'Mobile module programming', d: 'OEM module programming and coding with factory software, at your shop or lot.', photo: 'ram-1500-onsite', link: 'local-oem-programming' },
      { t: 'SRS systems', d: 'Replacement and diagnostics for deployed systems.', photo: 'diag-autel-ford-system-scan' },
      { t: 'High-voltage shutoff', d: 'OEM software and procedures to make the vehicle safe before collision or other repair work.', photo: 'tesla-frunk-open' },
      { t: 'Electrical and communication diagnostics', d: 'Mobile diagnostics, down to the circuit and the network.', photo: 'diag-backprobe-meter', link: 'electrical-diagnostics' },
      { t: 'Connector repair and replacement', d: 'Electrical connector repair and replacement, with the diagnostics behind it.', photo: 'harness-connector-repair' },
      { t: 'Warning lights', d: 'A light on the dash? We isolate the problem and resolve it.', photo: 'adas-cruise-warning' },
      { t: 'Mobile A/C service', d: 'R-134a and R-1234yf.', photo: 'mobile-ac-service' },
      { t: 'Mechanical jobs', d: 'On site, or at our Calibration and Diagnostics Center in Lynnwood, WA.', photo: 'chevy-silverado-hd-bay' },
      { t: 'Automotive locksmithing', d: 'Specializing in security: transponder and smart keys, all keys lost, immobilizer relearn and lockouts.', photo: 'key-smart-fob', link: 'key-programming' },
    ],
    service: { name: 'Mobile automotive programming, calibration and diagnostics', scope: 'wa', audience: ['Collision repair centers', 'Dealerships', 'Independent mechanical shops', 'Multi-location repair groups', 'Used-car retailers and reconditioning lots'] },
    faqs: [
      { q: 'Do you take sublet work from dealerships and used-car lots?', a: 'Yes. We come to the dealership, body shop or reconditioning lot for programming, calibration, diagnostics, SRS, A/C and keys.' },
      { q: 'How far do you travel?', a: 'Greater Puget Sound, from Arlington to Olympia. That includes Everett, Lynnwood, Seattle, Bellevue, Renton, Kent, Auburn, Federal Way, Tacoma and Puyallup.' },
      { q: 'Do you come to body shops in Everett, Bellevue, Kent and Tacoma?', a: 'Yes. All four are in our mobile service area for ADAS calibration, programming, scans and electrical diagnostics. Our one location is in Lynnwood.' },
      { q: 'We have several locations. Can you be the programming sublet for all of them?', a: 'Yes. In Washington we come to each shop from Arlington to Olympia. Shops anywhere else in the US can use [remote programming](/remote.html).' },
      { q: 'What if the job cannot be done at our shop?', a: 'You can bring the vehicle to our Calibration and Diagnostics Center in Lynnwood, open Tuesday to Friday, 8 am to 5:30 pm.' },
    ],
  },
  {
    id: 'mail-in',
    slug: 'mail-in',
    name: 'Mail-in',
    navSum: 'Ship the module. Cloning, VIN and mileage correction, recovery.',
    title: 'Mail-in module services',
    metaTitle: 'Mail-In Module Cloning & VIN Correction | Kaizen Automotive',
    metaDescription: 'Used, locked or failed module? Ship it to us for cloning, VIN correction, flash recovery or a used-module reset. Nationwide. Send the details before you ship.',
    lede: 'Ship the module to us. It comes back ready to install.',
    cta: 'Request Mail-In Service',
    endCta: true,
    quick: [
      ['Can Kaizen help?', 'A used module to match to the vehicle, or a failed one to recover.'],
      ['Can it be done remotely?', 'This work is done on our bench. A module that still communicates may suit [remote programming](/remote.html).'],
      ['Your shop needs', 'The module, and the original one too if it is being cloned.'],
      ['Send us', 'The part numbers, and what happened to the module. Wait for our instructions before you ship.'],
      ['We do', 'Confirm the job and the price, do the bench work, verify it and ship it back.'],
    ],
    service: { name: 'Mail-in module cloning, correction and recovery', scope: 'national', audience: ['Independent repair shops', 'Transmission specialists', 'Collision repair centers', 'Fleets'] },
    faqs: [
      { q: 'What do I do before I ship a module?', a: 'Send a request first, with the vehicle, the part numbers and the work you need. We confirm the job, the price and the shipping details, so nothing is shipped that we cannot help with.' },
      { q: 'Can a used BCM, ECM or TCM be made to work in my vehicle?', a: 'Often. Some used modules can be cloned from the original, and some can be reset and programmed. See [clone it or program it](/knowledge/used-module-clone-or-program.html) before you buy the part.' },
      { q: 'Do I need to send the original module?', a: 'For cloning, yes. The data comes from the original, so do not discard it, even if it has failed.' },
      { q: 'Should I mail the module or have it programmed remotely?', a: 'A new module that communicates in the vehicle is usually a [remote programming](/remote.html) job. Used, locked or dead modules are more often bench work.' },
    ],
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
