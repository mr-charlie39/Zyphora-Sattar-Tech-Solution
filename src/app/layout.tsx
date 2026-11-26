import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import HeaderTop from '@/components/layout/HeaderTop';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/ui/FloatingActions';
import CookieConsent from '@/components/ui/CookieConsent';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZYPHORA SATTAR - Best Software House in Pakistan | Web Development & IT Solutions',
  description:
    'ZYPHORA SATTAR is the BEST SOFTWARE HOUSE IN PAKISTAN offering professional Web Development, Mobile App Development, SEO, and Digital Solutions. Trusted by 40+ global clients. Get a FREE consultation today!',
  keywords: [
    'best software house in Pakistan',
    'top IT company Pakistan',
    'software development company Pakistan',
    'web development company Pakistan',
    'SEO services Pakistan',
    'mobile app development Pakistan',
    'digital solutions provider',
    'IT solutions company',
    'website development services',
    'top 10 Pakistani companies',
    'automation services Pakistan',
    'web design company Islamabad',
    'software house Islamabad',
  ],
  authors: [{ name: 'ZYPHORA SATTAR Tech Solutions' }],
  metadataBase: new URL('https://www.zyphorasattar.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/logos/logo-light.png', sizes: '32x32', type: 'image/png' },
      { url: '/logos/logo-light.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/logos/logo-light.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'ZYPHORA SATTAR - Best Software House in Pakistan | Web Development & IT Solutions',
    description:
      "Pakistan's BEST SOFTWARE HOUSE offering professional Web Development, Mobile App Development, SEO, and Digital Solutions. 5+ years of excellence. Contact us today!",
    url: 'https://www.zyphorasattar.com',
    siteName: 'ZYPHORA SATTAR Tech Solutions',
    locale: 'en_PK',
    type: 'website',
    images: [
      {
        url: '/logos/logo-light.png',
        width: 1200,
        height: 630,
        alt: 'ZYPHORA SATTAR Tech Solutions Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZYPHORA SATTAR - Best Software House in Pakistan',
    description:
      'Leading Software Development Company in Pakistan. Expert in Web & App Development. Get a FREE consultation!',
    images: ['/logos/logo-light.png'],
    site: '@zyphorasattar',
  },
  other: {
    'geo.region': 'PK-IS',
    'geo.placename': 'Islamabad',
    'geo.position': '33.6844;73.0479',
    ICBM: '33.6844, 73.0479',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'ZYPHORA SATTAR Tech Solutions',
  image: 'https://www.zyphorasattar.com/logos/logo-light.png',
  logo: 'https://www.zyphorasattar.com/logos/logo-light.png',
  url: 'https://www.zyphorasattar.com',
  telephone: '+92-335-9476448',
  email: 'abdulsattar1717asm@gmail.com',
  priceRange: '$$',
  description:
    'Best Software House in Pakistan offering professional web development, mobile app development, SEO services, and digital solutions. Trusted by 40+ global clients.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'F-10 Markaz',
    addressLocality: 'Islamabad',
    addressRegion: 'Islamabad Capital Territory',
    postalCode: '44000',
    addressCountry: 'PK',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '33.6844',
    longitude: '73.0479',
  },
  openingHours: 'Mo,Tu,We,Th,Fr,Sa 09:00-19:00',
  sameAs: [
    'https://www.instagram.com/zyphora_sattar_tech_solutions',
    'https://www.facebook.com/share/1EBURxkhW8/',
    'https://wa.me/923359476448',
    'https://www.linkedin.com/company/abdul-sattar-mehsud',
    'https://www.tiktok.com/@zyphora.sattar.tech',
  ],
  areaServed: ['Pakistan', 'UAE', 'USA', 'UK', 'Canada'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'IT Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Web Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Mobile App Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'SEO Services',
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Schema.org LocalBusiness JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <HeaderTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <CookieConsent />
      </body>
    </html>
  );
}
