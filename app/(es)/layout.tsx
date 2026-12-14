import type { Metadata } from 'next';
import '../globals.css';
import { dmSans, dmSerifDisplay, jetbrainsMono, shipporiMincho } from '@/lib/fonts';
import { LocalBusinessSchema } from '@/components/LocalBusinessSchema';
import { ClientRoot } from '@/components/ClientRoot';
import { ThemeScript } from '@/components/ThemeScript';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';

// Page-specific title, description, canonical and hreflang live in each page's
// metadata so subpages never inherit the home page's canonical.
export const metadata: Metadata = {
  metadataBase: new URL('https://www.tommyhq.com'),
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${dmSans.variable} ${dmSerifDisplay.variable} ${jetbrainsMono.variable} ${shipporiMincho.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="antialiased font-sans bg-brand-bg text-brand-primary min-h-screen flex flex-col selection:bg-brand-accent selection:text-white">
        <LocalBusinessSchema />
        <ClientRoot>{children}</ClientRoot>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
