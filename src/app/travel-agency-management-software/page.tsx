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
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  XCircle,
  ShieldCheck,
  Users,
  Compass,
  Building2,
  CreditCard,
  TrendingUp,
} from 'lucide-react';

const PAGE_URL = `${CANONICAL_SITE_URL}/travel-agency-management-software`;

export const metadata: Metadata = {
  title: 'Travel Agency Management Software for India',
  description:
    'Manage travel enquiries, CRM follow-ups, day-wise itineraries, quotations, bookings, rate sheets, GST invoices, and payments in one free-to-use workspace.',
  alternates: {
    canonical: '/travel-agency-management-software',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: PAGE_URL,
    title: 'Travel Agency Management Software for India & Beyond | Your Travel Desk',
    description:
      'Replace scattered spreadsheets, Word itineraries, and chat threads with connected CRM, trips, quotations, bookings, invoices, and reports. Currently free to use.',
    siteName: BRAND.name,
    images: [
      {
        url: `${CANONICAL_SITE_URL}/images/product/product-dashboard-showcase.webp`,
        width: 1600,
        height: 920,
        alt: 'Your Travel Desk Travel Agency Management Software Dashboard',
      },
    ],
  },
};

const OPERATIONAL_PROBLEMS = [
  {
    title: 'Disconnected customer & trip data',
    detail:
      'Enquiries sit inside messaging threads while itineraries live in Word files, supplier tariffs stay in PDFs, and payment records sit in separate spreadsheets.',
  },
  {
    title: 'Manual re-entry from lead to booking',
    detail:
      'Consultants re-type traveler counts, hotel names, dates, and pricing figures repeatedly as a request moves from enquiry to quotation to booking and invoice.',
  },
  {
    title: 'No single view of receivables & payables',
    detail:
      'Tracking partial customer installments alongside pending supplier payables becomes error-prone as active departures grow across a month.',
  },
  {
    title: 'Heavy recurring software overhead',
    detail:
      'Many enterprise travel ERPs bundle complex GDS contracts and high per-seat subscriptions designed for large TMCs rather than independent agencies.',
  },
];

const WORKFLOW_PILLARS = [
  {
    icon: Users,
    step: '01',
    title: 'Built-in Travel CRM & Follow-ups',
    desc: 'Capture destination, dates, pax counts, and budget for every enquiry. Track pipeline stages from New to Converted (upon booking confirmation) with overdue and today follow-up queues.',
    href: '/travel-agency-crm',
    cta: 'Explore Travel Agency CRM',
  },
  {
    icon: Compass,
    step: '02',
    title: 'Day-Wise Itineraries & Trip Workspaces',
    desc: 'Organize destinations, day-by-day plans, reusable templates, traveler rosters, hotel stays, vehicles, and activities in one structured trip record.',
    href: '/travel-quotation-and-itinerary-management',
    cta: 'Explore Itinerary & Quotation Guide',
  },
  {
    icon: Building2,
    step: '03',
    title: 'Suppliers, Hotels, Vehicles & Rate Sheets',
    desc: 'Maintain your agency directory of destinations, hotel room types, meal plans, seasonal hotel rate sheets, vehicle categories, sightseeing activities, and supplier contacts.',
    href: '/features/suppliers',
    cta: 'View Suppliers & Rate Sheets',
  },
  {
    icon: CreditCard,
    step: '04',
    title: 'Bookings, Vouchers, Invoices & Payments',
    desc: 'Convert accepted quotations into confirmed bookings, coordinate hotel and vehicle confirmations, generate vouchers and tax/GST invoices, and log partial payments and supplier payables.',
    href: '/features/finance',
    cta: 'View Finance & Ledgers',
  },
  {
    icon: TrendingUp,
    step: '05',
    title: 'Executive Dashboard & CSV/PDF Reports',
    desc: 'Review booking counts, collections, pending receivables, supplier payables, gross profit, and enquiry conversion trends — exportable to CSV or PDF.',
    href: '/features/reports',
    cta: 'View Reports & Analytics',
  },
  {
    icon: ShieldCheck,
    step: '06',
    title: 'Client Portals & Staff Permissions',
    desc: 'Share tokenized read-only quotation and trip portals carrying your agency logo. Control view, edit, and export access for owners and staff with audit logs.',
    href: '/features/portals',
    cta: 'View Client & Trip Portals',
  },
];

const SCOPE_INCLUDED = [
  'Travel enquiry management, pipeline stages, follow-ups & interaction timeline',
  'Customer profiles linked to enquiries, trips, quotations & bookings',
  'Multi-day trip workspaces, day/package templates & traveler rosters',
  'Quotations with configurable markups, discounts, taxes & shareable client links',
  'Confirmed bookings, hotel/vehicle dispatches & travel voucher documents',
  'Suppliers, hotels, vehicles, activities & hotel rate-sheet directory',
  'Invoices with GST/tax fields, partial customer payment records & supplier payables',
  'Dashboard metrics, CSV/PDF exports, staff role permissions & agency audit logs',
];

