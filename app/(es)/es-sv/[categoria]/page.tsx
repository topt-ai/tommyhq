import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageES } from '@/components/es/ServicePageES';
import { CATEGORIES, categoryPath, getCategory } from '@/lib/es/services';
import { pageMetadata } from '@/lib/es/metadata';

type Params = { params: Promise<{ categoria: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const category = getCategory((await params).categoria);
  if (!category) return {};
  return pageMetadata({
    path: categoryPath(category),
    title: category.title,
    description: category.description,
    shareTitle: `${category.h1} | TommyHQ`,
  });
}

export default async function CategoryPage({ params }: Params) {
  const category = getCategory((await params).categoria);
  if (!category) notFound();
  return <ServicePageES category={category} />;
}
