import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { HOME_FAQS } from '@/lib/es/homeFaqs';
import { faqSchema, webPageSchema } from '@/lib/schema';
import { NavbarES } from '@/components/es/NavbarES';
import { HeroES } from '@/components/es/HeroES';
import { BrandMomentES } from '@/components/es/BrandMomentES';
import { ServicesES } from '@/components/es/ServicesES';
import { AISearchES } from '@/components/es/AISearchES';
import { AutomationES } from '@/components/es/AutomationES';
import { WorkES } from '@/components/es/WorkES';
import { ProjectsES } from '@/components/es/ProjectsES';
import { AboutES } from '@/components/es/AboutES';
import { ProcessES } from '@/components/es/ProcessES';
import { WhyUsES } from '@/components/es/WhyUsES';
import { FAQES } from '@/components/es/FAQES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { AreasStripES } from '@/components/es/AreasStripES';
import { MapES } from '@/components/es/MapES';

const TITLE = 'Agencia de Marketing en San Salvador | Páginas Web, SEO Local y Google Ads | TommyHQ';
const DESCRIPTION =
  'Agencia de marketing en San Salvador: páginas web que posicionan, SEO local para aparecer primero en Google Maps, Google y Meta Ads, y automatizaciones.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/es-sv',
    languages: {
      'en-US': '/',
      'es-SV': '/es-sv',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    url: '/es-sv',
    siteName: 'TommyHQ',
    locale: 'es_SV',
    alternateLocale: ['en_US'],
    title: 'TommyHQ | Agencia de marketing en San Salvador',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TommyHQ | Agencia de marketing en San Salvador',
    description: DESCRIPTION,
  },
};

export default function HomeES() {
  return (
    <main className="flex flex-col w-full relative">
      <NavbarES />
      <HeroES />
      <BrandMomentES />
      <ServicesES />
      <AISearchES />
      <AutomationES />
      <WorkES />
      <ProjectsES />
      <AboutES />
      <ProcessES />
      <WhyUsES />
      <FAQES />
      <AreasStripES />
      <ContactES />
      <MapES />
      <FooterES />
      <JsonLd data={webPageSchema({ path: '/es-sv', name: TITLE, description: DESCRIPTION })} />
      <JsonLd data={faqSchema(HOME_FAQS)} />
    </main>
  );
}