const SCOPE_NOT_CLAIMED = [
  'Live GDS / flight / hotel booking APIs (Amadeus, Sabre, Travelport)',
  'Built-in payment gateway collection inside the app (payments are recorded, not charged)',
  'Automated WhatsApp Business API messaging or broadcast campaigns',
  'AI-generated itineraries, visa/passport processing desks, or mobile native apps',
];

const AGENCY_TYPES = [
  {
    title: 'Independent Travel Agencies',
    detail: 'Move enquiries, itineraries, quotes, and payment tracking off personal chats and Excel into one shared office workspace.',
  },
  {
    title: 'Customized Holiday Planners',
    detail: 'Build FIT day-wise packages with reusable day templates, linked costing, and branded client proposal links.',
  },
  {
    title: 'Domestic & Outbound Tour Operators',
    detail: 'Coordinate multi-destination hotel stays, vehicle transfers, confirmations, vouchers, and partial payment schedules.',
  },
  {
    title: 'Small & Growing DMCs',
    detail: 'Organize contracted hotel and transport rate sheets, ground confirmations, supplier payables, and staff permissions.',
  },
];

const PAGE_FAQS = [
  {
    question: 'What is travel agency management software?',
    answer:
      'Travel agency management software brings a travel business’s sales pipeline and operational records into one system. In Your Travel Desk, that covers enquiries and CRM follow-ups, customer profiles, day-wise trip itineraries, supplier rate sheets, quotations, confirmed bookings, vouchers, GST/tax invoices, payment tracking, and reporting.',
  },
  {
    question: 'Is Your Travel Desk suitable for Indian travel agencies?',
    answer:
      'Yes. Your Travel Desk supports Indian travel agency workflows including INR defaults, GST/tax fields on invoices and quotations, partial customer installment tracking, supplier payables, hotel rate sheets, meal plans, vehicle records, and day-wise domestic or outbound tour itineraries.',
  },
  {
    question: 'Is Your Travel Desk really free to use right now?',
    answer:
      'Yes. Your Travel Desk is currently free to use with no subscription fee. There is no paid tier gate blocking CRM, itineraries, quotations, bookings, or payment records. If access terms change in the future, updates will be communicated clearly.',
  },
  {
    question: 'How is Your Travel Desk different from a generic CRM?',
    answer:
      'Generic CRMs focus on contacts and generic sales deals. Your Travel Desk understands travel-specific records out of the box—destinations, adult/child/infant traveler counts, day-wise itineraries, hotel room types and meal plans, quotations tied to trip costing, booking confirmations, vouchers, and supplier payables.',
  },
  {
    question: 'Does Your Travel Desk process online customer payments or connect to GDS?',
    answer:
      'No. Your Travel Desk is an operational management workspace, not a payment gateway or GDS booking engine. You record customer installments and supplier payouts inside the ledger and manage confirmations with your own suppliers.',
  },
  {
    question: 'Can my staff members use the workspace with controlled permissions?',
    answer:
      'Yes. Agency owners can add staff accounts, configure view, edit, and export permissions per module, assign enquiries, and review workspace activity through agency audit logs.',
  },
];

