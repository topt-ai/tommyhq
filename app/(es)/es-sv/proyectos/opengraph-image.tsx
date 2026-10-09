import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'Proyectos de TommyHQ, agencia de marketing en San Salvador';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({
    eyebrow: 'Proyectos de diseño web y SEO local',
    headline: 'Trabajo real, para negocios reales.',
    footer: 'TommyHQ · San Salvador, El Salvador',
  });
}
