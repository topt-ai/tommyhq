import type { Metadata } from 'next';
import { AiSeoPage } from '@/components/AiSeoPage';
import { OrganizationSchema } from '@/components/OrganizationSchema';
import { Navbar } from '@/components/en/Navbar';
import { Contact } from '@/components/en/Contact';
import { Footer } from '@/components/en/Footer';
import { AI_SEO_EN as t, AI_SEO_ES } from '@/lib/aiSeo';

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  alternates: { canonical: t.path, languages: { 'en-US': t.path, 'es-SV': AI_SEO_ES.path, 'x-default': t.path } },
  openGraph: { type: 'website', url: t.path, siteName: 'TommyHQ', locale: 'en_US', title: t.shareTitle, description: t.description },
  twitter: { card: 'summary_large_image', title: t.shareTitle, description: t.description },
};

export default function AiSeoRoute() {
  return (
    <>
      <OrganizationSchema />
      <AiSeoPage t={t} navbar={<Navbar />} contact={<Contact />} footer={<Footer />} />
    </>
  );
}
