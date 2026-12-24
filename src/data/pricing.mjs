/**
 * Remote programming prices (Roy's price list, 2026-12-23). Shown on /remote-pricing.html.
 * Change a price here and the page updates on the next build.
 *
 * Only supported makes are listed (see makes.mjs); do not add others from the
 * original list, and never write "not supported".
 *
 * row(price, years, what, extra)
 *   extra.plus   charged on top of the price
 *   extra.note   short condition under the description
 *   extra.aux    true = not programming (oil reset, scans); ignored for the "From" price
 */
const row = (price, years, what, extra = {}) => ({ price, years, what, ...extra });
const ALL = 'All years';
const OE = 'OE subscription fee';
const EQUIP = 'May require additional equipment';

export const pricing = [
  { makes: ['Acura', 'Honda'], rows: [
    row(149, '2010+', 'Remote programming', { plus: OE }),
    row(194, '2010+', 'Security-related programming', { plus: OE }),
    row(330, '2009 and older', 'Remote programming', { note: EQUIP }),
  ] },
  { makes: ['Audi', 'Volkswagen'], rows: [
    row(199, '2008+', 'Remote programming'),
    row(249, '2008+', 'Security-related modules (PCM, BCM, IC, TCM, GWM), or PCM / TSB / software flash'),
    row(415, '2007 and older', 'Remote programming', { note: EQUIP }),
    row(150, ALL, 'Maintenance / oil reset', { aux: true }),
  ] },
  { makes: ['Bentley'], rows: [
    row(850, ALL, 'All modules, software updates, special functions, pre-scan and post-scan', { note: 'Confirm availability' }),
  ] },
  { makes: ['BMW', 'MINI'], rows: [
    row(550, ALL, 'I-Level update coding', { note: EQUIP }),
    row(199, ALL, 'Selective coding', { note: 'Confirm availability for your module' }),
  ] },
  { makes: ['Chevrolet', 'Cadillac', 'Buick', 'GMC', 'Saturn'], rows: [
    row(149, '2007+', 'Remote programming'),
    row(194, '2007+', 'Security-related programming (PCM, BCM)'),
    row(420, '2006 and older', 'Remote programming', { note: `${EQUIP} (Tech 2)` }),
  ] },
  { makes: ['Chrysler', 'Dodge', 'Jeep', 'Ram', 'Fiat', 'Alfa Romeo'], rows: [
    row(149, '2007+', 'Remote programming', { plus: OE }),
    row(254, '2007+', 'Security-related programming (WCM, RFH, PCM, BCM)', { plus: OE }),
    row(420, '2006 and older', 'Remote programming', { note: `${EQUIP} (DRB3)` }),
  ] },
  { makes: ['Ford', 'Lincoln', 'Mercury'], rows: [
    row(149, ALL, 'Base programming'),
    row(254, ALL, 'Security-related programming (PCM, BCM, IC), medium-duty and heavy-duty commercial vehicles, or APIM / radio'),
  ] },
  { makes: ['Hyundai', 'Kia', 'Genesis'], rows: [
    row(149, '2011+', 'ECM / TCM updates'),
    row(254, '2011+', 'Security-related programming (ECM / TCM)'),
    row(380, '2010 and older', 'Remote programming, and all other modules', { note: EQUIP }),
  ] },
  { makes: ['Isuzu'], rows: [
    row(300, ALL, 'Base programming'),
    row(350, ALL, 'Security-related programming (PCM, BCM, IC)'),
  ] },
  { makes: ['Jaguar', 'Land Rover'], rows: [
    row(300, '2011+', 'Base programming'),
    row(350, '2010 and older', 'Base programming', { note: EQUIP }),
  ] },
  { makes: ['Mazda'], rows: [
    row(149, ALL, 'Base programming', { plus: OE }),
    row(194, ALL, 'Security-related programming', { plus: OE }),
  ] },
  { makes: ['Mercedes-Benz'], rows: [
    row(null, ALL, 'Remote OEM programming and coding'),
  ] },
  { makes: ['Mitsubishi'], rows: [
    row(210, '2015+', 'Remote programming', { plus: OE }),
    row(260, '2015+', 'Security-related programming', { plus: OE }),
    row(430, '2014 and older', 'Remote programming', { note: EQUIP }),
  ] },
  { makes: ['Nissan', 'Infiniti'], rows: [
    row(149, '2005+', 'Base programming (non-K-LINE transmission)'),
    row(194, '2005+', 'Security-related programming (PCM, BCM), CD Write IP, or CVT'),
    row(380, '2004 and older', 'K-LINE transmission, or additional equipment'),
  ] },
  { makes: ['Polestar'], rows: [
    row(520, ALL, 'Base programming', { plus: '$200 per module' }),
  ] },
  { makes: ['Porsche'], rows: [
    row(350, '2015+', 'Remote programming'),
    row(450, '2015+', 'Security-related programming (PCM, BCM, IC, TCM, GWM)'),
    row(650, '2014 and older', 'Remote programming', { note: EQUIP }),
    row(250, ALL, 'Maintenance / oil reset', { aux: true }),
  ] },
  { makes: ['Rolls-Royce'], rows: [
    row(650, ALL, 'I-Level update coding', { note: EQUIP }),
  ] },
  { makes: ['Saab'], rows: [
    row(550, ALL, 'All modules, software updates, special functions', { note: `${EQUIP} (Tech 2). Programming not guaranteed` }),
  ] },
  { makes: ['Subaru'], rows: [
    row(149, '2015+', 'Remote programming', { plus: OE }),
    row(199, '2015+', 'Security-related programming', { plus: OE }),
    row(450, '2014 and older', 'Remote programming', { note: EQUIP }),
  ] },
  { makes: ['Tesla'], rows: [
    row(650, '2017+', 'All modules, software updates, calibrations, special functions', { note: 'Windows laptop and ENET OBD cable required' }),
    row(250, '2017+', 'OEM pre-scan', { aux: true }),
    row(250, '2017+', 'OEM post-scan', { aux: true }),
  ] },
  { makes: ['Toyota', 'Lexus', 'Scion'], rows: [
    row(149, '2012+', 'Remote programming'),
    row(194, '2012+', 'Security-related programming (PCM, Smart Key / Certification ECU, ID Code Box)'),
    row(370, '2011 and older', 'Remote programming', { note: EQUIP }),
  ] },
  { makes: ['Volvo'], rows: [
    row(420, '2015+', 'Remote programming', { plus: '$150 per module' }),
    row(578, '2014 and older', 'Remote programming', { plus: '$150 per module', note: EQUIP }),
  ] },
];

