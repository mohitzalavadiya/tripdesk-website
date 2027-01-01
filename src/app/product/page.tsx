import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { APP_SIGNUP_URL, BRAND, CANONICAL_SITE_URL, PRODUCT_MODULES } from '@/lib/constants';
import {
  ArrowRight,
  Inbox,
  Compass,
  FileText,
  CalendarCheck,
  CreditCard,
  Globe,
} from 'lucide-react';

const PRODUCT_TITLE = 'Product Overview — Connected Travel Agency Platform';
const PRODUCT_OG_TITLE = `${PRODUCT_TITLE} | ${BRAND.name}`;
const PRODUCT_DESCRIPTION =
  'See how Your Travel Desk connects CRM enquiries, follow-ups, trip workspaces, quotations, bookings, rate sheets, finance, reports, and client portals in one platform.';
const PRODUCT_OG_IMAGE = `${CANONICAL_SITE_URL}/images/product/product-dashboard-showcase.webp`;

export const metadata: Metadata = {
  title: PRODUCT_TITLE,
  description: PRODUCT_DESCRIPTION,
  alternates: {
    canonical: '/product',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${CANONICAL_SITE_URL}/product`,
    title: PRODUCT_OG_TITLE,
    description: PRODUCT_DESCRIPTION,
    siteName: BRAND.name,
    images: [
      {
        url: PRODUCT_OG_IMAGE,
        width: 1600,
        height: 920,
        alt: 'Your Travel Desk Executive Dashboard Overview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PRODUCT_OG_TITLE,
    description: PRODUCT_DESCRIPTION,
    images: [PRODUCT_OG_IMAGE],
  },
};

const ARCHITECTURE_LAYERS = [
  {
    icon: Inbox,
    stage: '01 • Acquisition & CRM',
    title: 'Enquiries, Follow-ups & Customers',
    desc: 'Capture travel requirements, schedule pending/overdue follow-ups, log interaction history, and organize customer records.',
    href: '/features/crm',
  },
  {
    icon: Compass,
    stage: '02 • Trip Design',
    title: 'Trip Workspaces & Itineraries',
    desc: 'Convert qualified enquiries into multi-day trips with destinations, day-wise schedules, hotels, vehicles, and traveler lists.',
    href: '/features/trips',
  },
  {
    icon: FileText,
    stage: '03 • Commercial Proposals',
    title: 'Quotations & Shareable Quotes',
    desc: 'Build trip-linked proposals with markups, discounts, and taxes. Share secure read-only links with your agency branding.',
    href: '/features/quotations',
  },
  {
    icon: CalendarCheck,
    stage: '04 • Fulfillment',
    title: 'Bookings, Operations & Vouchers',
    desc: 'Explicitly confirm bookings, track hotel confirmations and vehicle dispatches, and generate travel vouchers.',
    href: '/features/bookings',
  },
  {
    icon: CreditCard,
    stage: '05 • Finance & Visibility',
    title: 'Payments, Payables & Reports',
    desc: 'Record partial customer installments, track receivables and supplier payables, and export CSV/PDF summaries.',
    href: '/features/finance',
  },
  {
    icon: Globe,
    stage: '06 • Traveler Experience',
    title: 'Shared Quotation & Trip Portals',
    desc: 'Give travelers browser-based access to proposals, confirmed itineraries, and issued documents via tokenized links.',
    href: '/features/portals',
  },
];

export default function ProductPage() {
  return (
    <div className="bg-[#F7F5F0]">
      <section className="bg-[#F7F5F0] border-b border-[#E6E1D6] py-14 sm:py-20 lg:py-24">
        <Container size="default">
          <SectionHeading
            eyebrow="Platform Architecture"
            title="One connected workspace from first enquiry to confirmed trip."
            description={`${BRAND.name} brings CRM, itinerary planning, quotations, bookings, rate sheets, finance tracking, and traveler portals together under a single agency login. Currently free to use.`}
            titleAs="h1"
          />

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal>
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button href="/request-demo" variant="outline" size="lg">
              <span>{BRAND.secondaryCta}</span>
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-[#15283F] text-white">
        <Container size="default">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
              How Everything Connects
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Six linked layers built for travel operations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <Link
                  key={layer.stage}
                  href={layer.href}
                  className="group rounded-2xl border border-white/15 bg-white/10 p-6 hover:bg-white/15 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC]">
                      {layer.stage}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {layer.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {layer.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#A5B4FC]">
                    <span>Explore module</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
                Executive Control
              </span>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
                Live dashboard built from your real agency records.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Track bookings, customer collections, pending receivables, supplier payables, and enquiry-to-booking conversion trends across selectable time ranges—scoped strictly to your agency with role-based permissions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/features"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4F46E5] hover:underline"
                >
                  <span>Browse all {PRODUCT_MODULES.length} verified modules</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white shadow-lg p-2 sm:p-3">
                <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-xl bg-[#F4F7FA]">
                  <Image
                    src="/images/product/product-dashboard-showcase.webp"
                    alt="Your Travel Desk Executive Dashboard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
