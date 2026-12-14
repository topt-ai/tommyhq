import { BUSINESS } from '@/lib/es/business';
import { CATEGORIES, categoryPath } from '@/lib/es/services';
import { ORG_ID, SITE, WEBSITE_ID } from '@/lib/schema';

// Business entity for the Spanish site, plus the WebSite it belongs to.
// Name, address, phone and hours must match the Google Business Profile exactly.
export function LocalBusinessSchema() {
  const sameAs = [BUSINESS.googleMapsUrl, ...BUSINESS.sameAs].filter(Boolean);

  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS.id,
    name: BUSINESS.name,
    description:
      'Agencia de marketing en San Salvador, El Salvador. Diseño de páginas web, SEO local y posicionamiento en Google Maps, publicidad en Google y Meta, y automatizaciones para negocios.',
    slogan: 'Domina tu mercado local.',
    url: BUSINESS.url,
    logo: `${SITE}/bimi-logo.svg`,
    image: `${SITE}/bimi-logo.svg`,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    priceRange: '$$',
    currenciesAccepted: 'USD',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.city,
      addressRegion: 'San Salvador',
      addressCountry: 'SV',
    },
    areaServed: [
      { '@type': 'City', name: 'San Salvador' },
      { '@type': 'Country', name: 'El Salvador' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '16:00' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.phoneE164,
      email: BUSINESS.email,
      contactType: 'customer service',
      areaServed: 'SV',
      availableLanguage: ['Spanish', 'English'],
    },
    knowsAbout: [
      'SEO local',
      'Google Business Profile',
      'Posicionamiento en Google Maps',
      'Diseño de páginas web',
      'Landing pages',
      'Desarrollo de apps web',
      'Google Ads',
      'Publicidad en Facebook e Instagram',
      'Automatización de procesos',
      'Chatbots de WhatsApp',
      'CRM',
      'Agentes de inteligencia artificial',
    ],
    parentOrganization: { '@type': 'Organization', '@id': ORG_ID, name: 'TommyHQ', url: `${SITE}/` },
    ...(BUSINESS.googleMapsUrl && { hasMap: BUSINESS.googleMapsUrl }),
    ...(sameAs.length > 0 && { sameAs }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de marketing',
      itemListElement: CATEGORIES.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: c.h1, url: `${SITE}${categoryPath(c)}` },
      })),
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: 'TommyHQ',
    inLanguage: ['es-SV', 'en-US'],
    publisher: { '@id': ORG_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}