export const fees = [
  { price: 45, what: 'OE subscription fee', note: 'Where marked in the prices' },
  { price: 50, what: 'Calibration check, no flash required', note: 'Except BMW, MINI and Rolls-Royce I-Level' },
  { price: 220.5, what: 'Calibration check, no flash required', note: 'BMW, MINI and Rolls-Royce I-Level' },
];

// Roy's wording (2026-12-23; "cable" added the same day at his request). Line 1 of his price list, so it sits above the prices.
export const required = 'Windows laptop 10 or 11 + OEM VCI or J2534 VCI or ENET OBD cable / Autel Tablet with Remote Expert Capabilities REQUIRED.';

/** Roy 2026-12-23: these prices are for direct requests only, not other platforms. */
export const exclusive = {
  title: 'Exclusive pricing, only here.',
  text: 'These prices apply only when you request service directly from us on this site. They cannot be referenced or used on any other platform.',
};

/** Policy for parts not bought new from the manufacturer or an authorized dealership. */
export const partsPolicy = {
  title: 'Used, customer-supplied, aftermarket or non-OEM refurbished parts',
  intro: 'Applies to any part or module not bought brand new from the manufacturer or an authorized dealership, including one previously installed in or connected to another vehicle.',
  items: [
    { t: 'Pass or fail', d: 'Full estimated programming and diagnostic fees are due regardless of outcome, including incompatible, defective or VIN-locked parts and programming failures.' },
    { t: 'No guarantee', d: 'We make a reasonable attempt to program, configure or initialize the part. Success and proper operation are not guaranteed.' },
    { t: 'Restrictions', d: 'Compatibility, prior VIN coding or programming attempts, internal faults and manufacturer restrictions may prevent success.' },
    { t: 'Additional charges', d: 'Complex procedures may cost more than the listed price. We get your approval before proceeding.' },
  ],
};

