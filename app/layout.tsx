import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL('https://orindle.com'),
  title: {
    default: 'Orindle™ | Premium Websites That Turn Visitors Into Clients',
    template: '%s | Orindle™',
  },
  description: 'We build premium, conversion-focused websites for service businesses, creators, consultants, and brands that want more leads and bookings.',
  keywords: ['premium websites', 'conversion focused websites', 'website design agency', 'service business websites', 'creator websites', 'consultant websites', 'brand websites'],
  authors: [{ name: 'Orindle' }],
  creator: 'Orindle',
  alternates: {
    canonical: 'https://orindle.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://orindle.com',
    siteName: 'Orindle',
    title: 'Orindle™ | Premium Websites That Turn Visitors Into Clients',
    description: 'We build premium, conversion-focused websites for service businesses, creators, consultants, and brands that want more leads and bookings.',
    images: [
      {
        url: 'https://i.imgur.com/YYKXsl6.png',
        width: 1200,
        height: 630,
        alt: 'Orindle - Premium Websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orindle™ | Premium Websites That Turn Visitors Into Clients',
    description: 'We build premium, conversion-focused websites for service businesses, creators, consultants, and brands that want more leads and bookings.',
    images: ['https://i.imgur.com/YYKXsl6.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: 'https://i.imgur.com/YYKXsl6.png',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-black text-white antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
