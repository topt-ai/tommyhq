import { MetadataRoute } from 'next';
import { CATEGORIES, categoryPath, servicePath } from '@/lib/es/services';
import { AREAS, AREAS_ENABLED, areaPath } from '@/lib/es/areas';

const baseUrl = 'https://www.tommyhq.com';

const languages = {
  'en-US': `${baseUrl}/`,
  'es-SV': `${baseUrl}/es-sv`,
  'x-default': `${baseUrl}/`,
};

const aiSeoLanguages = {
  'en-US': `${baseUrl}/ai-seo`,
  'es-SV': `${baseUrl}/es-sv/seo-para-ia`,
  'x-default': `${baseUrl}/ai-seo`,
};

// Date each page's content last really changed. Update a date only when that page's
// content changes, never on every deploy (Google ignores dates that always move).
const UPDATED = {
  home: '2026-12-22',
  services: '2026-10-09',
  pages: '2026-10-09',
  contact: '2026-12-22',
  legal: '2026-12-22',
  aiSeo: '2026-12-22',
};

// Only real, indexable pages. Service pages come from lib/es/services.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified: string = UPDATED.pages): MetadataRoute.Sitemap[number] => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  });

  return [
    { ...page('/', 1, UPDATED.home), alternates: { languages } },
    { ...page('/es-sv', 1, UPDATED.home), alternates: { languages } },
    ...CATEGORIES.flatMap((c) => [
      page(categoryPath(c), 0.9, UPDATED.services),
      ...c.services.map((s) => page(servicePath(c, s), 0.8, UPDATED.services)),
    ]),
    { ...page('/ai-seo', 0.9, UPDATED.aiSeo), alternates: { languages: aiSeoLanguages } },
    { ...page('/es-sv/seo-para-ia', 0.9, UPDATED.aiSeo), alternates: { languages: aiSeoLanguages } },
    page('/es-sv/proyectos', 0.7),
    ...(AREAS_ENABLED ? [page('/es-sv/zonas', 0.7), ...AREAS.map((a) => page(areaPath(a), 0.7))] : []),
    page('/es-sv/nosotros', 0.6),
    page('/es-sv/contacto', 0.6, UPDATED.contact),
    page('/es-sv/politicas', 0.3, UPDATED.legal),
    page('/es-sv/terminos', 0.3, UPDATED.legal),
  ];
}