export const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** Lowest-priced programming row of a group, or null when priced on request. */
export const fromRow = (g) => g.rows.filter((r) => !r.aux && r.price != null).sort((a, b) => a.price - b.price)[0] || null;

/** Price group of one make, or undefined when the price list does not name it. */
export const pricingFor = (name) => pricing.find((g) => g.makes.includes(name));

const lowest = Math.min(...pricing.map(fromRow).filter(Boolean).map((r) => r.price));
const lowestMakes = pricing.filter((g) => fromRow(g)?.price === lowest).flatMap((g) => g.makes);
export const startingPrice = money(lowest);

/** ADAS and collision-related modules (Roy 2026-12-23). WHAT we program only: no procedures, no make-specific claims. */
const adasModules = [
  'Forward-facing camera (FFC)', 'Front radar / Adaptive Cruise Control (ACC)', 'Forward Collision Warning (FCW)', 'Automatic Emergency Braking (AEB)',
  'Lane Keep Assist (LKA)', 'Lane Departure Warning (LDW)', 'Blind Spot Monitoring (BSM)', 'Side Object Detection (SOD)',
  'Rear Cross Traffic Alert (RCTA)', 'Corner radar', 'Rear View Camera (RVC)', 'Surround View Camera (SVC)',
  'Parking Assist Module (PAM)', 'Park Distance Control (PDC)', 'Driver Monitoring System (DMS)', 'Head-Up Display (HUD)',
  'Night vision camera', 'Steering Angle Sensor (SAS)',
];
const collisionModules = [
  'Headlamp Control Module (HCM)', 'LED headlight modules', 'Adaptive Front-lighting System (AFS)', 'Adaptive Driving Beam (ADB)',
  'Automatic High Beam (AHB)', 'LED tail light modules', 'Electric Power Steering (EPS) racks', 'Power Steering Control Module (PSCM)',
  'Airbag module (SRS / ACM / RCM / SDM)', 'Occupant Classification System (OCS)', 'Anti-lock Brake System (ABS)', 'Electronic Stability Control (ESC)',
  'Electronic Brake Control Module (EBCM)', 'Electric Parking Brake (EPB)', 'Body Control Module (BCM)', 'Door Control Module (DCM)',
  'Power liftgate module', 'Power and memory seat modules', 'Gateway Module (GWM)', 'Instrument Cluster (IC)',
  'Tire Pressure Monitoring System (TPMS)', 'Air suspension control module', 'Active Grille Shutter (AGS)', 'Rain and light sensor (RLS)',
];

/** Shown on the page and in FAQ structured data. Facts from the list above only; no comparisons with other companies. */
export const pricingFaqs = [
  { q: 'Can you program ADAS modules?', a: 'Yes. We program, code and adapt ADAS modules remotely, including:', list: adasModules, after: 'Availability depends on the make, model year and module.' },
  { q: 'Do you program headlight, steering and other collision-related modules?', a: 'Yes. When a collision repair replaces a module that needs programming, coding or an adaptation, we can do it, including:', list: collisionModules, after: 'Not on the list? Request service or ask for an estimate.' },
  { q: 'Can you start an ADAS calibration if my scan tool cannot?', a: 'Yes. If your scan tool or equipment does not have the function, we can help initiate the calibration remotely.' },
  { q: 'How much does remote module programming cost?', a: `Remote programming starts at ${startingPrice} for ${lowestMakes.slice(0, -1).join(', ')} and ${lowestMakes.at(-1)}. The price depends on the make, the model year and whether the module is security-related. Some makes add an OE subscription fee.` },
  { q: 'Why does security-related programming cost more?', a: 'It covers modules tied to vehicle security, such as the PCM and BCM. Each make above shows its own price.' },
  { q: 'Is there an OE subscription fee?', a: `Yes, ${money(fees[0].price)}, only where it is marked in the prices.` },
  { q: 'What if my make or module is not listed?', a: 'Request service or ask for an estimate with the vehicle and the module, and we will price it.' },
];
