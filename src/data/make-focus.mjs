/**
 * Extra content for the manufacturer pages
 * (src/templates/make.mjs). Mercedes-Benz is left out on purpose: no extra work there.
 *
 *  tool     factory software as shops search for it
 *  cta      label of the request buttons (they all open the same request form)
 *  needs    equipment, one short line for Quick answers
 *  does     what Kaizen performs, one short line for Quick answers
 *  jobs     four more replacement scenarios, after the four in make-remote.mjs
 *  parts    new / used / remanufactured, in that order
 *  hub      optional link to a page about the tool
 *
 * Rules: WHAT we do, never HOW. Only modules and services already listed for the make in
 * make-pages.mjs. Equipment only from the approved setups in site.mjs and categories.mjs.
 */
const j = (t, d, href) => ({ t, d, href });
const GUIDE = {
  transmission: '/knowledge/replacement-transmission-programming.html',
  start: '/knowledge/no-start-after-module-replacement.html',
  abs: '/knowledge/abs-module-replacement-programming.html',
  headlight: '/knowledge/replacement-headlight-coding.html',
  blind: '/knowledge/blind-spot-warning-after-bumper-replacement.html',
  used: '/knowledge/used-module-clone-or-program.html',
  accident: '/knowledge/warning-lights-on-after-accident.html',
  recovery: '/failed-module-recovery.html',
  adas: '/adas-calibration.html',
};
const cam = (name) => j(`${name} replaced`, 'Module setup remotely where supported. Calibration in person in Washington.', GUIDE.adas);
const failed = j('Programming failed or stopped', 'Tell us the tool and where it stopped. We confirm if it can be recovered.', GUIDE.recovery);

export const GM_HUB = '/gm-sps2-programming.html';
const gm = {
  tool: 'GM SPS2 and Techline Connect',
  needs: 'A Windows laptop with a J2534 device or GM MDI 2, or a supported Autel tablet.',
  does: 'Program with SPS2, run the setup and relearns, then check for codes.',
  hub: { t: 'GM SPS2 and Techline Connect programming', href: GM_HUB },
};
const wt = {
  tool: 'wiTECH 2.0',
  needs: 'A supported Autel tablet, or a Windows laptop with a supported interface.',
  does: 'Program with wiTECH, align the vehicle configuration, then check for codes.',
};
const vag = {
  tool: 'ODIS',
  needs: 'A supported Autel tablet, or a Windows laptop with a supported interface.',
  does: 'Program, code and adapt the module with ODIS, including the online steps.',
};
const consult = {
  tool: 'CONSULT',
  needs: 'A supported Autel tablet, or a Windows laptop with a supported interface.',
  does: 'Program with CONSULT, write the calibration or configuration data, then check for codes.',
};
const techstream = {
  tool: 'Techstream and GTS+',
  needs: 'A Windows laptop with a J2534 device, or a supported Autel tablet.',
  does: 'Update or set up the ECU with Toyota factory software, then check for codes.',
};
const ihds = {
  tool: 'i-HDS',
  needs: 'A Windows laptop with a J2534 device, or a supported Autel tablet.',
  does: 'Program and set up the module with i-HDS, then check for codes.',
};

