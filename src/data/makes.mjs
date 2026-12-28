/**
 * Makes Kaizen supports (confirmed by Roy, 2026-12-17: "We support everything
 * except" a short list of exotics that are deliberately left out — do not add
 * them, and do not mention unsupported makes anywhere on the site).
 *
 * `platforms` names each manufacturer's own service software as publicly
 * documented by the OEM. Makes with a dedicated page (/makes/<slug>/) are
 * defined in src/data/make-pages.mjs.
 */
export const makeSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const m = (name, origin, platforms, group = '') => ({ name, slug: makeSlug(name), full: group ? `${name} (${group})` : name, origin, platforms, kaizenVerified: [] });

export const makes = [
  // Domestic
  m('Chevrolet', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('GMC', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Buick', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Cadillac', 'Domestic', ['Techline Connect', 'GDS2', 'SPS2'], 'GM'),
  m('Ford', 'Domestic', ['FDRS', 'FJDS', 'IDS (legacy)']),
  m('Lincoln', 'Domestic', ['FDRS', 'FJDS', 'IDS (legacy)'], 'Ford'),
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
  m('Nissan', 'Asian', ['CONSULT-III plus', 'CONSULT 4']),
  m('Infiniti', 'Asian', ['CONSULT-III plus', 'CONSULT 4'], 'Nissan'),
  m('Hyundai', 'Asian', ['GDS']),
  m('Genesis', 'Asian', ['GDS'], 'Hyundai'),
  m('Kia', 'Asian', ['KDS']),
  m('Mazda', 'Asian', ['MDARS', 'MDARS2', 'IDS']),
  m('Subaru', 'Asian', ['SSM3', 'SSM4', 'SSM5', 'GTS+']),
  m('Mitsubishi', 'Asian', ['MUT-III SE']),
  m('Isuzu', 'Asian', ['IDSS']), // Roy 2026-12-20
  // European
  m('BMW', 'European', ['ISTA', 'ISTA-P']),
  m('MINI', 'European', ['ISTA', 'ISTA-P'], 'BMW Group'),
  m('Rolls-Royce', 'European', ['ISTA', 'ISTA-P'], 'BMW Group'),
  m('Mercedes-Benz', 'European', ['XENTRY', 'DAS']),
  m('Volkswagen', 'European', ['ODIS']),
  m('Audi', 'European', ['ODIS'], 'Volkswagen Group'),
  m('Porsche', 'European', ['PIWIS']),
  m('Bentley', 'European', ['ODIS'], 'Volkswagen Group'),
  m('Volvo', 'European', ['VIDA']),
  m('Polestar', 'European', ['VIDA']),
  m('Land Rover', 'European', ['TOPiX', 'SDD'], 'JLR'),
  m('Jaguar', 'European', ['TOPiX', 'SDD'], 'JLR'),
  m('Fiat', 'European', ['wiTECH 2.0'], 'Stellantis'),
  m('Alfa Romeo', 'European', ['wiTECH 2.0'], 'Stellantis'),
  // Legacy and smaller makes (Roy 2026-12-20, fills the logo wall to 48)
  m('Pontiac', 'Domestic', ['GDS2', 'Tech2 (legacy)'], 'GM'),
  m('Saturn', 'Domestic', ['GDS2', 'Tech2 (legacy)'], 'GM'),
  m('Hummer', 'Domestic', ['GDS2', 'Tech2 (legacy)'], 'GM'),
  m('Oldsmobile', 'Domestic', ['Tech2 (legacy)'], 'GM'),
  m('Mercury', 'Domestic', ['IDS (legacy)'], 'Ford'),
  m('Plymouth', 'Domestic', ['DRBIII (legacy)'], 'Stellantis'),
  m('Scion', 'Asian', ['Techstream'], 'Toyota'),
  m('Daewoo', 'Asian', ['Tech2 (legacy)']),
  m('Saab', 'European', ['Tech2', 'GDS2']),
  m('Smart', 'European', ['XENTRY'], 'Mercedes-Benz'),
].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

export const makeNames = makes.map((x) => x.name);
export const makeBySlug = Object.fromEntries(makes.map((x) => [x.slug, x]));
