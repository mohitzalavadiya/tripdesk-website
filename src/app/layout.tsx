import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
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

const SEO_TITLE = `${BRAND.name} — Travel Agency Management Software with CRM`;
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
        url: `${CANONICAL_SITE_URL}/screenshots/dashboard.png`,
        width: 1920,
        height: 953,
        alt: 'Your Travel Desk Executive Dashboard Overview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [`${CANONICAL_SITE_URL}/screenshots/dashboard.png`],
  },
  alternates: {
    canonical: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: BRAND.name,
  url: CANONICAL_SITE_URL,
  operatingSystem: 'Web Browser (Cloud SaaS)',
  applicationCategory: 'BusinessApplication',
  description: SEO_DESCRIPTION,
  author: {
    '@type': 'Organization',
    name: BRAND.name,
    url: CANONICAL_SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#15283F] font-sans selection:bg-[#EEF2FF] selection:text-[#15283F]">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
