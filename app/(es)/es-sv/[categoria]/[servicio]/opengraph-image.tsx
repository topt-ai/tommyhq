import { renderShareImage, shareImageSize } from '@/components/ShareImage';
import { getService } from '@/lib/es/services';

export const alt = 'TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ categoria: string; servicio: string }> }) {
  const { categoria, servicio } = await params;
  const service = getService(categoria, servicio)?.service;
  return renderShareImage({
    eyebrow: service?.h1 ?? 'Agencia de marketing en San Salvador',
    headline: service?.headline ?? 'Domina tu mercado local.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
