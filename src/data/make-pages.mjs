/**
 * Manufacturer pages: /makes/<slug>/ (src/templates/make.mjs).
 *
 * One entry per published make. A make gets a page only when Kaizen has its own
 * work to show for it (job photos or OEM software screens in src/data/photos.mjs
 * or the Remote gallery) plus confirmed factory software. Every other make stays
 * listed on /manufacturers.html without a link until it has the same.
 * Makes waiting for a page, and every point that needs management review, are
 * listed in docs/MAKE-PAGES.md. `review` notes render only in KAIZEN_REVIEW=1 builds.
 *
 * Rules (Roy): only list services Kaizen actually performs for the make; no
 * invented case studies, outcomes, vehicle lists or numbers; never mention
 * unsupported makes; OEM software or Autel only (no FORScan, no Hexprog).
 *
 * Fields
 *  updated       ISO date the page content last changed (sitemap lastmod). Bump it when you edit.
 *  services      keys of SERVICES below, in display order
 *  notes         optional make-specific line per service key
 *  platforms     factory software Kaizen uses for the make (Roy-confirmed list in makes.mjs)
 *  modules       [abbreviation, what it is] in the manufacturer's own terminology
 *  requirements  make-specific programming requirements (shown under Technical knowledge)
 *  photos        photo names from src/data/photos.mjs (job photos)
 *  frames        Remote gallery frames from src/assets/gallery (OEM software screens)
 *  faqs          { q, a }: concise, qualified answers
 *  siblings      related make slugs (same manufacturer group) that have pages
 */

/** Where a service is delivered. */
export const CHANNELS = {
  remote: { label: 'Remote', sub: 'Nationwide', href: '/remote.html' },
  mobile: { label: 'Mobile', sub: 'Washington State', href: '/mobile.html' },
  mailin: { label: 'Mail-in', sub: 'Nationwide', href: '/mail-in.html' },
};

/** Service catalog. `href` points at the existing service page for the details. */
export const SERVICES = {
  'oem-programming': { label: 'OEM module programming', href: '/remote.html', ch: ['remote', 'mobile'] },
  coding: { label: 'Module coding and configuration', href: '/module-coding-configuration.html', ch: ['remote', 'mobile'] },
  'software-updates': { label: 'Software updates', href: '/remote.html', ch: ['remote', 'mobile'] },
  'replacement-init': { label: 'Module replacement and initialization', href: '/local-oem-programming.html', ch: ['remote', 'mobile'] },
  'used-module': { label: 'Used module programming', href: '/knowledge/used-module-clone-or-program.html', ch: ['remote', 'mobile', 'mailin'] },
  cloning: { label: 'Module cloning', href: '/module-cloning.html', ch: ['mobile', 'mailin'] },
  bench: { label: 'Bench and board-level programming', href: '/bench-programming.html', ch: ['mailin'] },
  recovery: { label: 'Failed programming recovery', href: '/failed-module-recovery.html', ch: ['remote', 'mobile', 'mailin'] },
  electrical: { label: 'Electrical diagnostics', href: '/electrical-diagnostics.html', ch: ['mobile'] },
  network: { label: 'CAN bus and network diagnostics', href: '/can-bus-network-diagnostics.html', ch: ['remote', 'mobile'] },
  adas: { label: 'ADAS calibrations', href: '/adas-calibration.html', ch: ['mobile'] },
  scans: { label: 'Pre-repair and post-repair scanning', href: '/pre-post-repair-scanning.html', ch: ['remote', 'mobile'] },
  keys: { label: 'Key and immobilizer programming', href: '/key-programming.html', ch: ['mobile'] },
};

// Services Kaizen offers on every published make (site-wide claims already live on the service pages).
const CORE = ['oem-programming', 'coding', 'software-updates', 'replacement-init', 'recovery', 'scans', 'electrical', 'network', 'adas'];
// Cloning, used-module and bench work: only for the makes listed on the live Module Cloning page
// (GM, Ford, Stellantis, Toyota, Honda, Nissan, Hyundai/Kia, BMW, Mercedes-Benz, VW/Audi).
const CLONE = ['used-module', 'cloning', 'bench'];

const D = '2026-12-21';