export default function TravelAgencyManagementSoftwarePage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Travel Agency Management Software',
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

      {/* Hero Section (Deep Navy) */}
      <section className="relative overflow-hidden bg-[#15283F] text-white py-14 sm:py-20 lg:py-24">
        <Container size="default" className="relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#A5B4FC]">Travel Agency Management Software</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC] mb-4">
                <span>Cloud SaaS • Currently Free to Use</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                Travel Agency Management Software Built for Daily Operations.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                Manage enquiries, CRM follow-ups, day-wise itineraries, supplier rate sheets, quotations, confirmed bookings, GST/tax invoices, and payment ledgers from one connected browser workspace — without subscription fees or enterprise bloat.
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

              <p className="mt-3 text-xs text-slate-300">
                Built for independent travel agencies, holiday planners, tour operators, and DMCs.
              </p>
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
                    app.yourtraveldesk.in/dashboard
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A5B4FC]">
                    Live UI
                  </span>
                </div>
                <div className="relative aspect-[16/9.5] w-full bg-[#F7F5F0]">
                  <Image
                    src="/images/product/product-dashboard-showcase.webp"
                    alt="Your Travel Desk Travel Agency Management Software executive dashboard"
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

      {/* Problem Section (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              The Operational Problem
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F] leading-tight">
              Why spreadsheets and chat threads break down as agencies grow.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Handling five trips a month in notebooks and Excel works — until enquiries double, staff split responsibilities, partial payments arrive across weeks, and suppliers revise seasonal tariffs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {OPERATIONAL_PROBLEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E6E1D6] bg-white p-6 flex items-start gap-3.5"
              >
                <AlertCircle className="h-5 w-5 text-[#4F46E5] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#15283F]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Six Workflow Pillars (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white">
        <Container size="default">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
              One Connected System
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Every core travel agency workflow linked in one workspace.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Your Travel Desk keeps customer data, trip costing, confirmed operations, and payment balances connected so your team enters details once and tracks every step accurately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.step}
                  className="rounded-2xl border border-white/15 bg-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tabular-nums text-[#A5B4FC]">
                        {pillar.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{pillar.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <Link
                    href={pillar.href}
                    className="mt-5 pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-[#A5B4FC] hover:text-white transition-colors"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Genuine Screen Walkthrough (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Actual Product Screens
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F] leading-tight">
              From confirmed bookings to supplier rates and payment ledgers.
            </h2>
          </div>

          <div className="space-y-14 sm:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
                  Booking Operations
                </span>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F]">
                  Track confirmations, dispatches, and travel vouchers cleanly.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Converting an accepted quotation creates a booking with a dedicated reference number and payment status (unpaid, partial, or paid). Track hotel confirmations, vehicle dispatches, and issue booking confirmations, itineraries, and vouchers from one screen.
                </p>
                <Link
                  href="/features/bookings"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5]"
                >
                  <span>Explore Bookings &amp; Vouchers</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotFrame
                  imageSrc="/images/product/product-bookings-showcase.webp"
                  imageAlt="Your Travel Desk Bookings and Operations management screen"
                  title="Bookings & Operations"
                  badge="Verified Screen"
                  aspectRatio="video"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 lg:order-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
                  Finance &amp; Payment Records
                </span>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F]">
                  Reconcile partial customer payments and supplier payables.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Generate booking invoices with tax/GST fields, record customer installments as they arrive, monitor pending receivables, and keep supplier payables tied directly to each confirmed trip — replacing error-prone payment diaries.
                </p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href="/features/finance"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5]"
                  >
                    <span>Explore Finance &amp; Ledgers</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/blog/tracking-partial-payments-and-supplier-payables"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
                  >
                    <span>Read Payment Reconciliation Guide</span>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 lg:order-1">
                <ScreenshotFrame
                  imageSrc="/images/product/product-payments-showcase.webp"
                  imageAlt="Your Travel Desk Payments, Receivables and Supplier Payables screen"
                  title="Payments & Reconciliation"
                  badge="Verified Screen"
                  aspectRatio="video"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
                  Resource Library
                </span>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F]">
                  Centralize hotels, vehicles, activities, and seasonal rate sheets.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Keep contracted room categories, meal plans, transport options, sightseeing activities, and supplier contacts organized by destination so consultants quote faster without hunting through old PDFs.
                </p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href="/features/suppliers"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5]"
                  >
                    <span>Explore Suppliers &amp; Rates</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/blog/organizing-hotel-vehicle-rate-sheets"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
                  >
                    <span>Rate-Sheet Organization Guide</span>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotFrame
                  imageSrc="/images/product/product-hotels-showcase.webp"
                  imageAlt="Your Travel Desk Hotels and Rate Sheets directory screen"
                  title="Hotels & Rate Sheets"
                  badge="Verified Screen"
                  aspectRatio="video"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Honest Scope Comparison (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white">
        <Container size="default">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
              Transparent Product Scope
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Exactly what is included — and what we do not claim.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Evaluating travel agency software means knowing what actually works on day one. Your Travel Desk focuses on core agency operations rather than charging for unused enterprise add-ons.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-white/10 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-4">
                Included in Your Travel Desk (Currently Free)
              </h3>
              <ul className="space-y-3">
                {SCOPE_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#A5B4FC] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#0E1C2E] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-4">
                Not Part of Current Scope
              </h3>
              <ul className="space-y-3">
                {SCOPE_NOT_CLAIMED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <XCircle className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-4">
                If your agency relies primarily on live GDS ticket issuance or automated WhatsApp broadcasts, a specialized GDS/API platform may fit better. For connected enquiry-to-invoice agency operations, Your Travel Desk covers the full core workflow without a subscription fee.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AGENCY_TYPES.map((type) => (
              <div key={type.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="text-sm font-bold text-white">{type.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{type.detail}</p>
              </div>
            ))}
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
              Travel Agency Software FAQs
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-8 shadow-2xs">
            <FaqAccordion items={PAGE_FAQS} allowMultiple />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
            <Link href="/travel-agency-crm" className="text-[#4F46E5] hover:underline">
              Travel Agency CRM →
            </Link>
            <Link href="/travel-quotation-and-itinerary-management" className="text-[#4F46E5] hover:underline">
              Quotations &amp; Itineraries →
            </Link>
            <Link href="/how-it-works" className="text-[#15283F] hover:text-[#4F46E5]">
              6-Step Workflow →
            </Link>
            <Link href="/solutions" className="text-[#15283F] hover:text-[#4F46E5]">
              Solutions by Agency Type →
            </Link>
          </div>
        </Container>
      </section>

      {/* Closing CTA (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white text-center">
        <Container size="narrow">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Start running your travel agency in one connected workspace.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            {BRAND.name} is currently free to use with no subscription fee. Create your agency account or request a guided walkthrough.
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