export const makeFocus = {
  chevrolet: { ...gm, cta: 'Request Chevrolet Programming',
    jobs: [
      j('Used transmission installed', 'The module still belongs to the donor. We match it to the vehicle where GM allows.', GUIDE.transmission),
      j('No start after a BCM or ECM', 'Programming and the theft deterrent relearn.', GUIDE.start),
      cam('Front view camera'),
      failed,
    ],
    parts: ['Programmed as a new module with SPS2, then set up and relearned.', 'Some accept a new VIN with SPS2. Others need the original data cloned into them.', 'Programmed like a new one when it arrives blank. Send the part number first.'] },
  gmc: { ...gm, cta: 'Request GMC Programming',
    jobs: [
      j('Brake or trailer brake module replaced', 'Programming and configuration after the repair.', GUIDE.abs),
      j('Transfer case module replaced', 'Programming and setup for the truck.'),
      j('Lost communication codes', 'We separate a wiring fault from a module that needs setup.', '/can-bus-network-diagnostics.html'),
      failed,
    ],
    parts: ['Programmed with SPS2. Diesel and transmission modules often need a learn afterwards.', 'Some GM truck modules accept a new VIN. Others need the original data cloned into them.', 'Ask your supplier if the module arrives blank or preprogrammed, and tell us.'] },
  cadillac: { ...gm, cta: 'Request Cadillac Programming',
    jobs: [
      j('Used transmission installed', 'We programmed a used one in a 2020 Escalade ESV.', '/knowledge/cadillac-escalade-used-transmission-programming.html'),
      j('Brake module replaced', 'Programming and setup with SPS2.', GUIDE.abs),
      j('Warnings after a collision repair', 'A full scan, then the setup or repair it points to.', GUIDE.accident),
      failed,
    ],
    parts: ['Programmed with SPS2. Many Cadillac modules also need setup.', 'Depends on the module. Check with us before you buy a used one.', 'Programmed to the vehicle once the part number is confirmed.'] },
  buick: { ...gm, cta: 'Request Buick Programming',
    jobs: [
      j('Brake module replaced', 'Programming and setup with SPS2.', GUIDE.abs),
      j('Airbag module replaced', 'Programming and setup after a collision repair.'),
      cam('Front view camera'),
      failed,
    ],
    parts: ['Programmed with SPS2, then set up and relearned.', 'Some accept a new VIN. Others need cloning from the original.', 'Send the part number, so we can tell you how it has to be programmed.'] },

  bmw: { tool: 'ISTA', cta: 'Request BMW Programming',
    needs: 'A Windows laptop with an ENET OBD cable or BMW ICOM, depending on the chassis. Some models work with a supported Autel tablet.',
    does: 'Program and code the unit to the car with ISTA, then run a full vehicle test.',
    jobs: [
      j('Used transmission installed', 'Its control module carries the donor car\u2019s data. Often a cloning job.', '/knowledge/bmw-650i-used-transmission-tcm-cloning.html'),
      j('DSC (brake) unit replaced', 'Programming and coding after the repair.', GUIDE.abs),
      cam('KAFAS camera'),
      failed,
    ],
    parts: ['Programmed and coded to the car\u2019s vehicle order with ISTA.', 'Many are tied to the first car. A used DME or EGS usually needs cloning, on our bench.', 'Depends on what the supplier wrote to it. Send the label and the VIN.'] },

  volvo: { tool: 'VIDA', cta: 'Request Volvo Programming',
    needs: 'A Windows laptop with a supported interface, or a supported Autel tablet.',
    does: 'Download and configure the software for the car with VIDA, then check for codes.',
    jobs: [
      j('Brake control module (BCM) replaced', 'On a Volvo, BCM is the brake module. It needs software for the car.', GUIDE.abs),
      j('Blind-spot warning after a repair', 'We check the lamp, wiring and sensor before calling for a part.', '/knowledge/volvo-xc60-blind-spot-warning-b118d13.html'),
      cam('Forward camera or radar'),
      failed,
    ],
    parts: ['Software for that car is downloaded with VIDA, then configured.', 'Many Volvo modules are tied to their first car. Ask us before you buy one.', 'Depends on whether the unit can take new software. Send the part number.'] },

  tesla: { tool: 'Toolbox 3', cta: 'Request Tesla Programming',
    needs: 'A Windows laptop and an ENET OBD cable.',
    does: 'Reinstall software, run the setup routines and review the alerts with Toolbox 3.',
    help: 'A replaced controller or lamp that needs setup, or a car that needs its software reinstalled.',
    remote: 'Yes, for software and module setup on 2017 and newer vehicles, nationwide.',
    jobsOnly: [
      j('Headlight replaced', 'Some need a software reinstall. See a Model Y that needed one.', '/knowledge/tesla-model-y-headlight-stays-on.html'),
      j('Controller replaced', 'Software reinstall and setup routines with Toolbox 3.'),
      j('Alerts after a collision repair', 'We review the active alerts and find what is still open.', '/knowledge/tesla-model-x-park-assist-unavailable.html'),
      j('High-voltage shutoff before repair', 'In person in Washington, with Tesla\u2019s procedures.', '/collision-sublet-services.html'),
    ],
    parts: ['Set up with a software reinstall and the routines Tesla calls for.', 'Depends on the part and the car. Send the VIN and part number before you buy it.', 'Tell us the source and the part number, and we confirm it first.'] },

  ford: { tool: 'FDRS and FJDS', cta: 'Request Ford Programming',
    needs: 'A Windows laptop with a J2534 device or Ford VCM, or a supported Autel tablet.',
    does: 'Install and configure the module with FDRS or FJDS, then check for codes.',
    jobs: [
      j('ABS module replaced', 'Programming and as-built configuration.', GUIDE.abs),
      j('No start after a PCM or BCM', 'Programming and the PATS anti-theft setup.', GUIDE.start),
      j('Several warnings after a collision', 'We found one fuse behind them on a 2022 F-150.', '/knowledge/ford-f-150-multiple-warnings-after-collision.html'),
      failed,
    ],
    parts: ['Programmable module installation (PMI) with FDRS or FJDS.', 'Installed as new where Ford allows it, or cloned from the original.', 'Installed like a new module. A remanufactured transmission also needs its own characterization data.'] },

  volkswagen: { ...vag, cta: 'Request Volkswagen Programming',
    jobs: [
      j('ABS module replaced', 'Coding and basic settings after the repair.', GUIDE.abs),
      j('Transmission electronics replaced', 'Coding and adaptation for the car.', GUIDE.transmission),
      cam('Front camera or radar'),
      failed,
    ],
    parts: ['Coded and adapted with ODIS, with online steps where needed.', 'Component protection may tie it to its first car. Some units can be cloned.', 'Coded like a new part once the part number is confirmed.'] },
  audi: { ...vag, cta: 'Request Audi Programming',
    jobs: [
      j('ABS module replaced', 'Coding and basic settings after the repair.', GUIDE.abs),
      j('Lane change radar replaced', 'Coding remotely where supported. Calibration in person in Washington.', GUIDE.blind),
      j('Pre sense or cruise unavailable', 'Often a calibration or a stored fault after a repair.', GUIDE.adas),
      failed,
    ],
    parts: ['Coded and adapted with ODIS, with online steps where needed.', 'Component protection may tie it to its first car. Ask us before you buy one.', 'Coded like a new part once the part number is confirmed.'] },

  toyota: { ...techstream, cta: 'Request Toyota Programming',
    jobs: [
      j('No start, key not recognized', 'Smart key and immobilizer work, in Washington.', '/knowledge/toyota-sienna-no-start-smart-key.html'),
      j('Used ECM installed', 'It may need cloning or an immobilizer reset.', GUIDE.used),
      j('Radar or camera replaced', 'Beam axis and camera adjustment in person in Washington.', GUIDE.adas),
      failed,
    ],
    parts: ['Set up with Techstream or GTS+, and updated if Toyota lists newer software.', 'A used ECM may need cloning or an immobilizer reset first.', 'Check the part number and calibration ID against the VIN. We can confirm both.'] },
  lexus: { ...techstream, cta: 'Request Lexus Programming',
    jobs: [
      j('No start, immobilizer code', 'We traced one on a GS300 to the ID code box.', '/knowledge/lexus-gs300-wont-start-b2799.html'),
      j('Used ECM installed', 'It may need cloning or an immobilizer reset.', GUIDE.used),
      j('Radar or camera replaced', 'Adjustment in person in Washington.', GUIDE.adas),
      failed,
    ],
    parts: ['Set up with Techstream or GTS+ for the car.', 'A used ECM or ID code box carries the first car\u2019s security data. Ask before you buy.', 'Check the part number against the VIN. We can confirm it.'] },

  nissan: { ...consult, cta: 'Request Nissan Programming',
    jobs: [
      j('Used CVT installed', 'We matched one to a Sentra. The calibration data has to match the unit.', '/knowledge/nissan-sentra-used-transmission-programming.html'),
      j('No start after an ECM', 'Programming and the anti-theft setup.', '/knowledge/nissan-altima-ecm-replacement-programming.html'),
      j('ABS unit replaced', 'Configuration after the repair.', GUIDE.abs),
      failed,
    ],
    parts: ['Programmed and configured with CONSULT. A new CVT comes with its own calibration data.', 'A used CVT needs its data read or matched. Some used modules are better cloned.', 'Ask the supplier for the calibration data that belongs to the unit.'] },
  infiniti: { ...consult, cta: 'Request Infiniti Programming',
    jobs: [
      j('CVT and TCM both replaced', 'We did both on a 2020 QX50, remotely.', '/knowledge/infiniti-qx50-cvt-tcm-replacement.html'),
      j('ABS unit replaced', 'Configuration after the repair.', GUIDE.abs),
      j('Side or front radar replaced', 'Setup where supported. Calibration in person in Washington.', GUIDE.blind),
      failed,
    ],
    parts: ['Programmed and configured with CONSULT for the car.', 'A used transmission has to match the car and its calibration data.', 'Ask for the calibration data with the unit. We used it on a remanufactured QX50 CVT.'] },

  chrysler: { ...wt, cta: 'Request Chrysler Programming',
    jobs: [
      j('Transmission or TCM replaced', 'Programming for the vehicle it is going into.', GUIDE.transmission),
      j('RFHub or cluster replaced', 'Programming and setup to the vehicle.', GUIDE.start),
      cam('Forward facing camera'),
      failed,
    ],
    parts: ['Programmed with wiTECH, then aligned to the vehicle configuration.', 'Several modules lock to their first VIN. Cloning may be the way.', 'Send the part number, and we tell you how it has to be programmed.'] },
  dodge: { ...wt, cta: 'Request Dodge Programming',
    jobs: [
      j('Transmission or TCM replaced', 'Programming for the vehicle it is going into.', GUIDE.transmission),
      j('ABS module replaced', 'Programming and configuration after the repair.', GUIDE.abs),
      j('RFHub or cluster replaced', 'Programming and setup to the vehicle.', GUIDE.start),
      failed,
    ],
    parts: ['Programmed with wiTECH, then configured to the vehicle.', 'A used PCM or RFHub may be locked to its first VIN. Ask before you buy.', 'Programmed to the vehicle once we confirm the part number.'] },
  jeep: { ...wt, cta: 'Request Jeep Programming',
    jobs: [
      j('Transmission or TCM replaced', 'Programming for the vehicle it is going into.', GUIDE.transmission),
      j('No start after a module', 'Programming and security setup, in the right order for the vehicle.', GUIDE.start),
      cam('Forward facing camera'),
      failed,
    ],
    parts: ['Programmed with wiTECH, then aligned so every module agrees.', 'A used BCM or PCM may be locked to its first VIN. Cloning may be the way.', 'Tell us the supplier and part number, so we can confirm it.'] },
  ram: { ...wt, cta: 'Request Ram Programming',
    jobs: [
      j('Transmission or TCM replaced', 'Programming for the truck it is going into.', GUIDE.transmission),
      j('ABS module replaced', 'Programming and configuration after the repair.', GUIDE.abs),
      cam('Forward facing camera'),
      failed,
    ],
    parts: ['Programmed with wiTECH while the truck stays in your bay.', 'Tell us before you buy. Used modules may need cloning instead.', 'Programmed to the truck once we confirm the part number.'] },

  subaru: { tool: 'SSM', cta: 'Request Subaru Programming',
    needs: 'A Windows laptop with a supported pass-thru device, or a supported Autel tablet.',
    does: 'Program with the right SSM version for the year, then check for codes.',
    jobs: [
      j('New ABS module, 2014 Outback', 'Programmed remotely, with no codes left.', '/knowledge/subaru-outback-abs-module-programming.html'),
      j('Lost communication codes', 'We traced U0126 on a Forester to a battery and a sensor.', '/knowledge/subaru-forester-u0126-u0122-u0131.html'),
      j('Blind spot system turns off', 'A failed sensor needs replacement, then calibration.', '/knowledge/subaru-outback-blind-spot-turns-off.html'),
      failed,
    ],
    parts: ['Programmed or registered to the car with the SSM version for its year.', 'Not every used Subaru module can be matched to another car. Ask before you buy.', 'Send the part number, and we confirm it for the VIN.'] },

  honda: { ...ihds, cta: 'Request Honda Programming',
    jobs: [
      j('PCM replaced', 'Programming and the immobilizer setup.', GUIDE.start),
      j('PCM software out of date', 'An update fixed adaptive cruise dropping out on an Accord.', '/knowledge/honda-accord-turn-signals-adaptive-cruise-u0401.html'),
      j('No start after a collision', 'We cleared one on a CR-V Hybrid that would not go to READY.', '/knowledge/honda-cr-v-hybrid-no-start-after-collision.html'),
      j('Radar or camera replaced', 'Honda Sensing aiming in person in Washington.', GUIDE.adas),
    ],
    parts: ['Programmed with i-HDS, then registered to the immobilizer.', 'A used PCM may need cloning from the original.', 'Send the part number, and we confirm it for the VIN.'] },
  acura: { ...ihds, cta: 'Request Acura Programming',
    jobs: [
      j('PCM replaced', 'Programming and the immobilizer setup.', GUIDE.start),
      j('Under-dash fuse box (MICU) replaced', 'On some models it holds the immobilizer. See an RDX.', '/knowledge/acura-rdx-fuse-box-immobilizer.html'),
      j('No start after a collision', 'We found missing fuses and a failed starter on an MDX.', '/knowledge/acura-mdx-no-start-after-collision.html'),
      j('Radar or camera replaced', 'AcuraWatch aiming in person in Washington.', GUIDE.adas),
    ],
    parts: ['Programmed with i-HDS, then registered to the immobilizer.', 'A used PCM may need cloning from the original.', 'Send the part number, and we confirm it for the VIN.'] },

  mazda: { tool: 'MDARS, MDARS2 or IDS', cta: 'Request Mazda Programming',
    needs: 'A Windows laptop with a supported interface, or a supported Autel tablet.',
    does: 'Program and set up the module with Mazda factory software, then check for codes.',
    jobs: [
      j('PCM or TCM replaced', 'Programming and setup, by model year.', GUIDE.start),
      j('Body control module replaced', 'Configuration written for the car.'),
      j('Liftgate dead after a collision', 'We traced a CX-5 to its rear body module circuit.', '/knowledge/mazda-cx-5-power-liftgate-not-working.html'),
      j('Forward camera replaced', 'Aiming in person in Washington.', GUIDE.adas),
    ],
    parts: ['Programmed and configured with Mazda factory software.', 'Not every used Mazda module can be matched to another car. Ask before you buy.', 'Send the part number, and we confirm it for the VIN.'] },

  mitsubishi: { tool: 'MUT-III SE', cta: 'Request Mitsubishi Programming',
    needs: 'A Windows laptop with a supported interface, or a supported Autel tablet.',
    does: 'Program or configure the module with MUT-III SE, then check for codes.',
    jobs: [
      j('New CVT installed', 'We programmed one in a Lancer.', '/knowledge/mitsubishi-lancer-new-transmission-programming.html'),
      j('ABS (ASC) unit replaced', 'Setup after the repair.', GUIDE.abs),
      cam('Front camera or radar'),
      failed,
    ],
    parts: ['Programmed or configured to the car with MUT-III SE.', 'Not every used Mitsubishi module can be matched to another car. Ask before you buy.', 'Ask the supplier for the calibration data that belongs to a CVT.'] },
};

