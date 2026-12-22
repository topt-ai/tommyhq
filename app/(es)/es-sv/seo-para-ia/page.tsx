import type { Metadata } from 'next';
import { AiSeoPage } from '@/components/AiSeoPage';
import { NavbarES } from '@/components/es/NavbarES';
import { ContactES } from '@/components/es/ContactES';
import { FooterES } from '@/components/es/FooterES';
import { pageMetadata } from '@/lib/es/metadata';
import { AI_SEO_EN, AI_SEO_ES as t } from '@/lib/aiSeo';

export const metadata: Metadata = {
  ...pageMetadata(t),
  alternates: { canonical: t.path, languages: { 'es-SV': t.path, 'en-US': AI_SEO_EN.path, 'x-default': AI_SEO_EN.path } },
};

export default function SeoParaIaPage() {
  return <AiSeoPage t={t} navbar={<NavbarES />} contact={<ContactES />} footer={<FooterES />} />;
}
