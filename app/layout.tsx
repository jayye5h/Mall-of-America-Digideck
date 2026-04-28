import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mall of America — Interactive Sales Deck',
  description: '40M visitors. 520+ stores. 5.6M sq ft. The world\'s greatest retail destination.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Mall of America — Sales Deck',
    description: 'An immersive, interactive presentation for prospective tenants, sponsors, and event partners.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/playfairdisplay/v37/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvUDQ.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/outfit/v13/QGY_35QHgtrD9YLIxh5I-lxEuXWIa-a5tPvEaEo5YlE.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* Preconnect to font sources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Load only essential font weights, defer non-critical */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Outfit:wght@300;400;500&family=JetBrains+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