export const makePages = {
  bmw: {
    updated: D,
    metaTitle: 'BMW Module Programming, Coding & DME/FEM Cloning | Kaizen',
    metaDescription: 'BMW programming and coding with ISTA, DME and FEM/BDC cloning, board-level work and ADAS calibration. Remote nationwide, mobile in Washington, mail-in.',
    h1: 'BMW programming, coding and module cloning',
    lede: 'ISTA programming and coding, DME and FEM work on the bench, and BMW calibrations.',
    overview: [
      'Kaizen programs, codes and initializes BMW control units with BMW\'s own ISTA software, the same diagnosis and programming platform BMW dealers use. Most jobs start with a full vehicle test and the vehicle order (FA), so the replacement unit is programmed and coded to the car it is going into.',
      'For independent shops, that means a replacement DME, EGS, FEM or BDC can be programmed without sending the car to a dealer. For collision repair facilities, Kaizen handles the pre-repair and post-repair scans and, in Washington, the camera and radar calibrations BMW requires after windshield, bumper and structural work.',
      'Used BMW engine computers and body modules are tied to the vehicle\'s immobilizer data (ISN) and VIN. Where a used unit cannot simply be programmed, Kaizen clones the original module\'s data into it on the bench, including board-level reads on FEM and BDC units.',
    ],
    platforms: [
      { name: 'ISTA', d: 'BMW diagnosis, programming and coding (vehicle test, fault memory, control unit tree, programming and final report).' },
      { name: 'ISTA-P', d: 'BMW programming platform, used for older programming procedures.' },
    ],
    services: [...CORE, ...CLONE],
    notes: {
      cloning: 'DME and FEM/BDC cloning from the original unit.',
      bench: 'FEM board-level reads and DME bench work.',
      adas: 'KAFAS camera, radar and camera system calibrations.',
    },
    modules: [
      ['DME / DDE', 'Digital motor electronics (gasoline) and digital diesel electronics'],
      ['EGS', 'Electronic transmission control'],
      ['FEM', 'Front electronic module (F-series body and gateway control)'],
      ['BDC', 'Body domain controller (G-series body and gateway control)'],
      ['FRM', 'Footwell module (lighting and body functions)'],
      ['CAS', 'Car access system (keys and immobilizer, E- and early F-series)'],
      ['KAFAS', 'Camera-based driver assistance (front camera)'],
      ['EPS', 'Electric power steering'],
      ['DSC', 'Dynamic stability control'],
      ['ACSM', 'Advanced crash safety module (airbags)'],
      ['EKPM', 'Electronic fuel pump control module'],
      ['Headlight modules', 'LED and adaptive headlight driver modules'],
    ],
    requirements: [
      'BMW programming runs from a Windows laptop with ISTA. F- and G-series vehicles connect through an ENET cable or BMW ICOM interface; older chassis need the ICOM.',
      'A programming power supply is required. BMW sessions often run long and the battery voltage must stay steady for the whole flash.',
      'A replacement DME must match the vehicle\'s ISN with the CAS, FEM or BDC. A used DME usually needs cloning or an ISN transfer before it will start the engine.',
      'Coding uses the vehicle order (FA). Retrofits and changed equipment have to be added to the FA before coding.',
    ],
    photos: ['dme-install-this-one', 'bmw-x5-bay', 'fem-board-led', 'proof-ista-control-unit-tree',
      'dme-original-in-hand', 'bmw-x1-hood-battery-support', 'fem-board-open', 'bmw-cluster',
      'dme-donor-jumpers', 'fem-mcu-chip', 'dme-donor-on-bench', 'fem-eeprom-chip',
      'dme-label-used-replacement', 'fem-board-full', 'dme-marked-ok', 'fem-mcu-eeprom',
      'dme-on-bench-mat', 'fem-module-housing', 'dme-connectors-mat', 'bmw-ekpm-module',
      'adas-bmw-rear-camera-view'],
    frames: ['pre-ista', 'post-ista', 'prog-ista-final'],
    faqs: [
      { q: 'Can Kaizen program a replacement BMW module remotely?', a: 'In many cases, yes. Kaizen connects to the car through your ENET cable, ICOM or a supported Autel tablet and programs and codes the new unit with ISTA. Whether a specific module can be done remotely depends on the chassis, the module and the interface, so send the VIN and the module first.' },
      { q: 'Can a used BMW DME be cloned?', a: 'Often, yes. A used DME carries another car\'s VIN and ISN. Kaizen can clone the original DME\'s data into the used unit on the bench so it matches your car. If the original DME is damaged beyond reading, other options depend on the DME type.' },
      { q: 'Do you repair or clone BMW FEM and BDC modules?', a: 'Kaizen clones and programs FEM and BDC units, including board-level reads when the module will not communicate. Send the module part number and what happened to it for a quote.' },
      { q: 'Do I need a dealer to code a BMW replacement part?', a: 'No. Coding with ISTA uses the car\'s vehicle order, and Kaizen does it remotely or on site in Washington.' },
    ],
    review: ['Confirm BMW key programming (CAS/FEM/BDC key learning) before adding it as a service.', 'Confirm MINI and Rolls-Royce pages: same ISTA platform, but no Kaizen photos yet.'],
  },

  'mercedes-benz': {
    updated: D,
    metaTitle: 'Mercedes-Benz Programming, SCN Coding & Module Cloning | Kaizen',
    metaDescription: 'Mercedes-Benz programming, SCN coding and diagnostics with XENTRY and DAS, module cloning and pre/post-repair scans. Remote nationwide, mobile in Washington.',
    h1: 'Mercedes-Benz programming, coding and diagnostics',
    lede: 'XENTRY and DAS programming, SCN coding, quick tests and module cloning.',
    overview: [
      'Kaizen diagnoses, programs and codes Mercedes-Benz control units with XENTRY Diagnosis, and with DAS for older models. Every job starts with a quick test of all control units, which also serves as the pre-repair scan.',
      'Many Mercedes-Benz replacement control units must be programmed and SCN coded online before they work. Kaizen handles that for independent shops and collision repair facilities, so the vehicle stays in your bay.',
      'Where a used engine, transmission or body control unit is the better repair, Kaizen can clone the original unit\'s data into it by mail.',
    ],
    platforms: [
      { name: 'XENTRY', d: 'Mercedes-Benz diagnosis, quick test, programming and SCN coding.' },
      { name: 'DAS', d: 'Mercedes-Benz diagnosis for older models.' },
    ],
    services: [...CORE, ...CLONE],
    notes: { coding: 'SCN coding and variant coding.' },
    modules: [
      ['ME / MED / CDI', 'Engine control units (gasoline and diesel)'],
      ['EGS / VGS', 'Transmission control (VGS on 7G-TRONIC and 9G-TRONIC)'],
      ['EIS / EZS', 'Electronic ignition switch (keys and immobilizer)'],
      ['ESL / ELV', 'Electric steering lock'],
      ['SAM', 'Signal acquisition and actuation modules (front, rear, driver)'],
      ['ZGW / CGW', 'Central gateway'],
      ['IC / KI', 'Instrument cluster'],
      ['MPC', 'Multifunction camera (driver assistance)'],
      ['DTR', 'Distronic radar sensors'],
      ['Headlamp control units', 'LED and multibeam headlamp modules'],
      ['ESP', 'Electronic stability program'],
      ['SRS', 'Airbag control unit'],
    ],
    requirements: [
      'Many replacement control units need online SCN coding. The session needs a stable wired internet connection at the vehicle.',
      'XENTRY sessions run from a Windows laptop with a supported Mercedes-Benz interface, or through a supported Autel tablet for many functions.',
      'A programming power supply is required for any flash.',
    ],
    photos: [],
    frames: ['pre-xentry'],
    faqs: [
      { q: 'Can Mercedes-Benz headlight modules be coded remotely?', a: 'Often, yes. Replacement headlamp control units usually need programming and SCN coding with XENTRY, which Kaizen can do remotely when your interface supports the model. Some models need extra steps such as headlamp basic settings. Send the VIN and the part number to confirm.' },
      { q: 'What is SCN coding?', a: 'SCN coding is Mercedes-Benz online coding. It writes the correct software and coding for the vehicle\'s equipment into a control unit, using the manufacturer\'s server. Many new control units will not work until they are SCN coded.' },
      { q: 'Can a used Mercedes-Benz control unit be reused?', a: 'Some can. Depending on the unit, Kaizen either clones the original unit\'s data into the used one by mail or programs it to the vehicle. Kaizen confirms which before you buy or ship anything.' },
    ],
    review: ['Only one Mercedes-Benz screenshot (XENTRY quick test) on file. Add job photos from ShopMonkey.', 'Confirm which Mercedes-Benz modules Kaizen has cloned (ME/EGS/EIS) before naming them in the cloning note.', 'Confirm Mercedes key programming before adding it.'],
  },

  toyota: {
    updated: D,
    metaTitle: 'Toyota Programming, Techstream & ADAS Calibration | Kaizen',
    metaDescription: 'Toyota ECU programming, calibration updates and Toyota Safety Sense calibrations with Techstream and GTS+, plus module cloning. Remote nationwide, mobile in WA.',
    h1: 'Toyota programming, calibration and diagnostics',
    lede: 'Techstream and GTS+ programming, Toyota Safety Sense calibrations and diagnostics.',
    overview: [
      'Kaizen programs, updates and diagnoses Toyota vehicles with Techstream and GTS+, Toyota\'s own service software. Kaizen\'s founder is a Toyota Master Diagnostic Technician.',
      'Independent shops use Kaizen for ECU and ECM calibration updates, replacement module setup and network diagnostics. Collision repair facilities use Kaizen for pre-repair and post-repair scans and, in Washington, Toyota Safety Sense camera and radar calibrations after windshield and bumper work.',
    ],
    platforms: [
      { name: 'Techstream', d: 'Toyota diagnosis, utilities, customization and calibration updates.' },
      { name: 'GTS+', d: 'Global Techstream Plus, for newer Toyota vehicle architectures.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { adas: 'Front camera and millimeter wave radar beam axis adjustment, blind spot monitor.' },
    modules: [
      ['ECM', 'Engine control module (often includes transmission control)'],
      ['TCM', 'Transmission control module, where separate'],
      ['Main body ECU', 'Body control (lighting, locks, network wake-up)'],
      ['Certification ECU', 'Smart key system'],
      ['ID code box', 'Immobilizer'],
      ['Skid control ECU', 'ABS and stability control'],
      ['EPS ECU', 'Electric power steering'],
      ['Airbag sensor assembly', 'SRS control'],
      ['Forward recognition camera', 'Toyota Safety Sense front camera'],
      ['Millimeter wave radar sensor', 'Toyota Safety Sense front radar'],
      ['Blind spot monitor sensors', 'Rear side radar'],
      ['Hybrid vehicle control ECU', 'Hybrid system control'],
    ],
    requirements: [
      'Calibration updates are matched to the ECU\'s current calibration ID. Kaizen checks the ID against Toyota\'s update list before flashing.',
      'Front camera and radar adjustments need a level floor and the correct targets. Techstream confirms each adjustment as complete.',
      'Newer Toyota models use GTS+ instead of Techstream. Kaizen confirms which one applies from the VIN.',
    ],
    photos: ['adas-clean-bay-4runner', 'adas-tacoma-calibration-frame', 'proof-techstream-beam-axis-complete', 'rav4-bay', 'sienna-hood-open-bay'],
    frames: ['prog-techstream'],
    faqs: [
      { q: 'Can Kaizen update a Toyota ECU calibration remotely?', a: 'Yes, in most cases. Kaizen connects through your J2534 device or supported Autel tablet, checks the current calibration ID and flashes the update with Toyota\'s software. Some updates only apply to certain calibration IDs.' },
      { q: 'Does a Toyota need radar or camera calibration after a windshield or bumper repair?', a: 'Often, yes. Toyota calls for front camera or radar beam axis adjustment after many windshield, bumper and structural repairs. Kaizen does these in Washington and confirms the result with Techstream.' },
      { q: 'Can a used Toyota ECM be used in another vehicle?', a: 'Sometimes. A used ECM may need to be cloned from the original or reprogrammed and have its immobilizer reset. Kaizen confirms which approach fits the part number before you buy it.' },
    ],
    review: ['Confirm Toyota key and smart key registration as a Washington service (listed).'],
    siblings: ['lexus'],
  },

  lexus: {
    updated: D,
    metaTitle: 'Lexus Programming, Smart Keys & ADAS Calibration | Kaizen',
    metaDescription: 'Lexus ECU programming, smart key registration and Lexus Safety System+ calibrations with Techstream and GTS+. Remote nationwide, mobile in Washington.',
    h1: 'Lexus programming, keys and calibration',
    lede: 'Techstream programming, smart keys and Lexus Safety System+ calibrations.',
    overview: [
      'Kaizen programs and diagnoses Lexus vehicles with Techstream and GTS+, the same Toyota software Lexus dealers use. Lexus uses Toyota control unit architecture, so calibration updates, module replacement and network diagnostics follow Toyota procedures.',
      'In Washington, Kaizen registers Lexus smart keys and calibrates the front camera and radar after collision and glass repairs. Pre-repair and post-repair scans are available remotely anywhere in the US.',
    ],
    platforms: [
      { name: 'Techstream', d: 'Diagnosis, calibration updates, customization and key registration.' },
      { name: 'GTS+', d: 'Global Techstream Plus, for newer Lexus architectures.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { keys: 'Smart key registration.' },
    modules: [
      ['ECM', 'Engine control module'],
      ['Main body ECU', 'Body control'],
      ['Certification ECU', 'Smart access and push-button start'],
      ['ID code box', 'Immobilizer'],
      ['Skid control ECU', 'ABS and stability control'],
      ['Air suspension ECU', 'Height control, where equipped'],
      ['Forward recognition camera', 'Lexus Safety System+ front camera'],
      ['Millimeter wave radar sensor', 'Lexus Safety System+ front radar'],
      ['Multi-display / navigation ECU', 'Infotainment'],
    ],
    requirements: [
      'Smart key registration needs every key the owner wants to keep, at the vehicle.',
      'Newer Lexus models use GTS+ instead of Techstream. Kaizen confirms which one applies from the VIN.',
      'A programming power supply is required for calibration updates.',
    ],
    photos: ['lexus-ls-bay', 'key-smart-fob', 'key-lexus-smart-fob'],
    frames: [],
    faqs: [
      { q: 'Can Kaizen program a new Lexus smart key?', a: 'Yes, in Washington State. Kaizen registers smart keys at your shop or at the Lynnwood center. Bring every key the owner wants to keep working.' },
      { q: 'Is Lexus programming the same as Toyota?', a: 'Lexus uses Toyota\'s software (Techstream and GTS+) and very similar control units, so most procedures are the same.' },
    ],
    review: ['Lexus is included in the published cloning list via Toyota. Confirm Lexus cloning jobs.'],
    siblings: ['toyota'],
  },

  ford: {
    updated: D,
    metaTitle: 'Ford Module Programming with FDRS & FJDS | Kaizen Automotive',
    metaDescription: 'Ford PCM, TCM, BCM and SYNC programming with FDRS and FJDS, PMI and transmission characterization, module cloning and PATS keys. Remote nationwide.',
    h1: 'Ford module programming with FDRS and FJDS',
    lede: 'FDRS and FJDS programming, module installation, transmission characterization and keys.',
    overview: [
      'Kaizen programs and configures Ford control modules with FDRS, FJDS and, on older vehicles, IDS. That covers programmable module installation (PMI), software updates, as-built configuration and transmission characterization, on trucks, vans, SUVs and electrified models.',
      'Independent shops send Kaizen the jobs that need Ford\'s own software: a new or used PCM, TCM or BCM, a SYNC (APIM) update, or a LIN module that will not initialize. Collision repair facilities use Kaizen for self-test scans before and after the repair and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [
      { name: 'FDRS', d: 'Ford Diagnostic and Repair System, for most current Ford and Lincoln vehicles.' },
      { name: 'FJDS', d: 'Ford J2534 Diagnostic Software, for programming through a J2534 device.' },
      { name: 'IDS', d: 'Integrated Diagnostic System, for older models.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: {
      'replacement-init': 'Programmable module installation (PMI) and LIN new module initialization.',
      'software-updates': 'Module software updates, including SYNC (APIM).',
      keys: 'PATS key programming.',
    },
    modules: [
      ['PCM', 'Powertrain control module'],
      ['TCM', 'Transmission control module (10R80 and other transmissions need characterization)'],
      ['BCM', 'Body control module'],
      ['IPC', 'Instrument panel cluster'],
      ['APIM', 'SYNC infotainment module'],
      ['GWM', 'Gateway module'],
      ['ABS', 'Anti-lock brake module'],
      ['PSCM', 'Power steering control module'],
      ['IPMA', 'Image processing module A (front camera)'],
      ['CCM', 'Cruise control module (front radar)'],
      ['RCM', 'Restraints control module'],
      ['SCCM', 'Steering column control module'],
      ['BECM / SOBDM', 'Battery energy control and secondary on-board diagnostic module (electrified models)'],
    ],
    requirements: [
      'Remote Ford programming runs on a Windows laptop with FDRS or FJDS and a Ford-supported interface (Ford VCM or a supported J2534 device), or through a supported Autel tablet for many jobs.',
      'Stable wired internet and a programming power supply are required. Electrified models also need the 12 V system supported for the whole session.',
      'A replacement TCM or transmission needs transmission characterization (strategy and IDN) loaded to match the transmission.',
      'Many modules need as-built data from Ford during installation, so the VIN must be correct and readable.',
    ],
    photos: ['programming-lightning-bay', 'proof-fdrs-lin-init-complete', 'transit-van-lift', 'proof-fjds-transmission-characterization',
      'ford-escape-bay', 'diag-fjds-bcm-codes', 'ford-f150-grille-off', 'ford-sync-update',
      'ford-cluster-after-programming', 'diag-fdrs-coolant-learn', 'transmission-valve-body-code', 'proof-autel-smart-key-added',
      'diag-autel-ford-system-scan'],
    frames: ['prog-fdrs', 'pre-fdrs-mache', 'post-fdrs-mache'],
    faqs: [
      { q: 'What equipment is required for remote Ford FDRS programming?', a: 'A Windows laptop at the vehicle with a Ford-supported interface (a Ford VCM or a J2534 device Ford supports), stable wired internet and a programming power supply. A supported Autel tablet with Remote Expert also works for many Ford jobs. Send the VIN and module to confirm which setup the job needs.' },
      { q: 'Can Kaizen program a used Ford PCM or BCM?', a: 'Often, yes. Depending on the module, Kaizen either programs it as a new installation with FDRS or clones the original module\'s data into it. Kaizen confirms which before you buy or ship anything.' },
      { q: 'Does a replacement Ford transmission or TCM need programming?', a: 'Usually, yes. Ford transmissions such as the 10R80 need their characterization data loaded into the TCM, and the TCM needs the correct strategy. Kaizen handles both remotely.' },
      { q: 'Can Kaizen update SYNC?', a: 'Yes. APIM (SYNC) software updates and reprogramming are done with Ford\'s software, remotely or on site in Washington.' },
    ],
    review: ['Confirm Lincoln and Mercury pages: same Ford software, no Kaizen photos yet.'],
  },

  chevrolet: {
    updated: D,
    metaTitle: 'Chevrolet ECM, TCM & BCM Programming with SPS2 | Kaizen',
    metaDescription: 'Chevrolet Silverado, Tahoe and passenger car module programming with GM Techline Connect, SPS2 and GDS2, plus module cloning. Remote nationwide, mobile in WA.',
    h1: 'Chevrolet module programming and diagnostics',
    lede: 'Techline Connect and SPS2 programming, GDS2 diagnostics and module cloning.',
    overview: [
      'Kaizen programs and sets up Chevrolet control modules with GM Techline Connect and SPS2, and diagnoses them with GDS2 (Tech 2 on older models). That covers ECM, TCM, BCM, brake, steering and body modules on Silverado and Tahoe trucks as well as cars and crossovers.',
      'Independent shops use Kaizen when a GM job needs factory programming or a setup procedure after a part is replaced. Collision repair facilities use Kaizen for pre-repair and post-repair scans and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [
      { name: 'Techline Connect / SPS2', d: 'GM service programming: module programming, setup and security procedures.' },
      { name: 'GDS2', d: 'GM diagnostics for current models.' },
      { name: 'Tech 2', d: 'GM diagnostics for older models.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { 'replacement-init': 'SPS programming plus setup and learn procedures after replacement.' },
    modules: [
      ['ECM (K20)', 'Engine control module'],
      ['TCM (K71)', 'Transmission control module'],
      ['BCM (K9)', 'Body control module'],
      ['EBCM (K17)', 'Electronic brake control module'],
      ['IPC (P16)', 'Instrument panel cluster'],
      ['SDGM (K56)', 'Serial data gateway module'],
      ['SDM (K36)', 'Inflatable restraint sensing and diagnostic module'],
      ['Power steering control module', 'Electric power steering'],
      ['Radio / infotainment', 'Infotainment and display modules'],
      ['Front view camera module', 'Driver assistance camera'],
    ],
    requirements: [
      'GM SPS2 programming works through a J2534 device, the GM MDI 2 or a supported Autel tablet, with stable wired internet.',
      'Many replacements need a setup or learn procedure after programming (for example theft deterrent relearn or transmission adaptive learn).',
      'A programming power supply is required.',
    ],
    photos: ['chevy-tahoe-bay', 'proof-techline-sps-complete', 'silverado-hood-bay', 'gm-cluster-after-tcm',
      'chevy-silverado-hd-bay', 'gm-ecm-in-truck', 'diag-gm-tech2-dtc', 'gm-cluster-programmed'],
    frames: [],
    faqs: [
      { q: 'Can Kaizen program a Chevrolet ECM or TCM remotely?', a: 'Yes, for most models. Kaizen runs GM\'s SPS2 programming through your J2534 device or supported Autel tablet. Some newer vehicles need extra security steps, so send the VIN first.' },
      { q: 'Can a used GM module be reused?', a: 'Often, yes. Some GM modules can be programmed as new with SPS2. Others need the original module\'s data cloned into them. Kaizen confirms which before you buy or ship anything.' },
      { q: 'Does a new GM module need a relearn after programming?', a: 'Often, yes. Many GM modules need a setup or learn procedure after programming. Kaizen runs those in the same session.' },
    ],
    review: ['Cadillac, Buick, Pontiac, Saturn, Hummer and Oldsmobile pages wait for Kaizen photos.'],
    siblings: ['gmc'],
  },

  gmc: {
    updated: D,
    metaTitle: 'GMC Sierra, Yukon & Duramax Module Programming | Kaizen',
    metaDescription: 'GMC Sierra, Yukon and Duramax ECM and TCM programming with GM Techline Connect and SPS2, GDS2 diagnostics and keys. Remote nationwide, mobile in Washington.',
    h1: 'GMC module programming and diagnostics',
    lede: 'Sierra, Yukon and Duramax programming with GM Techline Connect and SPS2.',
    overview: [
      'Kaizen programs GMC trucks and SUVs with GM Techline Connect and SPS2 and diagnoses them with GDS2. Duramax ECM and TCM work, transmission programming and body module replacement are common jobs, done remotely or on site in Washington.',
      'Independent shops and fleets use Kaizen to program a replacement module without a dealer visit. Collision repair facilities use Kaizen for pre-repair and post-repair scans and, in Washington, for camera and radar calibrations on Sierra and Yukon models.',
    ],
    platforms: [
      { name: 'Techline Connect / SPS2', d: 'GM service programming and setup procedures.' },
      { name: 'GDS2', d: 'GM diagnostics.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { keys: 'Key learning on GM trucks.' },
    modules: [
      ['ECM (K20)', 'Engine control module, including Duramax diesel'],
      ['TCM (K71)', 'Transmission control module (Allison and GM automatics)'],
      ['BCM (K9)', 'Body control module'],
      ['EBCM (K17)', 'Electronic brake control module'],
      ['SDGM (K56)', 'Serial data gateway module'],
      ['Trailer brake module', 'Integrated trailer brake control'],
      ['Transfer case control module', '4WD control'],
      ['IPC (P16)', 'Instrument panel cluster'],
    ],
    requirements: [
      'GM SPS2 programming works through a J2534 device, the GM MDI 2 or a supported Autel tablet, with stable wired internet.',
      'Diesel and transmission modules often need learn procedures after programming. Kaizen runs them in the same session.',
      'A programming power supply is required, especially on trucks with high electrical load.',
    ],
    photos: ['gmc-duramax-onsite', 'gm-tcm-in-hand', 'gmc-yukon-bay', 'proof-autel-gm-key-learning'],
    frames: [],
    faqs: [
      { q: 'Can Kaizen program a Duramax ECM or TCM on site?', a: 'Yes, in Washington State Kaizen programs Duramax ECM and TCM units at your shop or lot. Remote programming is available nationwide through your J2534 device or supported Autel tablet.' },
      { q: 'Is GMC programming the same as Chevrolet?', a: 'GMC and Chevrolet use the same GM software and very similar modules, so most procedures are shared.' },
    ],
    review: [],
    siblings: ['chevrolet'],
  },

  ram: {
    updated: D,
    metaTitle: 'Ram 1500, HD & ProMaster Programming with wiTECH | Kaizen',
    metaDescription: 'Ram 1500, heavy duty and ProMaster module programming, configuration and scans with Stellantis wiTECH 2.0, plus module cloning. Remote nationwide, mobile in WA.',
    h1: 'Ram programming, configuration and scans',
    lede: 'wiTECH 2.0 programming, vehicle configuration and scan reports for Ram trucks and vans.',
    overview: [
      'Kaizen programs, configures and scans Ram trucks and ProMaster vans with Stellantis wiTECH 2.0. That covers flash updates, replacement module programming, proxi (vehicle configuration) alignment and network topology checks.',
      'Independent shops and fleets use Kaizen for PCM, TCM and body module programming. Collision repair facilities use Kaizen\'s wiTECH vehicle scan reports before and after the repair and, in Washington, camera and radar calibrations.',
    ],
    platforms: [{ name: 'wiTECH 2.0', d: 'Stellantis diagnosis, flash programming, vehicle configuration and scan reports.' }],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { coding: 'Proxi alignment and vehicle configuration restore.', scans: 'wiTECH vehicle scan reports and network topology.' },
    modules: [
      ['PCM', 'Powertrain control module'],
      ['TCM', 'Transmission control module'],
      ['BCM', 'Body control module'],
      ['IPC', 'Instrument panel cluster'],
      ['RFHub', 'Radio frequency hub (keys and keyless entry)'],
      ['SGW', 'Security gateway module'],
      ['ABS', 'Anti-lock brake module'],
      ['EPS', 'Electric power steering'],
      ['ORC', 'Occupant restraint controller'],
      ['Forward facing camera', 'Driver assistance camera'],
      ['Radio', 'Uconnect head unit'],
    ],
    requirements: [
      'Vehicles with a security gateway (SGW) need authorized access for programming and many write functions.',
      'Replacement modules often need proxi alignment so every module agrees on the vehicle configuration.',
      'A programming power supply and stable wired internet are required.',
    ],
    photos: ['ram-1500-onsite', 'ram-cluster-after-programming'],
    frames: ['post-witech-ram-topology', 'post-witech-ram', 'pre-witech-promaster', 'post-witech-promaster'],
    faqs: [
      { q: 'Can Kaizen program a Ram module through the security gateway?', a: 'Yes. Kaizen programs Ram modules with wiTECH 2.0, which includes authorized access through the security gateway. The exact steps depend on the model year.' },
      { q: 'What is a wiTECH vehicle scan report?', a: 'A wiTECH vehicle scan report lists every module, its part and flash numbers and its trouble codes. Kaizen provides one before and after the repair.' },
    ],
    review: ['Confirm whether Kaizen holds AutoAuth or wiTECH SGW access in its own name (wording above stays general).'],
    siblings: ['jeep'],
  },

  jeep: {
    updated: D,
    metaTitle: 'Jeep Module Programming & wiTECH Scans | Kaizen Automotive',
    metaDescription: 'Jeep Wrangler, Grand Cherokee and Renegade module programming, configuration and scan reports with Stellantis wiTECH 2.0. Remote nationwide, mobile in Washington.',
    h1: 'Jeep programming, configuration and scans',
    lede: 'wiTECH 2.0 programming, configuration and scan reports for Jeep vehicles.',
    overview: [
      'Kaizen programs and configures Jeep control modules with Stellantis wiTECH 2.0, from Wrangler body modules to Renegade powertrain updates. Every job can include a wiTECH vehicle scan report before and after the work.',
      'Independent shops use Kaizen for replacement module programming and configuration. Collision repair facilities use Kaizen for documented pre-repair and post-repair scans and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [{ name: 'wiTECH 2.0', d: 'Stellantis diagnosis, flash programming, vehicle configuration and scan reports.' }],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { scans: 'wiTECH vehicle scan reports before and after the repair.' },
    modules: [
      ['PCM', 'Powertrain control module'],
      ['TCM', 'Transmission control module'],
      ['BCM', 'Body control module'],
      ['TIPM', 'Totally integrated power module (older models)'],
      ['RFHub', 'Radio frequency hub (keys and keyless entry)'],
      ['SGW', 'Security gateway module'],
      ['IPC', 'Instrument panel cluster'],
      ['ORC', 'Occupant restraint controller'],
      ['Forward facing camera', 'Driver assistance camera'],
      ['Radio', 'Uconnect head unit'],
    ],
    requirements: [
      'Vehicles with a security gateway (SGW) need authorized access for programming and many write functions.',
      'Replacement modules often need proxi alignment to match the vehicle configuration.',
      'A programming power supply and stable wired internet are required.',
    ],
    photos: ['jeep-wrangler-bay', 'jeep-battery-support'],
    frames: ['pre-witech-jeep', 'post-witech-jeep'],
    faqs: [
      { q: 'Can Kaizen program a replacement Jeep BCM or PCM remotely?', a: 'Yes, for most models. Kaizen programs and configures the module with wiTECH 2.0 through a supported interface. Send the VIN and module to confirm.' },
      { q: 'Do I need proxi alignment after replacing a Jeep module?', a: 'Often, yes. Proxi alignment updates the vehicle configuration stored in each module so they agree. Kaizen runs it with the programming.' },
    ],
    review: [],
    siblings: ['ram'],
  },

  honda: {
    updated: D,
    metaTitle: 'Honda Programming & Honda Sensing Calibration | Kaizen',
    metaDescription: 'Honda PCM programming and updates with i-HDS, module replacement, Honda Sensing camera and radar calibration and cloning. Remote nationwide, mobile in WA.',
    h1: 'Honda programming and Honda Sensing calibration',
    lede: 'i-HDS programming, module setup and Honda Sensing calibrations.',
    overview: [
      'Kaizen programs and diagnoses Honda vehicles with i-HDS, Honda\'s own diagnostic system. That covers PCM updates, replacement module setup, immobilizer registration steps and network diagnostics.',
      'Collision repair facilities use Kaizen for pre-repair and post-repair scans and, in Washington, for Honda Sensing camera and radar aiming after windshield, bumper and structural repairs, confirmed with a road test.',
    ],
    platforms: [{ name: 'i-HDS', d: 'Honda diagnostic system: diagnosis, programming, aiming and setup procedures.' }],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { adas: 'Honda Sensing camera and radar aiming, then a road test.' },
    modules: [
      ['PCM / ECM', 'Powertrain control module'],
      ['TCM', 'Transmission control module, where separate'],
      ['MICU', 'Multiplex integrated control unit (body control)'],
      ['Immobilizer / keyless unit', 'Keys and push-button start'],
      ['VSA modulator-control unit', 'ABS and stability control'],
      ['EPS', 'Electric power steering'],
      ['SRS unit', 'Airbag control'],
      ['Multipurpose camera unit', 'Honda Sensing front camera'],
      ['Millimeter wave radar', 'Honda Sensing front radar'],
      ['Gauge control module', 'Instrument cluster'],
    ],
    requirements: [
      'Honda programming runs on a Windows laptop with i-HDS and a supported interface, or through a supported Autel tablet for many functions.',
      'Camera and radar aiming need a level floor and Honda\'s target setup, followed by a road test.',
      'A programming power supply is required.',
    ],
    photos: ['programming-crv-bay', 'adas-crv-collision-bay', 'adas-road-test-crv'],
    frames: [],
    faqs: [
      { q: 'Does a Honda need Honda Sensing calibration after a windshield replacement?', a: 'Usually, yes. Honda calls for camera aiming after windshield replacement and many front-end repairs. Kaizen does it in Washington and road-tests the vehicle afterward.' },
      { q: 'Can Kaizen update a Honda PCM remotely?', a: 'Yes, for most models, through your J2534 device or supported Autel tablet with Honda\'s software.' },
    ],
    review: [],
    siblings: ['acura'],
  },

  acura: {
    updated: D,
    metaTitle: 'Acura Programming, Keys & AcuraWatch Calibration | Kaizen',
    metaDescription: 'Acura module programming and diagnostics with i-HDS, key programming, AcuraWatch camera and radar calibration and circuit testing. Remote nationwide, mobile in WA.',
    h1: 'Acura programming, keys and diagnostics',
    lede: 'i-HDS programming, key programming and circuit-level diagnostics for Acura.',
    overview: [
      'Kaizen programs and diagnoses Acura vehicles with i-HDS, the Honda system Acura dealers use. Acura shares Honda control unit architecture, so PCM updates, module setup and immobilizer steps follow Honda procedures.',
      'In Washington, Kaizen programs Acura keys, calibrates AcuraWatch cameras and radar and traces electrical faults down to the circuit with breakout boxes and meters. Scans and programming are available remotely anywhere in the US.',
    ],
    platforms: [{ name: 'i-HDS', d: 'Honda and Acura diagnosis, programming and setup procedures.' }],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { keys: 'Flip and smart key programming.', electrical: 'Breakout box and pin-level circuit testing.' },
    modules: [
      ['PCM / ECM', 'Powertrain control module'],
      ['MICU', 'Multiplex integrated control unit (body control)'],
      ['Immobilizer / keyless unit', 'Keys and push-button start'],
      ['VSA modulator-control unit', 'ABS and stability control'],
      ['SH-AWD control unit', 'All-wheel drive control, where equipped'],
      ['Multipurpose camera unit', 'AcuraWatch front camera'],
      ['Millimeter wave radar', 'AcuraWatch front radar'],
      ['Audio / display unit', 'Infotainment'],
    ],
    requirements: [
      'Key programming needs every key the owner wants to keep, at the vehicle.',
      'Camera and radar aiming need a level floor and the manufacturer\'s target setup.',
      'A programming power supply is required for any flash.',
    ],
    photos: ['acura-rdx-bay', 'key-acura-flip', 'diag-breakout-box-acura'],
    frames: [],
    faqs: [
      { q: 'Is Acura programming the same as Honda?', a: 'Acura uses Honda\'s i-HDS software and very similar control units, so most procedures are shared.' },
      { q: 'Can Kaizen program an Acura key?', a: 'Yes, in Washington State, at your shop or the Lynnwood center.' },
    ],
    review: ['Acura is included in cloning via Honda. Confirm Acura cloning jobs.'],
    siblings: ['honda'],
  },

  nissan: {
    updated: D,
    metaTitle: 'Nissan ECM & CVT Programming with CONSULT | Kaizen',
    metaDescription: 'Nissan ECM and TCM reprogramming, CVT calibration data and BCM configuration with CONSULT-III plus and CONSULT 4, plus module cloning. Remote nationwide, mobile WA.',
    h1: 'Nissan programming and configuration',
    lede: 'CONSULT reprogramming, CVT calibration data and module configuration.',
    overview: [
      'Kaizen reprograms and configures Nissan control units with CONSULT-III plus and CONSULT 4, Nissan\'s own software. Common jobs are ECM reprogramming, transmission control module replacement with its calibration data, and BCM configuration after a body module is replaced.',
      'CONSULT checks vehicle conditions before each reprogramming step and confirms each write, so the result is documented. Collision repair facilities use Kaizen for scans before and after the repair and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [
      { name: 'CONSULT-III plus', d: 'Nissan diagnosis, reprogramming and configuration.' },
      { name: 'CONSULT 4', d: 'Nissan diagnosis and reprogramming for newer models.' },
    ],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { 'replacement-init': 'TCM replacement with calibration data write; BCM configuration write.' },
    modules: [
      ['ECM', 'Engine control module'],
      ['TCM', 'Transmission control module (CVT calibration data)'],
      ['BCM', 'Body control module (also Intelligent Key on many models)'],
      ['IPDM E/R', 'Intelligent power distribution module, engine room'],
      ['ABS actuator and electric unit', 'Brakes and stability control'],
      ['EPS control unit', 'Electric power steering'],
      ['AV control unit', 'Audio, navigation and display'],
      ['ADAS control unit', 'Driver assistance'],
      ['Distance sensor / side radar', 'Radar sensors'],
    ],
    requirements: [
      'A replacement CVT or TCM needs the matching calibration data written to the TCM. Kaizen reads and saves the original data first when possible.',
      'A replacement BCM needs its configuration written to match the vehicle.',
      'A programming power supply is required. CONSULT checks battery voltage before it will reprogram.',
    ],
    photos: ['programming-sentra-bay', 'proof-consult-vehicle-condition', 'nissan-pathfinder-bay', 'proof-consult-write-configuration', 'proof-consult-calibration-saved'],
    frames: ['prog-consult'],
    faqs: [
      { q: 'Does a replacement Nissan CVT need programming?', a: 'Usually, yes. The TCM needs the calibration data that matches the transmission. Kaizen writes it with CONSULT, remotely or on site in Washington.' },
      { q: 'Can Kaizen configure a replacement Nissan BCM?', a: 'Yes. Kaizen writes the vehicle configuration to the new BCM with CONSULT and checks the related functions afterward.' },
    ],
    review: ['Infiniti page waits for Kaizen photos (same CONSULT software).'],
  },

  hyundai: {
    updated: D,
    metaTitle: 'Hyundai Programming & Transmission Learning with GDS | Kaizen',
    metaDescription: 'Hyundai ECM and TCM programming, transmission learning and module setup with Hyundai GDS, plus cloning and diagnostics. Remote nationwide, mobile in Washington.',
    h1: 'Hyundai programming and diagnostics',
    lede: 'GDS programming, transmission learning and module setup.',
    overview: [
      'Kaizen programs and diagnoses Hyundai vehicles with GDS, Hyundai\'s own diagnostic software. That covers ECM and TCM software updates, replacement module setup and learning procedures such as transmission learning.',
      'Independent shops use Kaizen when a Hyundai job needs factory software. Collision repair facilities use Kaizen for scans before and after the repair and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [{ name: 'GDS', d: 'Hyundai Global Diagnostic System: diagnosis, ECU upgrade and procedures.' }],
    services: [...CORE, ...CLONE, 'keys'],
    notes: { 'replacement-init': 'Module setup and learning procedures (for example transmission learning).' },
    modules: [
      ['ECM', 'Engine control module'],
      ['TCM', 'Transmission control module'],
      ['BCM / IBU', 'Body control module or integrated body unit'],
      ['SMK', 'Smart key unit'],
      ['ESC', 'Electronic stability control'],
      ['MDPS', 'Motor-driven power steering'],
      ['SRSCM', 'Airbag control module'],
      ['Front view camera', 'Lane keeping and forward collision camera'],
      ['Front radar', 'Smart cruise control radar'],
    ],
    requirements: [
      'ECU upgrades are matched to the current software version from the VIN.',
      'Some procedures, such as transmission learning, need the vehicle driven or held at specific conditions.',
      'A programming power supply is required.',
    ],
    photos: ['hyundai-azera-kaizen-bay', 'proof-hyundai-gds-learning'],
    frames: [],
    faqs: [
      { q: 'Does a Hyundai need transmission learning after a TCM or transmission replacement?', a: 'Usually, yes. Kaizen runs the learning procedure with GDS after the replacement or software update.' },
      { q: 'Can Kaizen program a Hyundai ECM remotely?', a: 'Yes, for most models, through your J2534 device or supported Autel tablet.' },
    ],
    review: ['Kia and Genesis pages wait for more Kaizen photos (KDS / GDS).'],
  },

  audi: {
    updated: D,
    metaTitle: 'Audi Programming, Coding & Component Protection | Kaizen',
    metaDescription: 'Audi programming, coding, basic settings and driver assistance calibration with ODIS, plus module cloning and DTC scans. Remote nationwide, mobile in Washington.',
    h1: 'Audi programming, coding and calibration',
    lede: 'ODIS programming, coding, basic settings and driver assistance calibration.',
    overview: [
      'Kaizen programs, codes and diagnoses Audi vehicles with ODIS, the Volkswagen Group\'s own service software. That covers software updates, control module replacement and coding, guided functions, basic settings and radar and camera calibrations.',
      'Collision repair facilities use Kaizen for DTC memory reports before and after the repair and, in Washington, for adaptive cruise, pre sense and lane assist calibrations. Independent shops use Kaizen for replacement modules that need coding or online steps.',
    ],
    platforms: [{ name: 'ODIS', d: 'Volkswagen Group diagnosis, guided functions, programming and coding.' }],
    services: [...CORE, ...CLONE],
    notes: { adas: 'Adaptive cruise radar, front camera and lane change assist calibration.' },
    modules: [
      ['01 Engine electronics', 'Engine control module'],
      ['02 Transmission electronics', 'Transmission control module'],
      ['03 Brake electronics', 'ABS and stability control'],
      ['09 Central electrics', 'Body control module (BCM)'],
      ['13 Distance regulation', 'Adaptive cruise radar'],
      ['15 Airbag', 'Airbag control module'],
      ['17 Dash panel insert', 'Instrument cluster'],
      ['19 Data bus diagnostic interface', 'Gateway'],
      ['3C Lane change assistant', 'Rear radar'],
      ['A5 Driver assistance systems front camera', 'Front camera'],
      ['5F Information electronics', 'MMI infotainment'],
    ],
    requirements: [
      'Replacement control modules often need online coding and component protection removal through the manufacturer\'s server.',
      'Radar and camera calibrations need a level floor and the manufacturer\'s target setup.',
      'A programming power supply is required for any flash.',
    ],
    photos: ['audi-q7-hood-open', 'adas-presense-warning', 'audi-q7-battery-support', 'adas-cruise-warning'],
    frames: ['pre-odis-tt', 'post-odis-tt', 'pre-odis-q5', 'prog-odis'],
    faqs: [
      { q: 'Can Kaizen code a replacement Audi module remotely?', a: 'Often, yes. Kaizen codes and adapts replacement modules with ODIS through a supported interface. Modules under component protection need online steps, so send the VIN and the module first.' },
      { q: 'Why does my Audi show pre sense or adaptive cruise unavailable after a repair?', a: 'Often the radar or camera needs calibration, or a fault is stored after a repair. Kaizen scans the car, repairs the cause and calibrates the system in Washington.' },
    ],
    review: ['Confirm component protection wording (Kaizen access to VW Group online functions).', 'Volkswagen and Bentley pages wait for more Kaizen photos.'],
  },

  porsche: {
    updated: D,
    metaTitle: 'Porsche PIWIS Programming, Coding & Radar Calibration | Kaizen',
    metaDescription: 'Porsche programming, control unit coding, component protection and radar and ACC calibration with PIWIS, Taycan included. Remote nationwide, mobile in WA.',
    h1: 'Porsche programming, coding and calibration',
    lede: 'PIWIS programming, coding, component protection and radar calibration.',
    overview: [
      'Kaizen programs, codes and calibrates Porsche vehicles with PIWIS, Porsche\'s own diagnostic system. Work on file includes control unit programming campaigns, coding, component protection commissioning, ACC distance sensor calibration and lane change radar calibration, including Taycan.',
      'Collision repair facilities use Kaizen for fault memory reports before the repair, control unit integration tests after it and, in Washington, the radar calibrations Porsche requires after bumper and body repairs.',
    ],
    platforms: [{ name: 'PIWIS', d: 'Porsche diagnosis, programming, coding and calibration.' }],
    services: [...CORE],
    notes: {
      coding: 'Control unit coding and component protection commissioning.',
      adas: 'Front corner radar, rear lane change radar and ACC distance sensor calibration.',
      scans: 'Fault memory before, control unit integration test after.',
    },
    modules: [
      ['DME', 'Engine control (Digital Motor Electronics)'],
      ['PDK', 'Transmission control'],
      ['Gateway', 'Central gateway'],
      ['Front / rear end electronics', 'Body control modules'],
      ['PCM', 'Porsche Communication Management (infotainment)'],
      ['ACC', 'Adaptive cruise distance sensor'],
      ['Lane change assist', 'Rear side radar (master and slave)'],
      ['Front camera', 'Lane keeping and traffic sign recognition'],
      ['PSM', 'Porsche Stability Management'],
      ['PASM', 'Active suspension management'],
      ['HV system modules', 'High-voltage battery and charging on Taycan'],
    ],
    requirements: [
      'Replacement control units often need component protection commissioned online before they work.',
      'Radar calibrations need the manufacturer\'s alignment setup and a level floor.',
      'A programming power supply is required. Taycan sessions also need the 12 V system supported.',
    ],
    photos: ['proof-piwis-radar-programming-campaign', 'proof-piwis-component-protection', 'proof-piwis-coding-complete', 'proof-piwis-acc-calibrated', 'proof-piwis-front-radar-calibrated', 'proof-piwis-rear-radar-calibrated'],
    frames: ['pre-piwis-taycan', 'post-piwis-taycan', 'prog-piwis'],
    faqs: [
      { q: 'Can Kaizen commission component protection on a Porsche?', a: 'Yes. Kaizen has commissioned component protection on replacement Porsche control units with PIWIS. The online steps depend on the model and module, so send the VIN and the part first.' },
      { q: 'Does a Porsche need radar calibration after a bumper repair?', a: 'Often, yes. Front corner radar, lane change radar and ACC sensors usually need calibration after bumper or body work. Kaizen calibrates them in Washington with PIWIS.' },
      { q: 'Do you work on the Taycan?', a: 'Yes. Kaizen scans, programs and calibrates Taycan models with PIWIS.' },
    ],
    review: ['Porsche is not on the published cloning list, so cloning, used-module and bench work are left off. Add them if Kaizen does them.', 'Confirm Porsche key programming before adding it.'],
  },

  'land-rover': {
    updated: D,
    metaTitle: 'Land Rover Programming & Diagnostics with TOPIx | Kaizen',
    metaDescription: 'Land Rover and Range Rover module programming, configuration and network diagnostics with JLR TOPIx and SDD. Remote nationwide, mobile in Washington.',
    h1: 'Land Rover programming and diagnostics',
    lede: 'TOPIx programming, configuration and network diagnostics for Land Rover and Range Rover.',
    overview: [
      'Kaizen programs and diagnoses Land Rover and Range Rover vehicles with JLR TOPIx, and SDD on older models. A TOPIx session starts by reading every module, so you see which modules respond before any programming begins.',
      'Independent shops use Kaizen for software updates, replacement module programming and the car configuration file (CCF) updates JLR modules depend on. Collision repair facilities use Kaizen for scans before and after the repair and, in Washington, for camera and radar calibrations.',
    ],
    platforms: [
      { name: 'TOPIx', d: 'JLR diagnosis and programming (TOPIx Cloud) for current models.' },
      { name: 'SDD', d: 'JLR Symptom Driven Diagnostics for older models.' },
    ],
    services: [...CORE],
    notes: { network: 'Module response checks across the vehicle networks.' },
    modules: [
      ['ECM', 'Engine control module'],
      ['TCM', 'Transmission control module'],
      ['BCM / GWM', 'Body control module and gateway'],
      ['IPC', 'Instrument panel cluster'],
      ['IMC', 'Infotainment master controller'],
      ['RFA', 'Remote function actuator (keyless entry)'],
      ['ABS', 'Anti-lock brakes and stability control'],
      ['Air suspension module', 'Height and suspension control'],
      ['Image processing module', 'Front camera and driver assistance'],
    ],
    requirements: [
      'JLR programming needs stable wired internet for the whole session; TOPIx downloads software as it runs.',
      'Replacement modules often need the car configuration file (CCF) written to match the vehicle.',
      'A programming power supply is required. JLR sessions can be long.',
    ],
    photos: ['range-rover-velar-bay', 'proof-topix-modules-responded', 'range-rover-cluster'],
    frames: [],
    faqs: [
      { q: 'Can Kaizen program a Range Rover module remotely?', a: 'Often, yes. Kaizen programs with TOPIx through a supported interface and stable wired internet. Send the VIN and module to confirm.' },
      { q: 'What is the car configuration file?', a: 'The car configuration file (CCF) describes the vehicle\'s equipment. Replacement JLR modules read it to know how to behave, so it has to be correct before and after programming.' },
    ],
    review: ['Land Rover and Jaguar are not on the published cloning list, so cloning is left off. Jaguar page waits for Kaizen photos.'],
  },

  tesla: {
    updated: D,
    metaTitle: 'Tesla Toolbox 3 Programming, Diagnostics & HV Shutoff | Kaizen',
    metaDescription: 'Tesla software reinstall, module replacement setup and diagnostics with Tesla Toolbox 3, plus high-voltage shutoff for collision repair. Remote nationwide, WA mobile.',
    h1: 'Tesla programming and diagnostics',
    lede: 'Toolbox 3 software reinstall, module setup, diagnostics and high-voltage shutoff.',
    overview: [
      'Kaizen services Tesla vehicles with Tesla Toolbox 3, Tesla\'s own service software. That covers software reinstalls, setup after a controller is replaced, alert review in service mode and network diagnostics.',
      'Collision repair facilities in Washington use Kaizen to make the vehicle safe before work, using Tesla\'s high-voltage shutoff procedures, and to clear alerts and reinstall software after the repair. Independent shops use Kaizen for diagnostics and software work without a service center appointment.',
    ],
    platforms: [{ name: 'Toolbox 3', d: 'Tesla service software: diagnostics, software reinstall, routines and service mode.' }],
    services: ['oem-programming', 'software-updates', 'replacement-init', 'scans', 'electrical', 'network', 'recovery'],
    notes: {
      'software-updates': 'Software reinstall and redeploy.',
      'replacement-init': 'Setup routines after a controller is replaced.',
      electrical: 'Low-voltage diagnostics; high-voltage shutoff before collision or other repair work.',
      scans: 'Active alerts reviewed before and after the repair.',
    },
    modules: [
      ['MCU', 'Media control unit (center display)'],
      ['Autopilot computer', 'Driver assistance computer'],
      ['VCFRONT', 'Front body controller'],
      ['VCLEFT / VCRIGHT', 'Left and right body controllers'],
      ['VCSEC', 'Vehicle security controller (keys and phone key)'],
      ['BMS', 'High-voltage battery management'],
      ['PCS', 'Power conversion system (charger and DC-DC)'],
      ['Drive inverters', 'Front and rear drive units'],
      ['EPAS', 'Electric power steering'],
      ['ESP', 'Stability control'],
    ],
    requirements: [
      'Toolbox 3 needs a laptop with stable internet connected to the vehicle by Tesla\'s supported connection.',
      'The 12 V or low-voltage battery must be supported during software work.',
      'During a software reinstall the vehicle must not be driven or powered down until Toolbox reports it complete.',
    ],
    photos: ['tesla-model-y-bay-programming', 'tesla-service-mode', 'tesla-frunk-open', 'tesla-service-alerts', 'tesla-model-y'],
    frames: ['prog-tesla'],
    faqs: [
      { q: 'Can Kaizen reinstall software on a Tesla?', a: 'Yes. Kaizen runs software reinstalls with Tesla Toolbox 3, for example after a controller is replaced. A reinstall typically takes several minutes and the vehicle must not be driven during it.' },
      { q: 'Can Kaizen make a Tesla safe for collision repair?', a: 'Yes, in Washington State. Kaizen uses Tesla\'s procedures and software to shut off the high-voltage system before collision or other repair work.' },
    ],
    review: ['Confirm Tesla ADAS (camera calibration), key pairing and cloning before adding them; left off for now.'],
  },
};

/** Published make slugs, in makes.mjs order. */
export const publishedMakes = Object.keys(makePages);
export const hasMakePage = (slug) => Boolean(makePages[slug]);
export const makeHref = (slug) => `/makes/${slug}/`;
