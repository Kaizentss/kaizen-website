/**
 * Collision sublet page: /collision-sublet-services.html (Roy 2026-12-23,
 * "#1 is collision"). Audience: collision centers, dealer body shops and
 * used-car reconditioning in Washington.
 *
 * Rules: WHAT Kaizen does, never HOW. No client or partner names unless Roy
 * confirms them. Cities are areas served; Lynnwood is the only location.
 */
export const COLLISION_PATH = '/collision-sublet-services.html';

export const collision = {
  slug: 'collision-sublet-services',
  navName: 'Collision sublet',
  navSum: 'Programming, ADAS, scans, SRS and electrical for body shops.',
  title: 'Collision sublet services in Washington',
  metaTitle: 'Collision Sublet Services in Washington | Kaizen Automotive',
  metaDescription: 'One sublet for programming, ADAS calibration, scans, SRS and wiring. We come to body shops in Everett, Seattle, Bellevue, Kent and Tacoma. Send the estimate.',
  lede: 'One sublet for programming, calibrations, scans, SRS and electrical. At your shop, or at our Lynnwood center.',
  cta: 'Request Collision Sublet Service',
  quick: [
    ['Can Kaizen help?', 'Replaced modules, calibrations, scans, airbag lights and wiring faults after a collision repair.'],
    ['Can it be done remotely?', 'Programming and scans often can. Calibrations that need targets are done in person.'],
    ['Your shop needs', 'The battery charged. For calibration, a level floor, clear space and the sensor mounted properly.'],
    ['Send us', 'The repair estimate or parts list, your shop location and the ready date.'],
    ['We do', 'Tell you what the vehicle needs, complete it and give you reports for the repair order.'],
  ],
  /** What a repair often leads to. General: the OEM repair information for the VIN decides. */
  need: {
    title: 'What the repair may need',
    head: ['Repair', 'Calibration', 'Programming or setup'],
    rows: [
      ['Windshield', 'Front camera', 'If the camera is replaced'],
      ['Front bumper or grille', 'Front radar, surround view', 'If a radar, parking or grille shutter module is replaced'],
      ['Headlight', 'Headlight aim, and sometimes a camera', 'Often. See [headlight coding](/knowledge/replacement-headlight-coding.html)'],
      ['Rear bumper or quarter panel', 'Blind-spot radar', 'If the sensor is replaced. See [blind spot warnings](/knowledge/blind-spot-warning-after-bumper-replacement.html)'],
      ['Door or mirror', 'Surround view', 'If a door module or camera is replaced'],
      ['Airbags deployed', 'Occupant sensor, on some vehicles', 'If the airbag module is replaced'],
      ['ABS or steering module', 'Steering angle sensor', 'Often. See [ABS module programming](/knowledge/abs-module-replacement-programming.html)'],
    ],
    note: 'The manufacturer\'s repair information for the VIN decides. Send the VIN and the estimate, and we confirm the list. For camera and radar details, see [ADAS calibration](/adas-calibration.html#need-h).',
  },
  ready: ['VIN', 'Repair estimate or parts list', 'Dash warnings and scan report', 'All modules and connectors plugged in', 'Battery charged', 'Shop address and ready date'],
  hero: 'adas-gti-target-stand',
  partners: ['Collision repair centers', 'Dealership body shops', 'Mechanical repair shops', 'Multi-location repair groups', 'Used-car retailers and reconditioning', 'Fleets'],
  /** Keep a multiple of 4 (full rows). `offer` is the plain service name used in structured data. */
  items: [
    { t: 'OEM programming and coding', offer: 'OEM module programming and coding', d: 'Replacement modules, programmed and set up with factory software.', photo: 'programming-crv-bay', link: 'local-oem-programming' },
    { t: 'Camera and radar calibration', offer: 'ADAS camera and radar calibration', d: 'Static and dynamic, after glass, bumper or structural work.', photo: 'adas-windshield-camera-level', link: 'adas-calibration' },
    { t: 'Blind-spot calibration', offer: 'Blind-spot radar calibration', d: 'Rear corner radar, after quarter panel or rear bumper repair.', photo: 'adas-rear-radar-bracket', link: 'adas-calibration' },
    { t: 'Surround-view calibration', offer: 'Surround-view camera calibration', d: '360 cameras, after mirror, grille, door or tailgate work.', photo: 'adas-360-camera-view', link: 'adas-calibration' },
    { t: 'Electrical and network diagnostics', offer: 'Electrical and CAN bus diagnostics', d: 'Harness damage, lost communication and warning lights.', photo: 'damaged-harness-found', link: 'can-bus-network-diagnostics' },
    { t: 'SRS diagnostics', offer: 'SRS and airbag system diagnostics', d: 'Airbag lights and deployed systems.', photo: 'diag-autel-ford-system-scan' },
    { t: 'Pre-repair and post-repair scans', offer: 'Pre-repair and post-repair scanning', d: 'Full-vehicle scans, before and after the repair.', photo: 'proof-witech-network-topology', link: 'pre-post-repair-scanning' },
    { t: 'High-voltage shutoff', offer: 'High-voltage shutoff for hybrid and electric vehicles', d: 'Hybrids and EVs made safe before the repair starts.', photo: 'tesla-frunk-open' },
  ],
  /** Why one sublet. Roy's own goals from the About page; no numbers or time claims. */
  why: {
    title: 'One sublet, not several',
    items: [
      { t: 'Fewer tow-outs', d: 'The vehicle stays at your shop for mobile and remote work.' },
      { t: 'Less waiting on the dealer', d: 'Programming, coding and scans with factory software.' },
      { t: 'One company to schedule', d: 'Modules, calibrations, scans, SRS and wiring.' },
    ],
  },
  ways: [
    { t: 'Mobile', where: 'At your shop or lot', d: 'We come to you, Arlington to Olympia.', href: '/mobile.html' },
    { t: 'Lynnwood center', where: 'Bring it to us', d: 'Tue–Fri, 8 am – 5:30 pm.', map: true },
    { t: 'Remote', where: 'Any shop in the US', d: 'Programming and scans through your tablet or laptop.', href: '/remote.html' },
  ],
  docs: {
    title: 'For the repair order',
    text: 'Scan reports and completion results for your repair order and estimate.',
    photos: ['proof-odis-calibration-complete', 'proof-piwis-front-radar-calibrated', 'proof-techstream-beam-axis-complete', 'proof-consult-write-configuration'],
  },
  requestType: 'local-service',
  faqs: [
    { q: 'Who does collision sublet programming and ADAS calibration in Washington?', a: 'Kaizen Automotive does. We take OEM programming, ADAS calibration, pre-repair and post-repair scans, SRS diagnostics and electrical diagnostics as sublet work for collision centers and dealerships from Arlington to Olympia.' },
    { q: 'Do you come to our body shop?', a: 'Yes. We are mobile across Greater Puget Sound. You can also bring the vehicle to our Calibration and Diagnostics Center in Lynnwood.' },
    { q: 'Can one visit cover programming, calibration and scans?', a: 'Often, yes. Send the VIN and the repair estimate, and we will tell you what the vehicle needs and what can be done together.' },
    { q: 'Do you cover Everett, Bellevue, Kent and Tacoma?', a: 'Yes. All four are in our mobile service area, along with Seattle, Lynnwood, Renton, Auburn, Federal Way, Puyallup and Olympia. We come to your shop. Our one location is in Lynnwood.' },
    { q: 'We run several shops. Can you be our programming and calibration sublet for all of them?', a: 'Yes. We work with repair groups across Washington from Arlington to Olympia, and shops outside our mobile area can use [remote programming](/remote.html). Each vehicle is requested on its own, with its VIN.' },
    { q: 'Which modules need programming after a collision repair?', a: 'It depends on the vehicle and what was replaced. Common ones are airbag, ABS and brake, power steering, headlight, camera, radar, blind-spot, body control and door modules. Send the VIN and the list of replaced parts, and we will confirm what needs programming.' },
    { q: 'Can the programming be done remotely instead?', a: 'Often, yes, if your shop has a supported Autel tablet, or a Windows laptop with a vehicle interface. See [remote programming](/remote.html). Calibrations that need targets are done in person.' },
    { q: 'Do you work with dealerships and used-car reconditioning centers?', a: 'Yes. We work with dealerships, their body shops, and used-car retailers and reconditioning lots, on any of the [makes we support](/manufacturers.html). That includes [programming brands the dealership does not sell](/local-oem-programming.html).' },
    { q: 'Can you find out why the airbag light is on after a collision repair?', a: 'Yes. We diagnose SRS faults at your shop or in Lynnwood, and program the replacement module when it needs it. See a [Chevy Trax with code B0085-05](/knowledge/chevrolet-trax-airbag-light-b0085.html) and a [Range Rover Velar with B00A0-87](/knowledge/range-rover-velar-airbag-light-b00a0-87.html).' },
    { q: 'All the warning lights are on after the repair. Can you help?', a: 'Yes. Several warnings at once often share one cause, such as a fuse, a connector or low voltage. We scan the vehicle and find it. See [why all the warning lights come on after an accident](/knowledge/warning-lights-on-after-accident.html).' },
    { q: 'What paperwork do we get?', a: 'Scan reports and completion results for the work performed, for your repair order and estimate.' },
    { q: 'Do we still need the dealer for programming?', a: 'Often not. We use factory software for each make. Some jobs depend on the module and on what the manufacturer allows, so we confirm against the VIN first.' },
    { q: 'What do you need to schedule a vehicle?', a: 'The VIN, the repair estimate or a list of what was replaced, your shop location, and when the vehicle will be ready.' },
  ],
};
