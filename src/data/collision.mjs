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
  metaDescription: 'Sublet OEM programming, ADAS calibration, pre and post-repair scans, SRS and electrical diagnostics to one partner. Mobile to body shops from Arlington to Olympia.',
  lede: 'One sublet for programming, calibrations, scans, SRS and electrical. At your shop, or at our Lynnwood center.',
  hero: 'adas-gti-target-stand',
  partners: ['Collision repair centers', 'Dealership body shops', 'Used-car retailers and reconditioning', 'Fleets'],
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
    { q: 'Do you work with dealerships and used-car reconditioning centers?', a: 'Yes. We work with dealerships, their body shops, and used-car retailers and reconditioning lots, on any of the [makes we support](/manufacturers.html).' },
    { q: 'What paperwork do we get?', a: 'Scan reports and completion results for the work performed, for your repair order and estimate.' },
    { q: 'Do we still need the dealer for programming?', a: 'Often not. We use factory software for each make. Some jobs depend on the module and on what the manufacturer allows, so we confirm against the VIN first.' },
    { q: 'What do you need to schedule a vehicle?', a: 'The VIN, the repair estimate or a list of what was replaced, your shop location, and when the vehicle will be ready.' },
  ],
};
