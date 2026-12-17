/**
 * Site photography.
 *
 * Photos come from Kaizen's own repair orders (ShopMonkey inspections).
 * Originals live in photos-src/ (not committed). `npm run photos` strips
 * metadata, blurs anything listed in photos-src/edits.json and writes web
 * sizes to src/assets/photos/ with manifest.json.
 *
 * Rule: no plates, VINs, customer names or shop/customer paperwork visible.
 * Rule (Roy): no people. Hands and vehicles only; no bodies or faces.
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const manifestPath = fileURLToPath(new URL('../assets/photos/manifest.json', import.meta.url));
export const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};

/** Alt text per photo. Describe what is shown; no customer details. */
export const alt = {
  'audi-q7-battery-support': 'Audi Q7 in the Kaizen bay with the hood open and a programming power supply connected',
  'audi-q7-hood-open': 'Audi Q7 with the hood open and battery support clamped on during module work',
  'fluke-terminal-kit': 'Fluke multimeter reading resistance next to a kit of terminal test probes',
  'fuse-panel-voltage-test': 'Technician back-probing a fuse panel with a multimeter while a diagnostic interface is connected',
  'fuse-panel-meter': 'Multimeter reading 13.44 volts at a fuse panel during electrical diagnosis',
  'adas-presense-warning': 'Audi instrument cluster warning that pre sense is currently limited',
  'adas-cruise-warning': 'Audi instrument cluster warning that adaptive cruise assist is unavailable',
  'radar-connector': 'Adaptive cruise radar connector unplugged for pin testing',
  'ford-cluster-after-programming': 'Ford instrument cluster powered up after module programming',
  'gmc-duramax-onsite': 'GMC Duramax pickup with the hood open and a battery maintainer connected during on-site programming',
  'transmission-valve-body-code': 'Data matrix code and casting numbers on a transmission valve body',
  'dme-bench-hexprog': 'Bosch engine computer wired to a bench programmer on the Kaizen bench',
  'dme-donor-jumpers': 'Donor engine computer with jumper leads connected for cloning',
  'dme-bench-connectors': 'Engine computer connectors with test leads on an anti-static bench mat',
  'dme-donor-on-bench': 'Cloned donor engine computer clamped on the bench, labelled ready to install',
  'dme-original-in-hand': 'Original Bosch engine computer held by a technician before cloning',
  'fem-board-led': 'Body control module circuit board under power on the bench, status LED lit',
  'fem-eeprom-chip': 'EEPROM memory chip on a body control module board, read directly at board level',
  'fem-mcu-chip': 'Main processor on a body control module board, close up',
  'fem-board-open': 'Body control module opened on the bench for board-level programming',
  'fem-mcu-eeprom': 'Processor and EEPROM on an opened body control module board',
  'fem-module-housing': 'Body control module housing with connectors and fuses, ready for bench work',
  'dme-on-bench-mat': 'Bosch engine computer on the bench mat before cloning',
  'dme-connectors-mat': 'Bosch engine computer connectors on the bench mat',
  'proof-piwis-front-radar-calibrated': 'Porsche PIWIS screen: front corner radar calibration performed successfully',
  'proof-piwis-rear-radar-calibrated': 'Porsche PIWIS screen: rear lane change radar calibration performed successfully',
  'proof-piwis-component-protection': 'Porsche PIWIS screen: component protection commissioned successfully',
  'proof-piwis-radar-programming-campaign': 'Porsche PIWIS screen: radar and lane change modules programmed and coded, all steps checked',
  'proof-piwis-coding-complete': 'Porsche PIWIS screen: control unit coding completed successfully',
  'proof-autel-smart-key-added': 'Autel screen: Ford smart key added, every step marked success',
  'adas-clean-bay-4runner': 'Toyota 4Runner in a clean, bright bay for ADAS calibration',
  'key-smart-fob': 'Lexus smart key fob after programming',
  'key-programmer-frequency': 'Key tool checking remote frequency before programming a new key',
  'diag-test-light-fuse-box': 'Test light checking circuits at an underdash fuse box',
  'diag-meter-battery-voltage': 'Multimeter reading battery voltage before diagnosis',
  'diag-probe-under-dash': 'Hand probing an underdash connector during electrical diagnosis',
  'diag-fluke-resistance': 'Fluke meter measuring circuit resistance',
  'diag-connector-pins-orange': 'Close-up of module connector terminals inspected for damage',
  'diag-backprobe-meter': 'Back-probe leads and meter connected at a door module connector',
  'diag-connector-in-hand': 'Unplugged sensor connector inspected by hand',
  'diag-connector-wires': 'Sensor connector and wiring checked at the terminal',
  'diag-probe-terminal': 'Test probe at a connector terminal',
  'proof-autel-kia-network-scan': 'Autel network scan of a Kia, module by module, with ADAS modules flagged',
  'proof-piwis-acc-calibrated': 'Porsche PIWIS screen: distance sensor (ACC) calibration performed successfully',
  'proof-forscan-dtc-p0315': 'FORScan diagnostic screen: P0315 crankshaft position variation not learned, confirmed in the PCM',
  'proof-forscan-pats-keys': 'FORScan log: PATS key programming, security access granted, service procedure completed successfully',
  'proof-consult-vehicle-condition': 'Nissan CONSULT screen: vehicle conditions checked OK before reprogramming',
  'proof-consult-calibration-saved': 'Nissan CONSULT screen: calibration data saved, result OK',
  'programming-lightning-bay': 'Ford F-150 Lightning in the bay for module programming',
  'programming-crv-bay': 'Honda CR-V in the bay for programming and calibration',
  'programming-sentra-bay': 'Nissan Sentra on the lift with the hood up for ECM reprogramming',
  'adas-road-test-crv': 'Road test after ADAS calibration, view over the dash',
  'adas-cluster-lane-display': 'Instrument cluster showing lane and driver-assist status after calibration',
  'adas-camera-angle-gauge': 'Digital angle gauge on a windshield camera bracket',
  'adas-camera-mounted': 'Forward camera mounted behind the windshield after replacement',
  'ram-cluster-after-programming': 'Ram instrument cluster powered up after programming',
  'adas-windshield-camera-level': 'Windshield camera checked for level with a digital angle gauge',
  'adas-360-camera-view': 'Surround view camera image on the screen after calibration',
  'dme-label-used-replacement': 'Bosch engine computer label marked as the used replacement unit',
  'dme-connector-pins': 'Close view of engine computer connector pins before bench connection',
  'corroded-pcm-in-hand': 'Corroded powertrain control module held by a technician before recovery work',
  'adas-bsm-radar-angle': 'Digital angle gauge on a blind spot radar bracket reading 0.0 degrees before calibration',
  'adas-corner-reflector-setup': 'Blind spot radar calibration with a corner reflector and laser alignment lines behind a repaired SUV',
  'adas-bsm-radar-sensor': 'Blind spot monitor radar sensor mounted on a repaired quarter panel',
  'adas-collision-repair-rear': 'Collision-repaired SUV staged for rear radar calibration',
  'proof-odis-calibration-complete': 'Factory software confirming a radar calibration completed successfully with final adjustment angles',
  'proof-fdrs-lin-init-complete': 'Ford factory software confirming LIN new module initialization completed successfully',
  'harness-connector-repair': 'Repaired harness connector with new pigtail leads during an electrical repair',
  'chafed-wire-found': 'Chafed wire insulation found inside a harness during electrical diagnosis',
  'fuse-box-circuit-test': 'Technician testing a fuse box circuit with a digital test light',
  'damaged-harness-found': 'Damaged and corroded wiring harness found during a fault trace',
  'adas-floor-measurement': 'Floor layout marks and tape measure for an ADAS radar calibration',
  'adas-rear-radar-bracket': 'Rear blind spot radar and bracket exposed during collision repair',
  'adas-rear-radar-repair': 'Repaired rear corner with blind spot radar installed before calibration',
  'adas-front-radar-before': 'Front radar angle reading 4.3 degrees before adjustment',
  'adas-front-radar-after': 'Front radar angle reading 0.9 degrees after adjustment',
  'gm-cluster-after-tcm': 'GM instrument cluster lit up after transmission control module programming',
};

