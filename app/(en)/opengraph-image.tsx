import { renderShareImage, shareImageSize } from '@/components/ShareImage';

export const alt = 'TommyHQ, websites, local SEO and automations';
export const size = shareImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderShareImage({
    eyebrow: 'Websites · Local SEO · Automations',
    headline: "Rank high on Google. Run on autopilot.",
    footer: 'tommyhq.com',
  });
}
