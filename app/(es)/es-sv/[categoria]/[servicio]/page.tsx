import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageES } from '@/components/es/ServicePageES';
import { CATEGORIES, getService, servicePath } from '@/lib/es/services';
import { pageMetadata } from '@/lib/es/metadata';

type Params = { params: Promise<{ categoria: string; servicio: string }> };

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) => c.services.map((s) => ({ categoria: c.slug, servicio: s.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { categoria, servicio } = await params;
  const found = getService(categoria, servicio);
  if (!found) return {};
  return pageMetadata({
    path: servicePath(found.category, found.service),
    title: found.service.title,
    description: found.service.description,
    shareTitle: `${found.service.h1} | TommyHQ`,
  });
}

export default async function ServicePage({ params }: Params) {
  const { categoria, servicio } = await params;
  const found = getService(categoria, servicio);
  if (!found) notFound();
  return <ServicePageES category={found.category} service={found.service} />;
}
