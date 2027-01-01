import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ScreenshotFrame } from '@/components/ui/ScreenshotFrame';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import {
  APP_SIGNUP_URL,
  BRAND,
  CANONICAL_SITE_URL,
} from '@/lib/constants';
import {
  ArrowRight,
  ChevronRight,
  AlertCircle,
  FileCheck2,
  Map,
} from 'lucide-react';

const PAGE_URL = `${CANONICAL_SITE_URL}/travel-quotation-and-itinerary-management`;

export const metadata: Metadata = {
  title: 'Travel Quotation & Itinerary Software',
  description:
    'Build day-wise travel itineraries, link hotel rate sheets and vehicles, prepare quotes with markups and taxes, and share branded client links free of charge.',
  alternates: {
    canonical: '/travel-quotation-and-itinerary-management',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: PAGE_URL,
    title: 'Travel Quotation & Itinerary Management Software | Your Travel Desk',
    description:
      'Connect day-wise tour planning directly with quotation costing, snapshot pricing, agency branding, and shareable client links — without subscription fees.',
    siteName: BRAND.name,
    images: [
      {
        url: `${CANONICAL_SITE_URL}/images/product/product-quotations-showcase.webp`,
        width: 1600,
        height: 920,
        alt: 'Your Travel Desk Travel Quotation and Itinerary Management screen',
      },
    ],
  },
};

const QUOTING_PROBLEMS = [
  {
    title: 'Word itineraries disconnected from Excel costing',
    detail:
      'Updating a hotel night or vehicle upgrade means changing both the client itinerary document and the costing sheet separately — inviting mismatches.',
  },
  {
    title: 'Margin and markup errors during revisions',
    detail:
      'When travelers request a second option or adjust passenger counts, manual spreadsheet formulas break easily and erode agency margin.',
  },
  {
    title: 'Lost quotation versions over email and chat',
    detail:
      'Teams struggle to confirm which PDF revision was sent, whether the client viewed it, and what rates were promised weeks later.',
  },
];

const QUOTATION_STATUSES = [
  'Draft',
  'Sent',
  'Viewed',
  'Accepted',
  'Rejected',
  'Expired',
  'Cancelled',
] as const;

const ILLUSTRATIVE_QUOTE_STEPS = [
  { label: 'Hotel stays (linked room & meal plan)', amount: 'Example: ₹42,000', note: 'Pulled from trip stays / rate sheet' },
  { label: 'Vehicle & transfers', amount: 'Example: ₹16,500', note: 'Matched to trip route & pax count' },
  { label: 'Sightseeing & activities', amount: 'Example: ₹8,500', note: 'Optional day-wise add-ons' },
  { label: 'Line-item subtotal', amount: '₹67,000', note: 'Calculated automatically' },
  { label: 'Configured agency markup', amount: '+10% (₹6,700)', note: 'Percentage or configured markup' },
  { label: 'Optional discount & applicable tax/GST field', amount: 'Configured per quote', note: 'Consult your CA for applicable tax rules' },
];

const PAGE_FAQS = [
  {
    question: 'Can I create travel quotations directly from a trip itinerary?',
    answer:
      'Yes. Once a trip workspace includes destinations, day-wise itinerary items, hotels, vehicles, or activities, you can assemble a quotation directly from that trip costing with configurable markups, discounts, and tax fields.',
  },
  {
    question: 'What happens if I update a master hotel rate after sending a quote?',
    answer:
      'Sent quotations preserve line-item snapshots so previously shared client proposals remain accurate and are not silently altered by later updates to your master rate library.',
  },
  {
    question: 'Can I reuse day-wise itineraries for popular destinations?',
    answer:
      'Yes. You can save structured itinerary days as reusable day templates and apply day or package templates to new trips instead of drafting repeat routes from scratch.',
  },
  {
    question: 'How do clients view quotations and confirmed trip details?',
    answer:
      'You can share a read-only Quotation Share Portal link (app.yourtraveldesk.in/q/[token]) carrying your agency name and logo. Once a booking is confirmed, you can share a Traveler Trip Portal link (app.yourtraveldesk.in/trip/[token]) with itinerary and issued travel documents.',
  },
  {
    question: 'Does sending or accepting a quotation automatically confirm a booking?',
    answer:
      'No. A quotation tracks Draft, Sent, Viewed, Accepted, Rejected, Expired, and Cancelled statuses separately. A confirmed booking is created explicitly when you confirm it from the accepted quotation or trip workspace.',
  },
  {
    question: 'Is there an AI itinerary builder or live hotel API inside quotations?',
    answer:
      'No. Your Travel Desk builds accurate, agency-controlled itineraries using your own structured destinations, reusable day/package templates, hotel rate sheets, and maintained vehicle and activity records — not AI guesses or third-party live inventory APIs.',
  },
];

