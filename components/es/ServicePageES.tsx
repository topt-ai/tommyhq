import { ContentPageES, SITE } from '@/components/es/ContentPageES';
import { faqSchema } from '@/lib/schema';
import type { VisualKind } from '@/components/es/HeroVisualES';
import { BUSINESS } from '@/lib/es/business';
import { type Category, type Service, categoryPath, servicePath, lookupPath } from '@/lib/es/services';

// Category pages (/es-sv/paginas-web) and service pages (/es-sv/paginas-web/landing-pages).
export function ServicePageES({ category, service }: { category: Category; service?: Service }) {
  const page = service ?? category;
  const path = service ? servicePath(category, service) : categoryPath(category);

  const crumbs = [
    { name: 'Inicio', path: '/es-sv' },
    { name: category.name, path: categoryPath(category) },
    ...(service ? [{ name: service.name, path }] : []),
  ];

  return (
    <ContentPageES
      crumbs={crumbs}
      h1={page.h1}
      headline={page.headline}
      intro={page.intro}
      visual={service?.visual ?? (category.slug as VisualKind)}
      sections={page.sections}
      faqTitle={`Preguntas frecuentes sobre ${inSentence(page.name)}`}
      faqs={page.faqs}
      includes={!service && category.includes ? { title: 'Lo que incluye', items: category.includes } : undefined}
      leadCards={
        service || category.includes
          ? undefined
          : {
              title: `Servicios de ${inSentence(category.name)}`,
              cards: category.services.map((s) => ({ name: s.name, summary: s.summary, path: servicePath(category, s) })),
              previews: category.services.every((s) => s.preview)
                ? category.services.map((s) => ({
                    category: category.name,
                    name: s.name,
                    summary: s.summary,
                    path: servicePath(category, s),
                    scene: s.preview!.scene,
                    points: s.preview!.points,
                  }))
                : undefined,
              note: category.servicesNote,
            }
      }
      tailCards={
        service
          ? { title: 'También te puede servir', cards: service.related.map(lookupPath).filter((c) => c !== undefined) }
          : undefined
      }
      showAreas
      schema={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: page.h1,
          serviceType: page.name,
          description: page.description,
          url: `${SITE}${path}`,
          provider: { '@id': BUSINESS.id },
          areaServed: [
            { '@type': 'City', name: 'San Salvador' },
            { '@type': 'Country', name: 'El Salvador' },
          ],
        },
        faqSchema(page.faqs),
      ]}
    />
  );
}

// "Páginas web" -> "páginas web", but keep names that start with a brand or acronym ("Google Ads", "SEO local").
export function inSentence(name: string) {
  return /^(Google|Facebook|Meta|SEO|CRM)\b/.test(name) ? name : name[0].toLowerCase() + name.slice(1);
}
