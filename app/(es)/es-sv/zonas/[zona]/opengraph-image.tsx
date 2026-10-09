import { renderShareImage, shareImageSize } from '@/components/ShareImage';
import { getArea } from '@/lib/es/areas';

export const alt = 'TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ zona: string }> }) {
  const area = getArea((await params).zona);
  return renderShareImage({
    eyebrow: area?.h1 ?? 'Agencia de marketing en San Salvador',
    headline: area?.headline ?? 'Domina tu mercado local.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
