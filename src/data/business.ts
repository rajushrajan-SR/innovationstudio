/**
 * Single source of truth for business details.
 * Every page, the footer, the contact links and the structured data read from here.
 *
 * Items marked PROVISIONAL must be confirmed by the client before launch.
 */

export const business = {
  name: 'Innovations Architectural Studio',
  shortName: 'Innovations',
  tagline: 'Architecture, building planning and interiors',
  description:
    'An architectural design and planning studio in Ezhupunna, Kochi, offering house design, building plans, permit drawing assistance, estimates, 3D visualisation and interior design across Kerala.',

  // PROVISIONAL: from the latest promotional material.
  phone: {
    display: '+91 70123 24410',
    e164: '+917012324410',
  },
  email: 'innovationsarchitecturalstudio@gmail.com',

  // PROVISIONAL: confirm the number is WhatsApp-enabled before launch.
  whatsapp: {
    number: '917012324410',
    message:
      'Hello Innovations Architectural Studio, I would like to discuss a building design or architectural project.',
  },

  address: {
    locality: 'Ezhupunna',
    city: 'Kochi',
    region: 'Kerala',
    regionCode: 'KL',
    country: 'India',
    countryCode: 'IN',
    // Add once confirmed. Leave empty to keep them off the site and out of structured data.
    streetAddress: '' as string,
    postalCode: '' as string,
  },

  // Add a Google Maps link once the exact studio location is confirmed.
  mapsUrl: '' as string,

  // Add only verified profiles. Empty entries are never rendered.
  social: {
    instagram: '' as string,
    facebook: '' as string,
    linkedin: '' as string,
    youtube: '' as string,
  },

  areaServed: ['Ezhupunna', 'Kochi', 'Ernakulam', 'Alappuzha', 'Kerala'],
} as const;

export const telHref = `tel:${business.phone.e164}`;
export const mailHref = `mailto:${business.email}`;
export const whatsappHref = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  business.whatsapp.message,
)}`;

export const locationLine = `${business.address.locality}, ${business.address.city}, ${business.address.region}`;

export const socialLinks = Object.entries(business.social)
  .filter(([, url]) => Boolean(url))
  .map(([network, url]) => ({ network, url: url as string }));
