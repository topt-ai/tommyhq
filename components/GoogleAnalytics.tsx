'use client';

import { useEffect } from 'react';
import Script from 'next/script';

// GA4. Set NEXT_PUBLIC_GA_ID (G-XXXXXXX) in the hosting env vars; without it nothing loads.
// Key events sent: whatsapp_click, phone_click, email_click and generate_lead (form sent).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag('event', name, params);
}

export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      const href = link?.getAttribute('href') ?? '';
      const params = { link_url: href, page_path: window.location.pathname };
      if (href.includes('wa.me/')) trackEvent('whatsapp_click', params);
      else if (href.startsWith('tel:')) trackEvent('phone_click', params);
      else if (href.startsWith('mailto:')) trackEvent('email_click', params);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
