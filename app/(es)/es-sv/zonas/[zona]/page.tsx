import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentPageES, SITE } from '@/components/es/ContentPageES';
import { faqSchema } from '@/lib/schema';
import { BUSINESS } from '@/lib/es/business';
import { AREAS, AREAS_ENABLED, areaPath, getArea } from '@/lib/es/areas';
import { lookupPath } from '@/lib/es/services';
import { pageMetadata } from '@/lib/es/metadata';

type Params = { params: Promise<{ zona: string }> };

export function generateStaticParams() {
  return AREAS_ENABLED ? AREAS.map((a) => ({ zona: a.slug })) : [];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const area = getArea((await params).zona);
  if (!area) return {};
  return pageMetadata({
    path: areaPath(area),
    title: area.title,
    description: area.description,
    shareTitle: `${area.h1} | TommyHQ`,
  });
}

export default async function AreaPage({ params }: Params) {
  const area = getArea((await params).zona);
  if (!area || !AREAS_ENABLED) notFound();

  const otherAreas = AREAS.filter((a) => a.slug !== area.slug).map((a) => ({
    name: a.name,
    summary: a.summary,
    path: areaPath(a),
  }));

  return (
    <ContentPageES
      crumbs={[
        { name: 'Inicio', path: '/es-sv' },
        { name: 'Zonas', path: '/es-sv/zonas' },
        { name: area.name, path: areaPath(area) },
      ]}
      h1={area.h1}
      headline={area.headline}
      intro={area.intro}
      visual="zonas"
      leadCards={{
        title: `Servicios para negocios en ${area.name}`,
        cards: area.services.map(lookupPath).filter((c) => c !== undefined),
      }}
      sections={area.sections}
      tailCards={{ title: 'Otras zonas que atendemos', cards: otherAreas }}
      faqTitle={`Preguntas frecuentes de negocios en ${area.name}`}
      faqs={area.faqs}
      schema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: area.h1,
          serviceType: 'Marketing digital',
          description: area.description,
          url: `${SITE}${areaPath(area)}`,
          provider: { '@id': BUSINESS.id },
          areaServed: { '@type': 'City', name: area.name },
        },
        faqSchema(area.faqs),
      ]}
    />
  );
}
