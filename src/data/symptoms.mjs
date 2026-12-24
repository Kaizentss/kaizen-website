/**
 * Fault code and symptom finder (/knowledge/fault-codes.html).
 * Built from case studies only: a code or symptom is listed when a published job had it.
 * `code` must match one in the `codes` line of the article. `meaning` is the general
 * definition as the scan reported it, never a diagnosis or a test procedure.
 */
export const FINDER_PATH = '/knowledge/fault-codes.html';

export const faultCodes = [
  { code: 'B0085-05', meaning: 'Left front side impact sensor', slug: 'chevrolet-trax-airbag-light-b0085' },
  { code: 'B00A0-87', meaning: 'Lost communication with the occupant classification module', slug: 'range-rover-velar-airbag-light-b00a0-87' },
  { code: 'B118D13', meaning: 'Blind spot indicator lamp, open circuit', slug: 'volvo-xc60-blind-spot-warning-b118d13' },
  { code: 'B124915', meaning: 'Front parking sensor 2, circuit fault', slug: 'mercedes-gle350-front-parking-sensors-b124915' },
  { code: 'B1664', meaning: 'Rear interior keyless antenna, open circuit', slug: 'honda-cr-v-keyless-warning-b1664' },
  { code: 'B19A5', meaning: 'Hands-free liftgate module not configured', slug: 'gmc-yukon-hands-free-liftgate-u1103' },
  { code: 'B222C-00', meaning: 'Vehicle configuration not programmed', slug: 'fiat-500-radio-configuration-b222c' },
  { code: 'B2799', meaning: 'Immobilizer system fault', slug: 'lexus-gs300-wont-start-b2799' },
  { code: 'P0073', meaning: 'Ambient air temperature sensor, circuit high', slug: 'ford-fusion-outside-temperature-p0073' },
  { code: 'U0122', meaning: 'Lost communication with the vehicle dynamics control module', slug: 'subaru-forester-u0126-u0122-u0131' },
  { code: 'U0126', meaning: 'Lost communication with the steering angle sensor', slug: 'subaru-forester-u0126-u0122-u0131' },
  { code: 'U0131', meaning: 'Lost communication with the power steering module', slug: 'subaru-forester-u0126-u0122-u0131' },
  { code: 'U0284', meaning: 'Lost communication with grille shutter motor A', slug: 'gmc-sierra-grille-shutter-u0284-u0285' },
  { code: 'U0285', meaning: 'Lost communication with grille shutter motor B', slug: 'gmc-sierra-grille-shutter-u0284-u0285' },
  { code: 'U0401', meaning: 'Invalid data from the engine computer', slug: 'honda-accord-turn-signals-adaptive-cruise-u0401' },
  { code: 'U1103', meaning: 'Lost communication with the hands-free liftgate module', slug: 'gmc-yukon-hands-free-liftgate-u1103' },
];