/** Which photo appears where. Missing keys fall back to a styled placeholder. */
export const slots = {
  hero: 'audi-q7-battery-support',
  remote: 'ford-cluster-after-programming',
  cloning: 'dme-donor-jumpers',
  bench: 'dme-bench-hexprog',
  mailin: 'dme-original-in-hand',
  diagnostics: 'fuse-panel-voltage-test',
  proof: ['adas-front-radar-before', 'adas-front-radar-after'],
  adas: 'adas-bsm-radar-angle',
  keys: 'key-smart-fob',
  washington: 'adas-rear-radar-repair',
  /** Service slug -> photo name. Every service gets its own photo. */
  service: {
    'remote-oem-programming': 'audi-q7-hood-open',
    'remote-ecu-programming': 'dme-connector-pins',
    'remote-bcm-programming': 'fem-module-housing',
    'remote-tcm-programming': 'transmission-valve-body-code',
    'autel-remote-expert': 'proof-autel-smart-key-added',
    'j2534-remote-programming': 'proof-fdrs-lin-init-complete',
    'remote-diagnostics': 'fuse-panel-meter',
    'module-cloning': 'dme-donor-on-bench',
    'bench-programming': 'dme-bench-connectors',
    'board-level-programming': 'fem-board-open',
    'mail-in-module-programming': 'dme-on-bench-mat',
    'failed-module-recovery': 'corroded-pcm-in-hand',
    'module-coding-configuration': 'proof-piwis-coding-complete',
    'local-oem-programming': 'programming-sentra-bay',
    'electrical-diagnostics': 'damaged-harness-found',
    'can-bus-network-diagnostics': 'radar-connector',
    'adas-calibration': 'adas-clean-bay-4runner',
    'key-programming': 'key-smart-fob',
    'pre-post-repair-scanning': 'proof-autel-kia-network-scan',
  },
  /** "The Kaizen way": photo + one line each */
  way: [
    { photo: 'fluke-terminal-kit', line: 'Test before we replace.' },
    { photo: 'dme-label-used-replacement', line: 'Confirm the part before we program.' },
    { photo: 'proof-piwis-radar-programming-campaign', line: 'Factory software. Factory procedure.' },
    { photo: 'proof-odis-calibration-complete', line: 'Scanned clean before we sign off.' },
  ],
  /** Homepage "from the bay" gallery. Nothing here repeats elsewhere on the homepage. */
  gallery: ['fem-mcu-chip', 'key-programmer-frequency', 'fem-board-led', 'dme-connectors-mat', 'diag-probe-terminal', 'fem-mcu-eeprom', 'dme-connector-pins', 'adas-windshield-camera-level', 'fem-eeprom-chip', 'adas-bsm-radar-sensor', 'harness-connector-repair', 'adas-rear-radar-bracket'],
};

