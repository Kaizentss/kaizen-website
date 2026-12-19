/**
 * Remote-page photo sets (Roy 2026-12-19): each Remote card opens 10 frames.
 * Frames are 1600x1200, built by scripts/gallery.py into /assets/gallery/.
 * Every frame is a real Kaizen job; VINs, emails and serials are blurred.
 */
const set = (list) => list.map(([file, alt]) => ({ src: `/assets/gallery/${file}.webp`, alt }));

export const gallerySets = {
  'pre-scan': set([
    ['card-proof-topix-modules-responded', 'JLR TOPIx: module scan before the repair'],
    ['pre-ista', 'BMW ISTA: fault memory list before the repair'],
    ['pre-xentry', 'Mercedes-Benz XENTRY: initial quick test log'],
    ['pre-odis-tt', 'Audi ODIS: DTC memory before the repair'],
    ['pre-odis-q5', 'Audi ODIS: DTC memory on a Q5 before the repair'],
    ['pre-fdrs-mache', 'Ford FDRS: self test before programming, Mustang Mach-E'],
    ['pre-fdrs-bronco', 'Ford FDRS: self test before the repair, Bronco Sport'],
    ['pre-witech-promaster', 'Mopar wiTECH 2.0: vehicle scan report before the repair, ProMaster'],
    ['pre-witech-jeep', 'Mopar wiTECH 2.0: vehicle scan report before the repair, Renegade'],
    ['pre-piwis-taycan', 'Porsche PIWIS: fault memory before the repair, Taycan'],
  ]),
  'post-scan': set([
    ['card-proof-witech-pcm-no-codes', 'Mopar wiTECH: no DTCs present after the repair'],
    ['post-ista', 'BMW ISTA: fault memory list after the repair'],
    ['post-odis-tt', 'Audi ODIS: DTC memory after the repair'],
    ['post-fdrs-mache', 'Ford FDRS: self test after programming, all modules pass'],
    ['post-fdrs-bronco', 'Ford FDRS: self test after the repair, Bronco Sport'],
    ['post-witech-promaster', 'Mopar wiTECH 2.0: vehicle scan report after the repair, ProMaster'],
    ['post-witech-jeep', 'Mopar wiTECH 2.0: vehicle scan report after the repair, Renegade'],
    ['post-piwis-taycan', 'Porsche PIWIS: control unit integration test, no deviations'],
    ['post-witech-ram-topology', 'Mopar wiTECH: network topology after the repair, Ram 1500'],
    ['post-witech-ram', 'Mopar wiTECH: DTC list after the repair, Ram 1500'],
  ]),
  programming: set([
    ['card-proof-techline-sps-complete', 'GM Techline Connect SPS: programming completed'],
    ['prog-fdrs', 'Ford FDRS: programmable module installation'],
    ['prog-odis', 'Audi ODIS: guided functions and basic settings'],
    ['prog-witech', 'Mopar wiTECH: restore vehicle configuration'],
    ['prog-piwis', 'Porsche PIWIS: lane change assist calibration result'],
    ['prog-consult', 'Nissan CONSULT-III plus: reprogramming and configuration'],
    ['prog-techstream', 'Toyota Techstream: front radar beam axis reading'],
    ['prog-ista-final', 'BMW ISTA: final report after programming'],
    ['prog-mut', 'Mitsubishi MUT-III: automatic configuration completed'],
    ['prog-tesla', 'Tesla service mode: software reinstall'],
  ]),
  diagnostics: set([
    ['card-diag-fjds-bcm-codes', 'Ford FJDS: body control module fault detail'],
    ['diag-meter-battery2', 'Voltage drop test at the battery'],
    ['diag-meter-probe', 'Back-probing a circuit under the vehicle'],
    ['diag-meter-1426', 'Charging voltage check'],
    ['diag-green-leads', 'Back-probing an ignition coil circuit'],
    ['diag-connector-glove', 'Connector inspection'],
    ['diag-seatbelt-connector', 'Restraint connector check'],
    ['diag-connector-pins', 'Terminal inspection'],
    ['diag-harness-carpet', 'Damaged harness found under the carpet'],
    ['diag-harness-dash', 'Harness and connectors behind the dash'],
  ]),
};
