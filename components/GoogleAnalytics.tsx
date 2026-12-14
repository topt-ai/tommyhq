'use client';

import { useEffect } from 'react';
import Script from 'next/script';

// The Google tag for GA4 (G-6Y07LB2ZN1), served by Google under the ID GTM-NSWW7CKB.
// Its settings live in GA4, so there is nothing to set up in Tag Manager.
// Events sent: whatsapp_click, phone_click, email_click and generate_lead (form sent).
// Mark those four as key events in GA4 > Admin > Events.
const TAG_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-NSWW7CKB';

type Gtag = (...args: unknown[]) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag('event', name, params);
}

export function GoogleAnalytics() {
  useEffect(() => {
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

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());`}
      </Script>
    </>
  );
}
