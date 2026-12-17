/**
 * Makes Kaizen supports (confirmed by Roy, 2026-12-17: "We support everything
 * except" a short list of exotics that are deliberately left out — do not add
 * them, and do not mention unsupported makes anywhere on the site).
 *
 * `platforms` names each manufacturer's own service software as publicly
 * documented by the OEM. `kaizenVerified` can hold job-level capabilities
 * once Kaizen wants a dedicated page per make.
 */
const m = (name, origin, platforms, group = '') => ({ name, full: group ? `${name} (${group})` : name, origin, platforms, kaizenVerified: [] });

export const makes = [
  // Domestic
  m('Chevrolet', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('GMC', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Buick', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Cadillac', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Ford', 'Domestic', ['FDRS', 'IDS (legacy)']),
  m('Lincoln', 'Domestic', ['FDRS', 'IDS (legacy)'], 'Ford'),
  m('Chrysler', 'Domestic', ['wiTECH 2.0'], 'Stellantis'),
  m('Dodge', 'Domestic', ['wiTECH 2.0'], 'Stellantis'),
  m('Jeep', 'Domestic', ['wiTECH 2.0'], 'Stellantis'),
  m('Ram', 'Domestic', ['wiTECH 2.0'], 'Stellantis'),
  m('Tesla', 'Domestic', ['Toolbox 3']),
  // Asian
  m('Toyota', 'Asian', ['Techstream', 'GTS+']),
  m('Lexus', 'Asian', ['Techstream', 'GTS+'], 'Toyota'),
  m('Honda', 'Asian', ['i-HDS']),
  m('Acura', 'Asian', ['i-HDS'], 'Honda'),
  m('Nissan', 'Asian', ['CONSULT-III plus']),
  m('Infiniti', 'Asian', ['CONSULT-III plus'], 'Nissan'),
  m('Hyundai', 'Asian', ['GDS']),
  m('Genesis', 'Asian', ['GDS'], 'Hyundai'),
  m('Kia', 'Asian', ['KDS']),
  m('Mazda', 'Asian', ['MDARS']),
  m('Subaru', 'Asian', ['SSM4', 'SSM5']),
  m('Mitsubishi', 'Asian', ['MUT-III']),
  // European
  m('BMW', 'European', ['ISTA']),
  m('MINI', 'European', ['ISTA'], 'BMW Group'),
  m('Rolls-Royce', 'European', ['ISTA'], 'BMW Group'),
  m('Mercedes-Benz', 'European', ['XENTRY']),
  m('Volkswagen', 'European', ['ODIS']),
  m('Audi', 'European', ['ODIS'], 'Volkswagen Group'),
  m('Porsche', 'European', ['PIWIS']),
  m('Bentley', 'European', ['ODIS'], 'Volkswagen Group'),
  m('Volvo', 'European', ['VIDA']),
  m('Land Rover', 'European', ['Pathfinder', 'SDD (legacy)'], 'JLR'),
  m('Jaguar', 'European', ['Pathfinder', 'SDD (legacy)'], 'JLR'),
  m('Fiat', 'European', ['wiTECH 2.0'], 'Stellantis'),
  m('Alfa Romeo', 'European', ['wiTECH 2.0'], 'Stellantis'),
];

export const makeNames = makes.map((x) => x.name);
