import { BUSINESS } from '@/lib/es/business';
import { ORG_ID, SITE, WEBSITE_ID } from '@/lib/schema';

// The company behind both sites. The Spanish site's local business points here
// as its parent organization.
export function OrganizationSchema() {
  const sameAs = [BUSINESS.googleMapsUrl, ...BUSINESS.sameAs].filter(Boolean);

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'TommyHQ',
    url: `${SITE}/`,
    logo: `${SITE}/bimi-logo.svg`,
    email: BUSINESS.email,
    description:
      'TommyHQ builds high-ranking websites, local SEO and Google Business Profile optimization, Google and Meta ads, and custom automations for local businesses.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.phoneE164,
      email: BUSINESS.email,
      contactType: 'sales',
      availableLanguage: ['English', 'Spanish'],
    },
    subOrganization: { '@id': BUSINESS.id },
    ...(sameAs.length > 0 && { sameAs }),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: 'TommyHQ',
    inLanguage: ['en-US', 'es-SV'],
    publisher: { '@id': ORG_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}
