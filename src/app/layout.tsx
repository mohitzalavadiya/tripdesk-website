import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { CANONICAL_SITE_URL, BRAND } from '@/lib/constants';
import { AnalyticsConsent } from '@/components/analytics/AnalyticsConsent';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const SEO_TITLE = `Travel Agency Management Software | ${BRAND.name}`;
const SEO_DESCRIPTION =
  'Manage customer enquiries, CRM follow-ups, trips, quotations and bookings with Your Travel Desk. Travel agency management software, currently free to use.';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_SITE_URL),
  title: {
    default: SEO_TITLE,
    template: `%s | ${BRAND.name}`,
  },
  description: SEO_DESCRIPTION,
  keywords: [
    'travel agency management software',
    'travel agency CRM software',
    'travel enquiry management',
    'travel itinerary management software',
    'travel quotation software',
    'travel booking management software',
    'travel agency invoicing software',
    'tour operator software India',
  ],
  authors: [{ name: 'Your Travel Desk' }],
  creator: 'Your Travel Desk',
  publisher: 'Your Travel Desk',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo-mark.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/logo-mark.png', type: 'image/png', sizes: '512x512' },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: CANONICAL_SITE_URL,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    siteName: BRAND.name,
    images: [
      {
        url: `${CANONICAL_SITE_URL}/images/product/product-dashboard-showcase.webp`,
        width: 1600,
        height: 920,
        alt: 'Your Travel Desk Executive Dashboard Overview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [`${CANONICAL_SITE_URL}/images/product/product-dashboard-showcase.webp`],
  },
  alternates: {
    canonical: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${CANONICAL_SITE_URL}/#organization`,
      name: BRAND.name,
      url: CANONICAL_SITE_URL,
      email: BRAND.contactEmail,
      logo: `${CANONICAL_SITE_URL}/logo-mark.png`,
      sameAs: [
        BRAND.instagramUrl,
        BRAND.linkedinUrl,
        BRAND.facebookUrl,
      ],
      founder: {
        '@type': 'Person',
        name: 'Mohit Zalavadiya',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${CANONICAL_SITE_URL}/#website`,
      name: BRAND.name,
      url: CANONICAL_SITE_URL,
      publisher: { '@id': `${CANONICAL_SITE_URL}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_SITE_URL}/#software`,
      name: BRAND.name,
      url: CANONICAL_SITE_URL,
      operatingSystem: 'Web Browser (Cloud SaaS)',
      applicationCategory: 'BusinessApplication',
      description: SEO_DESCRIPTION,
      provider: { '@id': `${CANONICAL_SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${fraunces.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5072777128304113"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#15283F] font-sans selection:bg-[#EEF2FF] selection:text-[#15283F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#15283F] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollToTop />
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
