import { MetadataRoute } from 'next';
import { CATEGORIES, categoryPath, servicePath } from '@/lib/es/services';
import { AREAS, AREAS_ENABLED, areaPath } from '@/lib/es/areas';

const baseUrl = 'https://www.tommyhq.com';

const languages = {
  'en-US': `${baseUrl}/`,
  'es-SV': `${baseUrl}/es-sv`,
  'x-default': `${baseUrl}/`,
};

// Only real, indexable pages. Service pages come from lib/es/services.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  });

  return [
    { ...page('/', 1), alternates: { languages } },
    { ...page('/es-sv', 1), alternates: { languages } },
    ...CATEGORIES.flatMap((c) => [page(categoryPath(c), 0.9), ...c.services.map((s) => page(servicePath(c, s), 0.8))]),
    page('/es-sv/proyectos', 0.7),
    ...(AREAS_ENABLED ? [page('/es-sv/zonas', 0.7), ...AREAS.map((a) => page(areaPath(a), 0.7))] : []),
    page('/es-sv/nosotros', 0.6),
    page('/es-sv/contacto', 0.6),
    page('/es-sv/politicas', 0.3),
  ];
}
