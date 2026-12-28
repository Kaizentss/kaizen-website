/**
 * JSON-LD builders. Everything is derived from src/data so structured data
 * always matches visible page content.
 *
 * LocalBusiness/AutomotiveBusiness with an address is emitted only when
 * site.address is set. Until a customer-facing address is confirmed the
 * business is described as an Organization with areaServed.
 */
import { site, deliveryModes } from '../data/site.mjs';
import { plain } from './html.mjs';

const ORG_ID = `${site.url}/#organization`;
const WEB_ID = `${site.url}/#website`;

export const abs = (path) => (path.startsWith('http') ? path : site.url + path);

/** The company, by id and by name, so a Service read on its own still names the one provider. */
export const orgRef = () => ({ '@type': 'Organization', '@id': ORG_ID, name: site.name });

const waAreas = () => [
  { '@type': 'State', name: 'Washington' },
  ...site.serviceArea.cities.map((c) => ({ '@type': 'City', name: `${c}, WA` })),
];

/** Founder, from site.founder (Roy's own wording). Same @id on every page. */
export function person() {
  return {
    '@type': 'Person',
    '@id': `${site.url}/about.html#founder`,
    name: site.founder.name,
    jobTitle: site.founder.jobTitle,
    url: abs('/about.html'),
    hasCredential: site.founder.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
    worksFor: { '@id': ORG_ID },
  };
}

export function organization() {
  const node = {
    '@type': site.address ? ['Organization', 'AutoRepair'] : 'Organization',
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
    alternateName: site.platformName,
    disambiguatingDescription: site.identity,
    url: site.url + '/',
    logo: { '@type': 'ImageObject', url: abs('/assets/img/kaizen-mark-512.png'), width: 512, height: 512 },
    image: abs('/assets/img/og-default.png'),
    description: 'Automotive technology specialists providing nationwide remote OEM programming, module programming, module cloning and diagnostic support, with local programming, electrical diagnostics and ADAS calibration services in Washington State.',
    telephone: site.phone.e164,
    email: site.email,
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: site.phone.e164,
      email: site.email,
      areaServed: 'US',
      availableLanguage: 'en',
      ...(site.remoteHours ? { hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: site.remoteHours.days, opens: site.remoteHours.opens, closes: site.remoteHours.closes } } : {}),
    }],
    areaServed: [{ '@type': 'Country', name: 'United States' }, ...waAreas()],
    knowsAbout: [
      'Remote OEM automotive programming', 'J2534 pass-thru programming', 'ECU, ECM and PCM programming',
      'BCM programming', 'TCM programming', 'Automotive module cloning', 'Bench programming',
      'Board-level module programming', 'Failed module recovery', 'Module coding and configuration',
      'Automotive electrical diagnostics', 'CAN bus network diagnostics', 'ADAS calibration',
      'Key and immobilizer programming',
    ],
  };
  node.hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: `${site.name} services`,
    itemListElement: deliveryModes.map((m) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: m.name, url: abs(m.href), areaServed: m.where === 'Nationwide' ? { '@type': 'Country', name: 'United States' } : { '@type': 'State', name: 'Washington' } },
    })),
  };
  if (site.foundingYear) node.foundingDate = String(site.foundingYear);
  if (site.foundingCity) node.foundingLocation = { '@type': 'Place', name: site.foundingCity };
  if (site.founder) node.founder = person();
  if (site.sameAs.length) node.sameAs = site.sameAs;
  if (site.address) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: [site.address.street, site.address.suite].filter(Boolean).join(', '),
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    };
    node.location = { '@type': 'Place', name: `${site.name} ${site.address.name}`, address: node.address };
    if (site.mapUrl) node.hasMap = site.mapUrl;
    if (site.openingHours) node.openingHours = site.openingHours;
  }
  return node;
}

export function website() {
  return { '@type': 'WebSite', '@id': WEB_ID, url: site.url + '/', name: site.name, publisher: { '@id': ORG_ID }, inLanguage: 'en-US' };
}

export function webPage({ path, title, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': abs(path) + '#webpage',
    url: abs(path),
    name: title,
    description,
    isPartOf: { '@id': WEB_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function service(s) {
  return {
    '@type': 'Service',
    '@id': abs(`/${s.slug}.html`) + '#service',
    name: s.name,
    serviceType: s.name,
    description: plain(s.lede),
    url: abs(`/${s.slug}.html`),
    provider: orgRef(),
    areaServed: s.scope === 'national' ? { '@type': 'Country', name: 'United States' } : waAreas(),
    audience: { '@type': 'BusinessAudience', audienceType: s.audience.join(', ') },
  };
}

export function faqPage(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain([f.a, f.list && `${f.list.join(f.stack ? '; ' : ', ')}.`, f.after].filter(Boolean).join(' ')) } })),
  };
}

export function article(a) {
  return {
    '@type': a.type === 'case-study' ? 'TechArticle' : 'Article',
    '@id': abs(a.path) + '#article',
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    datePublished: a.date,
    dateModified: a.updated || a.date,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: abs(a.path),
    isPartOf: { '@id': WEB_ID },
    ...(a.mentions?.length ? { mentions: a.mentions.map((id) => ({ '@id': abs(id) })) } : {}),
    ...(a.photos?.length ? { image: a.photos.map((p) => abs(`/assets/cases/${p.name}.jpg`)) } : {}),
    ...(a.about?.length ? { about: a.about.map((x) => ({ '@type': 'Thing', name: x })) } : {}),
  };
}

export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) };
}
