'use client';

import { useEffect } from 'react';
import Script from 'next/script';

// Google Tag Manager container. GA4 and its tags are set up inside Tag Manager.
// Every event below goes to the dataLayer as a custom event, so a GTM
// "Custom Event" trigger with the same name can fire a GA4 event tag:
// whatsapp_click, phone_click, email_click and generate_lead (form sent).
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-NSWW7CKB';

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...params });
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
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
    </>
  );
}
