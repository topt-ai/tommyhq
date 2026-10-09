import { renderShareImage, shareImageSize } from '@/components/ShareImage';
import { getCategory } from '@/lib/es/services';

export const alt = 'TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ categoria: string }> }) {
  const category = getCategory((await params).categoria);
  return renderShareImage({
    eyebrow: category?.h1 ?? 'Agencia de marketing en San Salvador',
    headline: category?.headline ?? 'Domina tu mercado local.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
