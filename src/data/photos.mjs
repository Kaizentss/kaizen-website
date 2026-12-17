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
  'gm-cluster-after-tcm': 'GM instrument cluster lit up after transmission control module programming',
};

/** Which photo appears where. Missing keys fall back to a styled placeholder. */
export const slots = {
  hero: 'audi-q7-battery-support',
  remote: 'audi-q7-hood-open',
  cloning: null,
  bench: null,
  mailin: null,
  diagnostics: 'fuse-panel-voltage-test',
  adas: 'adas-presense-warning',
  keys: null,
  washington: 'gmc-duramax-onsite',
  /** Service slug -> photo name */
  service: {
    'remote-oem-programming': 'audi-q7-hood-open',
    'local-oem-programming': 'gmc-duramax-onsite',
    'remote-tcm-programming': 'transmission-valve-body-code',
    'electrical-diagnostics': 'fuse-panel-voltage-test',
    'can-bus-network-diagnostics': 'radar-connector',
    'adas-calibration': 'adas-presense-warning',
    'remote-diagnostics': 'fuse-panel-meter',
    'module-coding-configuration': 'ford-cluster-after-programming',
    'pre-post-repair-scanning': 'adas-cruise-warning',
  },
  /** Homepage "from the bay" gallery */
  gallery: ['fuse-panel-meter', 'adas-cruise-warning', 'radar-connector', 'transmission-valve-body-code', 'fluke-terminal-kit', 'gm-cluster-after-tcm', 'gmc-duramax-onsite', 'ford-cluster-after-programming', 'audi-q7-hood-open'],
};

export const has = (name) => Boolean(name && manifest[name]);
