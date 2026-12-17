/**
 * Site photography.
 *
 * Photos come from Kaizen's own repair orders (ShopMonkey inspections).
 * Originals live in photos-src/ (not committed). `npm run photos` strips
 * metadata, blurs anything listed in photos-src/edits.json and writes web
 * sizes to src/assets/photos/ with manifest.json.
 *
 * Rule: no plates, VINs, customer names or shop/customer paperwork visible.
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
  'dme-label-used-replacement': 'Bosch engine computer label marked as the used replacement unit',
  'dme-connector-pins': 'Close view of engine computer connector pins before bench connection',
  'corroded-pcm-in-hand': 'Corroded powertrain control module held by a technician before recovery work',
  'gm-cluster-after-tcm': 'GM instrument cluster lit up after transmission control module programming',
};

/** Which photo appears where. Missing keys fall back to a styled placeholder. */
export const slots = {
  hero: 'audi-q7-battery-support',
  remote: 'audi-q7-hood-open',
  cloning: 'dme-donor-jumpers',
  bench: 'dme-bench-hexprog',
  mailin: 'dme-original-in-hand',
  diagnostics: 'fuse-panel-voltage-test',
  adas: 'adas-presense-warning',
  keys: null,
  washington: 'gmc-duramax-onsite',
  /** Service slug -> photo name */
  service: {
    'remote-oem-programming': 'audi-q7-hood-open',
    'local-oem-programming': 'gmc-duramax-onsite',
    'remote-tcm-programming': 'transmission-valve-body-code',
    'module-cloning': 'dme-donor-on-bench',
    'bench-programming': 'dme-bench-hexprog',
    'board-level-programming': 'dme-bench-connectors',
    'mail-in-module-programming': 'dme-original-in-hand',
    'failed-module-recovery': 'corroded-pcm-in-hand',
    'remote-ecu-programming': 'dme-connector-pins',
    'electrical-diagnostics': 'fuse-panel-voltage-test',
    'can-bus-network-diagnostics': 'radar-connector',
    'adas-calibration': 'adas-presense-warning',
    'remote-diagnostics': 'fuse-panel-meter',
    'module-coding-configuration': 'ford-cluster-after-programming',
    'pre-post-repair-scanning': 'adas-cruise-warning',
  },
  /** Homepage "from the bay" gallery */
  gallery: ['dme-bench-hexprog', 'adas-cruise-warning', 'fuse-panel-meter', 'transmission-valve-body-code', 'dme-donor-jumpers', 'radar-connector', 'gmc-duramax-onsite', 'dme-connector-pins', 'fluke-terminal-kit', 'gm-cluster-after-tcm', 'dme-label-used-replacement', 'ford-cluster-after-programming'],
};

export const has = (name) => Boolean(name && manifest[name]);
