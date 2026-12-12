import { business } from '@/data/business';

/** Absolute URL for a path, or undefined while the production domain is unset. */
export function absoluteUrl(path: string, site: URL | undefined): string | undefined {
  return site ? new URL(path, site).href : undefined;
}

/** Business entity. No ratings, reviews, opening hours or credentials are included. */
export function organizationSchema(site: URL | undefined) {
  const url = absoluteUrl('/', site);
  const { address } = business;
  const localityLine = [address.locality, address.city].filter(Boolean).join(', ');
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    ...(url && { '@id': `${url}#organization`, url }),
    name: business.name,
    description: business.description,
    telephone: business.phone.e164,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      ...(localityLine && { addressLocality: localityLine }),
      addressRegion: address.region,
      addressCountry: address.countryCode,
      ...(address.streetAddress && { streetAddress: address.streetAddress }),
      ...(address.postalCode && { postalCode: address.postalCode }),
    },
    areaServed: business.areaServed.map((name) => ({ '@type': 'Place', name })),
    ...(business.mapsUrl && { hasMap: business.mapsUrl }),
    knowsAbout: [
      'Architectural design',
      'Building planning',
      'Interior design',
      '3D architectural visualisation',
      'Kerala architecture',
    ],
  };
}

export function websiteSchema(site: URL | undefined) {
  const url = absoluteUrl('/', site);
  if (!url) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    name: business.name,
    inLanguage: 'en-IN',
    publisher: { '@id': `${url}#organization` },
  };
}

export function serviceSchema(
  { name, description, path }: { name: string; description: string; path: string },
  site: URL | undefined,
) {
  const url = absoluteUrl(path, site);
  const home = absoluteUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    ...(url && { url }),
    provider: home
      ? { '@id': `${home}#organization` }
      : { '@type': 'ProfessionalService', name: business.name },
    areaServed: business.areaServed.map((n) => ({ '@type': 'Place', name: n })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[], site: URL | undefined) {
  if (!site) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site).href,
    })),
  };
}