/** Every case study belongs to exactly one group; the build fails if one is missing. */
export const symptomGroups = [
  { id: 'no-start', title: 'No crank, no start or shuts down', guide: 'warnings-or-no-start-after-battery-replacement', cases: [
    'acura-mdx-no-start-after-collision', 'honda-cr-v-hybrid-no-start-after-collision', 'lexus-gs300-wont-start-b2799',
    'lincoln-navigator-no-crank-after-battery-replacement', 'mazda-cx-50-hybrid-warnings-stalled', 'scion-ia-no-start-misfire-after-collision',
    'toyota-avalon-no-crank-smart-key', 'toyota-sienna-no-start-smart-key'] },
  { id: 'driver-assistance', title: 'Blind spot, parking sensor, camera and cruise warnings', guide: 'adas-warnings-after-collision-repair', cases: [
    'alfa-romeo-stelvio-parking-sensor-warning', 'honda-accord-turn-signals-adaptive-cruise-u0401', 'mercedes-c300-blind-spot-warning-guard-rails',
    'mercedes-gle350-front-parking-sensors-b124915', 'polestar-2-parking-camera-calibration', 'subaru-outback-blind-spot-turns-off',
    'tesla-model-x-park-assist-unavailable', 'toyota-tundra-parking-assist-malfunction', 'volvo-xc60-blind-spot-warning-b118d13'] },
  { id: 'warning-lights', title: 'Warning lights and communication codes', guide: 'diagnosing-u-codes', cases: [
    'chevrolet-trax-airbag-light-b0085', 'ford-f-150-multiple-warnings-after-collision', 'ford-fusion-outside-temperature-p0073',
    'gmc-sierra-grille-shutter-u0284-u0285', 'range-rover-velar-airbag-light-b00a0-87', 'subaru-forester-u0126-u0122-u0131'] },
  { id: 'body-electrical', title: 'Lights, windows, liftgates, keyless entry and radio', guide: 'programming-coding-relearn-differences', cases: [
    'chevrolet-traverse-turn-signal-bcm', 'fiat-500-radio-configuration-b222c', 'gmc-yukon-hands-free-liftgate-u1103', 'honda-cr-v-keyless-warning-b1664',
    'infiniti-qx60-window-wont-go-down', 'kia-soul-radio-usb-cut-cables-theft', 'mazda-cx-5-power-liftgate-not-working',
    'porsche-cayenne-rear-window-initialization', 'saturn-l200-dimmer-switch-bcm', 'tesla-model-y-headlight-stays-on'] },
  { id: 'transmission', title: 'Transmission or transmission module replaced', guide: 'replacement-transmission-programming', cases: [
    'bmw-650i-used-transmission-tcm-cloning', 'cadillac-escalade-used-transmission-programming', 'infiniti-qx50-cvt-tcm-replacement',
    'isuzu-npr-transmission-programming', 'mitsubishi-lancer-new-transmission-programming', 'nissan-sentra-new-cvt-programming',
    'nissan-sentra-used-transmission-programming', 'pontiac-g8-tcm-programming'] },
  { id: 'engine-security', title: 'Engine computer, cluster, fuse box or body module replaced', guide: 'no-start-after-module-replacement', cases: [
    'acura-rdx-fuse-box-immobilizer', 'hummer-h3t-bcm-replacement-programming', 'jaguar-x-type-used-ecm-not-compatible',
    'mercury-mariner-instrument-cluster-programming', 'mercury-milan-pcm-replacement-programming', 'nissan-altima-ecm-replacement-programming',
    'porsche-panamera-rear-electronics-immobilizer', 'saab-9-3-used-ecm-programming', 'volvo-s80-cem-replacement-programming'] },
  { id: 'other-modules', title: 'Other modules, updates and adaptations', guide: 'programming-coding-relearn-differences', cases: [
    'hummer-h3-used-abs-module-vin-mismatch', 'lincoln-mkz-hybrid-software-update', 'polestar-2-onboard-charger-replacement',
    'subaru-outback-abs-module-programming', 'volkswagen-jetta-turbo-wastegate-adaptation'] },
];

/** "Can this be done remotely?" by `remoteOption` in the article front matter. Never a promise: vehicle and equipment are checked first. */
export const remoteOptions = {
  remote: { a: 'Yes, for many vehicles. We did this job remotely. Your shop does the hands-on repair and connects the vehicle, and we run the programming with factory software. We confirm the vehicle and all equipment case by case first.', links: ['remote', 'pricing'] },
  program: { a: 'Often, for the programming part. It depends on the vehicle, the module and the equipment at your shop, so we confirm each job before it is booked. Finding a wiring or mechanical fault takes hands on the vehicle. We do that in Washington.', links: ['remote', 'mobile'] },
  mailin: { a: 'Not always. Cloning usually means the modules are on our bench, so shops outside Washington can mail them in. Some programming can still be done remotely once the module is in the vehicle.', links: ['mailin', 'remote'] },
  keys: { a: 'Sometimes. Some module and anti-theft setups can be done remotely, but it depends on the vehicle, the keys and the equipment on site. Diagnosis of a no-start takes hands on the vehicle. We do that in Washington.', links: ['mobile', 'remote'] },
  hands: { a: 'The diagnosis and repair take hands on the vehicle, and we do that in Washington. If your shop has already found the fault and a module needs programming, that part may be available remotely.', links: ['mobile', 'remote'] },
  adas: { a: 'Calibration after a repair usually takes place at the vehicle, and we do that in Washington. If a replaced module needs programming first, that part may be available remotely.', links: ['adas', 'remote'] },
  site: { a: 'This job depends on the vehicle, its software and its connection, so ask us first. In Washington we can come to your shop.', links: ['remote', 'mobile'] },
};

export const remoteLinks = {
  remote: ['/remote.html', 'Remote services'],
  pricing: ['/remote-pricing.html', 'Remote programming prices'],
  mobile: ['/mobile.html', 'Mobile service in Washington'],
  mailin: ['/mail-in.html', 'Mail-in module service'],
  adas: ['/adas-calibration.html', 'ADAS calibration'],
};
