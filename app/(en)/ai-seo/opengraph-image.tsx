import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'Get recommended by ChatGPT, TommyHQ';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({ eyebrow: 'AI SEO', headline: 'Get recommended by ChatGPT.', footer: 'tommyhq.com' });
}
