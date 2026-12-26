import type { Metadata, Viewport } from 'next';
import { Archivo, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

// No 400 on purpose: like the reference, body copy resolves to Medium.
const inter = Inter({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400'],
  adjustFontFallback: false,
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Position Xero | Experience Recreation',
  description:
    'Web design and SEO for South African businesses. Independent Next.js, Three.js, and GSAP scroll-driven 3D experience recreation.',
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      noimageindex: true,
    },
  },
  openGraph: {
    title: 'Position Xero | Experience Recreation',
    description:
      'Independent Next.js, Three.js, and GSAP scroll-driven 3D experience recreation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Position Xero | Experience Recreation',
    description:
      'Independent Next.js, Three.js, and GSAP scroll-driven 3D experience recreation.',
  },
};

export const viewport: Viewport = {
  themeColor: '#05070A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#05070A] text-[#F2F5F7] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
