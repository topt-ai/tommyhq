import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({
    eyebrow: 'Agencia de marketing en San Salvador',
    headline: 'Sin intermediarios. Sin vendedores.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