/** "Factory software by make" on /remote.html: the way from a tool name to the right page. */
const mk = (...names) => names.map((n) => [n, `/makes/${n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`]);
export const toolLinks = [
  { t: 'GM SPS2, Techline Connect', links: [['All GM', GM_HUB], ...mk('Chevrolet', 'GMC', 'Cadillac', 'Buick')] },
  { t: 'Ford FDRS, FJDS', links: mk('Ford', 'Lincoln') },
  { t: 'BMW ISTA', links: mk('BMW', 'MINI', 'Rolls-Royce') },
  { t: 'Volvo VIDA', links: mk('Volvo', 'Polestar') },
  { t: 'Tesla Toolbox 3', links: mk('Tesla') },
  { t: 'wiTECH 2.0', links: mk('Chrysler', 'Dodge', 'Jeep', 'Ram') },
  { t: 'Toyota Techstream, GTS+', links: mk('Toyota', 'Lexus') },
  { t: 'Nissan CONSULT', links: mk('Nissan', 'Infiniti') },
  { t: 'VW Group ODIS', links: mk('Volkswagen', 'Audi') },
  { t: 'Honda i-HDS', links: mk('Honda', 'Acura') },
  { t: 'Subaru SSM', links: mk('Subaru') },
  { t: 'Mazda MDARS, Mitsubishi MUT-III SE', links: mk('Mazda', 'Mitsubishi') },
];