export default function TravelQuotationItineraryPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Travel Quotation & Itinerary Management',
        item: PAGE_URL,
      },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PAGE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="bg-[#F7F5F0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      {/* Hero (Deep Navy) */}
      <section className="bg-[#15283F] text-white py-14 sm:py-20 lg:py-24">
        <Container size="default">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#A5B4FC]">Quotations &amp; Itineraries</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC] mb-4">
                <span>Trip Planning &amp; Costing • Free to Use</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                Travel Quotation &amp; Day&#8209;Wise Itinerary Management Software.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                Plan structured day-by-day itineraries using reusable templates, your hotel rate sheets, and vehicle records, calculate markups and taxes accurately, and share agency-branded proposal links with travelers.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal className="w-full sm:w-auto">
                  <span>{BRAND.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
                <Button href="/request-demo" variant="outlineDark" size="lg" className="w-full sm:w-auto">
                  <span>{BRAND.secondaryCta}</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0E1C2E] shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-300 truncate">
                    app.yourtraveldesk.in/quotations
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A5B4FC]">
                    Quotations
                  </span>
                </div>
                <div className="relative aspect-[16/9.5] w-full bg-[#F7F5F0]">
                  <Image
                    src="/images/product/product-quotations-showcase.webp"
                    alt="Your Travel Desk travel quotation and proposal builder screen"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Problem Strip (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Why Separate Docs &amp; Sheets Fail
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
              Stop re-building itineraries and fixing manual quote math.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUOTING_PROBLEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E6E1D6] bg-white p-6"
              >
                <AlertCircle className="h-5 w-5 text-[#4F46E5] mb-3" />
                <h3 className="text-base font-bold text-[#15283F]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Connected Trip & Quotation Flow (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white">
        <Container size="default">
          <div className="space-y-14 sm:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
                  Step 01 • Trip Workspaces
                </span>
                <h2 className="mt-2 font-editorial text-2xl sm:text-4xl font-semibold text-white">
                  Build day-wise itineraries with reusable templates.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Structure destinations, reorder itinerary days and activities, attach adult/child/infant traveler lists, and reuse saved day or package templates across repeat holiday routes.
                </p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href="/features/trips"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#A5B4FC] hover:text-white"
                  >
                    <span>Trip Module Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/blog/structuring-multi-day-travel-itineraries"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[#A5B4FC] underline"
                  >
                    <span>Itinerary Structure Guide</span>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotFrame
                  imageSrc="/images/product/product-trips-showcase.webp"
                  imageAlt="Your Travel Desk day-wise trip workspace and itinerary builder"
                  title="Trip Workspaces & Itineraries"
                  badge="Verified Screen"
                  aspectRatio="video"
                  className="border-white/15 shadow-black/40"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 lg:order-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
                  Step 02 • Rate-Sheet Grounding
                </span>
                <h2 className="mt-2 font-editorial text-2xl sm:text-4xl font-semibold text-white">
                  Keep hotels, rooms, vehicles, and rates ready to apply.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Store your contracted hotel tariffs, meal plans, vehicle categories, sightseeing activities, and supplier contacts cleanly so every quote starts from reliable internal costing rather than old PDFs.
                </p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href="/features/suppliers"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#A5B4FC] hover:text-white"
                  >
                    <span>Suppliers &amp; Rate Sheets</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/blog/organizing-hotel-vehicle-rate-sheets"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[#A5B4FC] underline"
                  >
                    <span>Rate-Sheet Guide</span>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 lg:order-1">
                <ScreenshotFrame
                  imageSrc="/images/product/product-hotels-showcase.webp"
                  imageAlt="Your Travel Desk hotel directory and rate sheets screen"
                  title="Hotels & Rate Library"
                  badge="Verified Screen"
                  aspectRatio="video"
                  className="border-white/15 shadow-black/40"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Worked Illustrative Costing + Status Tracking (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
                Illustrative Costing Breakdown
              </span>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
                Snapshot quotations with clear markups, discounts, and taxes.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Below is an <strong>illustrative example</strong> showing how trip line items flow into a structured quotation snapshot. Sent quotes preserve their pricing even if master rates change later.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-600 mr-1">Statuses:</span>
                {QUOTATION_STATUSES.map((st, idx) => (
                  <React.Fragment key={st}>
                    <span className="rounded-full border border-[#E6E1D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#15283F]">
                      {st}
                    </span>
                    {idx < QUOTATION_STATUSES.length - 1 && (
                      <span className="text-slate-400 text-xs" aria-hidden="true">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/blog/preparing-accurate-travel-quotations"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4F46E5] hover:underline"
                >
                  <span>Read: Preparing Accurate Travel Quotations</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E6E1D6] bg-white overflow-hidden shadow-2xs">
                <div className="px-5 py-3.5 bg-[#15283F] text-white flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Sample Quotation Flow
                  </span>
                  <span className="text-[11px] font-medium text-[#A5B4FC]">
                    Illustrative Only
                  </span>
                </div>
                <div className="divide-y divide-[#E6E1D6]">
                  {ILLUSTRATIVE_QUOTE_STEPS.map((step) => (
                    <div key={step.label} className="px-5 py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-[#15283F]">{step.label}</p>
                        <p className="text-[11px] text-slate-600">{step.note}</p>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#15283F] whitespace-nowrap">
                        {step.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Client-Facing Portals Strip */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] mb-4">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#15283F]">
                  Shareable Quotation Portal
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Send travelers a clean, read-only proposal link displaying your itinerary breakdown, agency name, logo, and quoted pricing snapshot — no bulky PDF revision chains.
                </p>
              </div>
              <p className="mt-4 text-xs font-mono text-slate-500">
                app.yourtraveldesk.in/q/[token]
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] mb-4">
                  <Map className="h-5 w-5" />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#15283F]">
                  Traveler Trip Portal
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  After you explicitly confirm a booking from an accepted quotation, share one secure link giving travelers their confirmed itinerary, booking details, and issued vouchers.
                </p>
              </div>
              <p className="mt-4 text-xs font-mono text-slate-500">
                app.yourtraveldesk.in/trip/[token]
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="narrow">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
              Quotation &amp; Itinerary Software FAQs
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-8 shadow-2xs">
            <FaqAccordion items={PAGE_FAQS} allowMultiple />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
            <Link href="/travel-agency-management-software" className="text-[#4F46E5] hover:underline">
              Travel Agency Management Software →
            </Link>
            <Link href="/travel-agency-crm" className="text-[#4F46E5] hover:underline">
              Travel Agency CRM →
            </Link>
            <Link href="/features/portals" className="text-[#15283F] hover:text-[#4F46E5]">
              Client Portals →
            </Link>
          </div>
        </Container>
      </section>

      {/* CTA (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white text-center">
        <Container size="narrow">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Build cleaner itineraries and accurate travel quotations — free to use.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Keep trip planning, rate sheets, markups, and client proposals connected inside one workspace with no subscription fee.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal className="w-full sm:w-auto">
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button href="/request-demo" variant="outlineDark" size="lg" className="w-full sm:w-auto">
              <span>{BRAND.secondaryCta}</span>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
