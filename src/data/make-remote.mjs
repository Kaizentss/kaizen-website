/**
 * Remote programming section of the manufacturer pages (Roy 2026-12-24, P1):
 * "Remote <make> programming for repair shops". Used by src/templates/make.mjs.
 *
 *  jobs       common repair situations a shop sends us, 4 per make (full rows).
 *             WHAT we do, never HOW. Only services and modules already listed for the
 *             make in make-pages.mjs. Add a make only when Kaizen does that work.
 *  equipment  replaces the site-wide equipment list where the make needs something specific
 *
 * Model-year limits come from the price list (pricing.mjs), so both pages always agree.
 */
const j = (t, d) => ({ t, d });

const ista = [
  { t: 'Windows 10 or 11 laptop', d: 'with an ENET OBD cable or BMW ICOM, depending on the chassis' },
  { t: 'Autel tablet', d: 'with Remote Expert, for the models it supports' },
];

export const makeRemote = {
  ford: { jobs: [
    j('PCM, TCM or BCM replaced', 'Module installation with FDRS, FJDS or IDS, by model year.'),
    j('Transmission or TCM replaced', 'Characterization data loaded to match the transmission.'),
    j('SYNC (APIM) replaced or out of date', 'Software update and setup.'),
    j('Steering, camera or airbag module replaced', 'Programming and as-built configuration after the repair.'),
  ] },
  lincoln: { jobs: [
    j('PCM, TCM or BCM replaced', 'Module installation with FDRS, FJDS or IDS, by model year.'),
    j('Software update needed', 'New calibrations for the modules that call for them.'),
    j('SYNC update or replacement', 'Software update and setup.'),
    j('Module replaced after a collision', 'Programming and as-built configuration.'),
  ] },
  chevrolet: { jobs: [
    j('ECM, TCM or BCM replaced', 'SPS2 programming and the setup GM calls for after it.'),
    j('Transmission replaced, new or used', 'TCM programming for the vehicle it is going into.'),
    j('Brake or steering module replaced', 'Programming and configuration after the repair.'),
    j('Radio or camera module replaced', 'Programming and setup with Techline Connect.'),
  ] },
  gmc: { jobs: [
    j('Duramax ECM or TCM replaced', 'SPS2 programming and the learn procedures after it.'),
    j('Transmission replaced, new or used', 'TCM programming for the truck it is going into.'),
    j('BCM or liftgate module replaced', 'Programming and setup, then a check for codes.'),
    j('Module replaced after a collision', 'Programming and configuration with Techline Connect.'),
  ] },
  buick: { jobs: [
    j('ECM, TCM or BCM replaced', 'SPS2 programming and the setup GM calls for after it.'),
    j('Transmission replaced', 'TCM programming for the vehicle it is going into.'),
    j('Security relearn after a module', 'Theft deterrent relearn in the same session.'),
    j('Module replaced after a collision', 'Programming and configuration with Techline Connect.'),
  ] },
  cadillac: { jobs: [
    j('Transmission replaced, new or used', 'TCM programming for the vehicle it is going into.'),
    j('ECM or BCM replaced', 'SPS2 programming and the setup GM calls for after it.'),
    j('Suspension module replaced', 'Programming and setup with Techline Connect.'),
    j('Infotainment or camera module replaced', 'Programming and configuration after the repair.'),
  ] },
  bmw: { jobs: [
    j('DME, EGS, FEM or BDC replaced', 'Programmed and coded to the car with ISTA.'),
    j('Headlight module replaced', 'Coding after LED or adaptive headlight work.'),
    j('Steering or camera module replaced', 'Programming and coding after a collision repair.'),
    j('Software level out of date', 'I-Level update, then a full vehicle test.'),
  ], equipment: ista },
  mini: { jobs: [
    j('DME or EGS replaced', 'Programmed and coded to the car with ISTA.'),
    j('BDC, FEM or FRM replaced', 'Coding after body module work, or cloning by mail.'),
    j('Module replaced after a collision', 'Programming and coding, then a full vehicle test.'),
    j('Software level out of date', 'I-Level update with BMW factory software.'),
  ], equipment: ista },
  'mercedes-benz': { jobs: [
    j('New control unit will not work', 'Programming and online SCN coding with XENTRY.'),
    j('Headlamp control unit replaced', 'Programming and SCN coding after front-end repair.'),
    j('Radar or camera unit replaced', 'Coding remotely. Calibration in person in Washington.'),
    j('Engine or transmission unit replaced', 'Programming and coding to the vehicle.'),
  ], equipment: [
    { t: 'Windows 10 or 11 laptop', d: 'with a supported Mercedes-Benz interface' },
    { t: 'Autel tablet', d: 'with Remote Expert, for many functions' },
  ] },
  subaru: { jobs: [
    j('ABS module replaced', 'New module programmed with the right SSM version.'),
    j('ECM or CVT control update', 'Reprogramming with SSM3, SSM4 or SSM5, by model year.'),
    j('BIU (body unit) replaced', 'Setup and registration to the vehicle.'),
    j('Camera or radar work', 'Scans remotely. EyeSight calibration in person in Washington.'),
  ] },
  toyota: { jobs: [
    j('ECM or hybrid ECU update', 'Calibration update with Techstream or GTS+, by model year.'),
    j('Certification or main body ECU replaced', 'Programming and setup to the vehicle.'),
    j('Steering, brake or airbag ECU replaced', 'Setup after a collision repair.'),
    j('Warning lights after a repair', 'Full-vehicle scan and diagnostic help.'),
  ] },
  lexus: { jobs: [
    j('ECM update', 'Calibration update with Techstream or GTS+, by model year.'),
    j('ID code box or certification ECU replaced', 'Programming and setup to the vehicle.'),
    j('Suspension or brake ECU replaced', 'Setup after the repair.'),
    j('Warning lights after a repair', 'Full-vehicle scan and diagnostic help.'),
  ] },
  chrysler: { jobs: [
    j('PCM, TCM or BCM replaced', 'wiTECH programming and vehicle configuration.'),
    j('Module will not match the vehicle', 'Proxi alignment, so every module agrees.'),
    j('Radio or camera replaced', 'Programming and configuration after the repair.'),
    j('Security gateway in the way', 'Authorized access with wiTECH 2.0.'),
  ] },
  dodge: { jobs: [
    j('PCM, TCM or BCM replaced', 'wiTECH programming and vehicle configuration.'),
    j('Modules dropping offline', 'Network topology scan to see what responds.'),
    j('Module will not match the vehicle', 'Proxi alignment, so every module agrees.'),
    j('Security gateway in the way', 'Authorized access with wiTECH 2.0.'),
  ] },
  jeep: { jobs: [
    j('PCM, TCM or BCM replaced', 'wiTECH programming and vehicle configuration.'),
    j('RFHub or cluster replaced', 'Programming and setup to the vehicle.'),
    j('Module will not match the vehicle', 'Proxi alignment, so every module agrees.'),
    j('Security gateway in the way', 'Authorized access with wiTECH 2.0.'),
  ] },
  ram: { jobs: [
    j('PCM, TCM or BCM replaced', 'wiTECH programming while the truck stays in your bay.'),
    j('RFHub or cluster replaced', 'Programming and setup to the vehicle.'),
    j('Module will not match the vehicle', 'Proxi alignment, so every module agrees.'),
    j('Security gateway in the way', 'Authorized access with wiTECH 2.0.'),
  ] },
  nissan: { jobs: [
    j('CVT or TCM replaced', 'Matching calibration data written with CONSULT.'),
    j('ECM replaced', 'New ECM programmed to the vehicle.'),
    j('BCM replaced', 'Vehicle configuration written to the new module.'),
    j('Reprogramming for a bulletin', 'ECM or TCM update with CONSULT.'),
  ] },
  infiniti: { jobs: [
    j('Transmission or TCM replaced', 'TCM programmed and calibration data written.'),
    j('BCM replaced', 'Vehicle configuration written to the new module.'),
    j('ECM replaced', 'New ECM programmed to the vehicle.'),
    j('Steering control unit replaced', 'Setup after the repair with CONSULT.'),
  ] },
  volkswagen: { jobs: [
    j('Control module replaced', 'ODIS programming, coding and online steps.'),
    j('Turbo actuator or wastegate replaced', 'Adaptation, so the engine learns the new part.'),
    j('Component protection active', 'Removed online through the manufacturer.'),
    j('Software update needed', 'Module flash with ODIS.'),
  ] },
  audi: { jobs: [
    j('Control module replaced', 'ODIS programming, coding and online steps.'),
    j('Component protection active', 'Removed online through the manufacturer.'),
    j('Cluster or infotainment replaced', 'Coding and adaptation to the car.'),
    j('Software update needed', 'Module flash with ODIS.'),
  ] },
  jaguar: { jobs: [
    j('ECM, TCM or BCM replaced', 'TOPIx programming to the vehicle.'),
    j('Module replaced after a collision', 'Car configuration file (CCF) updated.'),
    j('Infotainment (IMC) or cluster replaced', 'Software and configuration with TOPIx.'),
    j('Older Jaguar on SDD', 'Programming with SDD. May need additional equipment.'),
  ] },
  'land-rover': { jobs: [
    j('ECM, TCM or BCM replaced', 'TOPIx programming to the vehicle.'),
    j('Module replaced after a collision', 'Car configuration file (CCF) updated.'),
    j('Air suspension module replaced', 'Programming and configuration with TOPIx.'),
    j('Older Land Rover on SDD', 'Programming with SDD. May need additional equipment.'),
  ] },
  porsche: { jobs: [
    j('Control unit replaced', 'PIWIS programming, coding and online commissioning.'),
    j('Front or rear end electronics replaced', 'Coding, with the immobilizer commissioned.'),
    j('Window or door work', 'Window end positions taught again.'),
    j('Software campaign', 'Control unit programming with PIWIS.'),
  ] },
  mitsubishi: { jobs: [
    j('CVT replaced', 'Calibration data written with MUT-III.'),
    j('ETACS (body module) replaced', 'Vehicle configuration written to the new unit.'),
    j('ECM replaced or updated', 'Programming to the vehicle.'),
    j('Module replaced after a collision', 'Setup and a check for codes.'),
  ] },
  volvo: { jobs: [
    j('CEM replaced', 'Software download and configuration with VIDA.'),
    j('ECM or TCM replaced', 'Programming for the car it is going into.'),
    j('Door, cluster or keyless module replaced', 'Software download and setup.'),
    j('Module replaced after a collision', 'Programming remotely. Calibration in person in Washington.'),
  ] },
  polestar: { jobs: [
    j('Onboard charger replaced', 'Software download and setup with VIDA.'),
    j('Control module replaced', 'Software download and configuration for the car.'),
    j('Software update needed', 'Updates with Volvo factory software.'),
    j('Module replaced after a collision', 'Programming remotely, then a check for codes.'),
  ] },
  tesla: { equipment: [{ t: 'Windows 10 or 11 laptop', d: 'with an ENET OBD cable' }] },
  isuzu: { equipment: [{ t: 'Windows 10 or 11 laptop', d: 'with a supported Isuzu interface' }] },
  'rolls-royce': { equipment: ista },
};
