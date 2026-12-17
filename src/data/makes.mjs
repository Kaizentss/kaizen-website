/**
 * Manufacturers Kaizen lists as supported on its previous website.
 *
 * `platforms` names the manufacturer's own service software as publicly
 * documented by each OEM. It describes the ecosystem, NOT Kaizen's
 * subscriptions. `kaizenVerified` holds capabilities Kaizen has confirmed;
 * leave it empty until confirmed (see docs/OPEN-QUESTIONS.md). Only makes with
 * verified capabilities should get a dedicated manufacturer page.
 */
export const makes = [
  { name: 'GM', full: 'General Motors (Chevrolet, GMC, Buick, Cadillac)', origin: 'Domestic', platforms: ['Techline Connect', 'SPS2'], kaizenVerified: [] },
  { name: 'Ford', full: 'Ford and Lincoln', origin: 'Domestic', platforms: ['Ford Diagnosis and Repair System (FDRS)', 'IDS (legacy)'], kaizenVerified: [] },
  { name: 'Stellantis', full: 'Chrysler, Dodge, Jeep and Ram', origin: 'Domestic', platforms: ['wiTECH 2.0'], kaizenVerified: [] },
  { name: 'Toyota', full: 'Toyota', origin: 'Asian', platforms: ['Techstream', 'GTS+'], kaizenVerified: [] },
  { name: 'Honda', full: 'Honda', origin: 'Asian', platforms: ['i-HDS'], kaizenVerified: [] },
  { name: 'Nissan', full: 'Nissan', origin: 'Asian', platforms: ['CONSULT-III plus'], kaizenVerified: [] },
  { name: 'Hyundai', full: 'Hyundai', origin: 'Asian', platforms: ['GDS'], kaizenVerified: [] },
  { name: 'Kia', full: 'Kia', origin: 'Asian', platforms: ['KDS'], kaizenVerified: [] },
  { name: 'BMW', full: 'BMW', origin: 'European', platforms: ['ISTA'], kaizenVerified: [] },
  { name: 'Mercedes-Benz', full: 'Mercedes-Benz', origin: 'European', platforms: ['XENTRY'], kaizenVerified: [] },
  { name: 'Volkswagen', full: 'Volkswagen', origin: 'European', platforms: ['ODIS'], kaizenVerified: [] },
  { name: 'Audi', full: 'Audi', origin: 'European', platforms: ['ODIS'], kaizenVerified: [] },
];

export const makeNames = makes.map((m) => m.name);
