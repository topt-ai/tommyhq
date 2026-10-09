import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({
    eyebrow: 'Zonas que atendemos desde San Salvador',
    headline: 'Cerca de ti, aunque no estemos en tu calle.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
