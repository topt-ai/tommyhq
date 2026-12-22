import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'Que ChatGPT te recomiende a ti, TommyHQ';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({ eyebrow: 'SEO para IA', headline: 'Que ChatGPT te recomiende a ti.', footer: 'tommyhq.com' });
}
