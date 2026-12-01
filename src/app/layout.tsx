import type { Metadata, Viewport } from 'next';
/* Self-hosted variable fonts (no Google Fonts request, nothing sent to a third party):
   Bricolage Grotesque for headings, Atkinson Hyperlegible Next for reading,
   JetBrains Mono only for cyber-speak (the jargon chips). */
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/atkinson-hyperlegible-next';
import '@fontsource-variable/jetbrains-mono';
import Interactions from '@/components/site/Interactions';
import RouteProgress from '@/components/site/RouteProgress';
import '@/styles/site.css';

export const metadata: Metadata = {
  // [CONFIRM: final domain for canonical and social links]
  metadataBase: new URL('https://www.cyberprotection.co.uk'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a1a3f',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        {/* lets the stylesheet hide scroll-reveal content only when JavaScript will reveal it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      {/* browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React loads; ignore those. Only applies to <body>'s own attributes. */}
      <body suppressHydrationWarning>
        {/* site-wide motion that lives across page changes */}
        <RouteProgress />
        <Interactions />
        {children}
      </body>
    </html>
  );
}
