import type { Metadata } from 'next';

// Title, description, canonical and share tags for a Spanish page.
export function pageMetadata({ path, title, description, shareTitle }: { path: string; title: string; description: string; shareTitle?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'TommyHQ',
      locale: 'es_SV',
      title: shareTitle ?? title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle ?? title,
      description,
    },
  };
}