export const has = (name) => Boolean(name && manifest[name]);

/** "Our work" page sections. Photos missing from the manifest are skipped. */
export const workGroups = [
  { id: 'proof', title: 'Receipts: the job, finished', photos: ['adas-front-radar-before', 'adas-front-radar-after', 'proof-piwis-front-radar-calibrated', 'proof-piwis-rear-radar-calibrated', 'proof-piwis-component-protection', 'proof-piwis-radar-programming-campaign', 'proof-piwis-coding-complete', 'proof-odis-calibration-complete', 'proof-fdrs-lin-init-complete', 'proof-autel-smart-key-added', 'proof-forscan-pats-keys', 'proof-piwis-acc-calibrated', 'proof-consult-calibration-saved', 'proof-consult-vehicle-condition', 'proof-forscan-dtc-p0315', 'proof-autel-kia-network-scan', 'ford-cluster-after-programming', 'ram-cluster-after-programming'] },
  { id: 'bench', title: 'Bench, board-level and cloning', photos: ['fem-board-open', 'fem-board-led', 'fem-mcu-chip', 'fem-eeprom-chip', 'fem-module-housing', 'dme-on-bench-mat', 'dme-bench-connectors', 'dme-donor-jumpers', 'dme-donor-on-bench', 'dme-original-in-hand', 'dme-connector-pins', 'dme-label-used-replacement', 'corroded-pcm-in-hand', 'transmission-valve-body-code', 'dme-connectors-mat'] },
  { id: 'car', title: 'On the car', photos: ['programming-lightning-bay', 'programming-crv-bay', 'programming-sentra-bay', 'audi-q7-battery-support', 'audi-q7-hood-open', 'gmc-duramax-onsite', 'key-smart-fob', 'key-programmer-frequency'] },
  { id: 'adas', title: 'ADAS calibration', photos: ['adas-clean-bay-4runner', 'adas-windshield-camera-level', 'adas-camera-angle-gauge', 'adas-camera-mounted', 'adas-360-camera-view', 'adas-road-test-crv', 'adas-cluster-lane-display', 'adas-bsm-radar-angle', 'adas-corner-reflector-setup', 'adas-floor-measurement', 'adas-rear-radar-repair', 'adas-rear-radar-bracket', 'adas-bsm-radar-sensor', 'adas-collision-repair-rear', 'adas-presense-warning', 'adas-cruise-warning'] },
  { id: 'diag', title: 'Diagnostics and wiring', photos: ['diag-probe-under-dash', 'diag-test-light-fuse-box', 'diag-backprobe-meter', 'diag-fluke-resistance', 'diag-meter-battery-voltage', 'diag-connector-pins-orange', 'diag-connector-in-hand', 'diag-connector-wires', 'diag-probe-terminal', 'damaged-harness-found', 'chafed-wire-found', 'harness-connector-repair', 'fuse-box-circuit-test', 'fuse-panel-voltage-test', 'fuse-panel-meter', 'fluke-terminal-kit', 'radar-connector'] },
];
