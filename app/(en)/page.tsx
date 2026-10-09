import type { Metadata } from 'next';
import { OrganizationSchema } from '@/components/OrganizationSchema';
import { Navbar } from '@/components/en/Navbar';
import { Hero } from '@/components/en/Hero';
import { BrandMoment } from '@/components/en/BrandMoment';
import { Services } from '@/components/en/Services';
import { AISearch } from '@/components/en/AISearch';
import { SystemDiagram } from '@/components/en/SystemDiagram';
import { Work } from '@/components/en/Work';
import { Projects } from '@/components/en/Projects';
import { About } from '@/components/en/About';
import { Process } from '@/components/en/Process';
import { WhyUs } from '@/components/en/WhyUs';
import { FAQ } from '@/components/en/FAQ';
import { Contact } from '@/components/en/Contact';
import { Footer } from '@/components/en/Footer';

const TITLE = "TommyHQ | Systems that run while you don't have to";
const DESCRIPTION =
  'We build high-ranking websites that capture local leads, optimize your Google presence, and deploy custom automations.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'es-SV': '/es-sv',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'TommyHQ',
    locale: 'en_US',
    alternateLocale: ['es_SV'],
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Home() {
  return (
    <main className="flex flex-col w-full relative">
      <OrganizationSchema />
      <Navbar />
      <Hero />
      <BrandMoment />
      <Services />
      <AISearch />
      <SystemDiagram />
      <Work />
      <Projects />
      <About />
      <Process />
      <WhyUs />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
