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
  CRM_PIPELINE_STAGES,
} from '@/lib/constants';
import {
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  CalendarClock,
  Inbox,
  MessageSquareText,
  Users,
  GitBranch,
  ArrowRightLeft,
} from 'lucide-react';

const PAGE_URL = `${CANONICAL_SITE_URL}/travel-agency-crm`;

export const metadata: Metadata = {
  title: 'Travel Agency CRM — Enquiries & Follow-ups',
  description:
    'Organize travel enquiries, overdue and upcoming follow-ups, customer profiles, interaction history, and booking conversions in one free travel agency CRM.',
  alternates: {
    canonical: '/travel-agency-crm',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: PAGE_URL,
    title: 'Travel Agency CRM — Enquiry, Follow-up & Lead Pipeline Software | Your Travel Desk',
    description:
      'Stop losing travel enquiries across chat threads and spreadsheets. Track leads from New through Converted upon booking confirmation inside one travel CRM.',
    siteName: BRAND.name,
    images: [
      {
        url: `${CANONICAL_SITE_URL}/images/product/product-enquiries-showcase.webp`,
        width: 1600,
        height: 920,
        alt: 'Your Travel Desk Travel Agency CRM and Enquiry Pipeline',
      },
    ],
  },
};

const CRM_WORKFLOW_CARDS = [
  {
    icon: Inbox,
    title: 'Structured Travel Enquiries',
    desc: 'Capture destination, travel dates, adult/child/infant traveler counts, budget, priority, source, and customer requirements inside every enquiry record.',
  },
  {
    icon: GitBranch,
    title: 'Kanban Board & Table Pipeline',
    desc: 'View every enquiry across New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, and Converted — plus Lost (with reason) and Cancelled.',
  },
  {
    icon: CalendarClock,
    title: 'Overdue, Today & Upcoming Follow-ups',
    desc: 'Prioritize callbacks by urgency, reschedule dates as travelers respond, and log structured outcomes so no warm enquiry quietly goes cold.',
  },
  {
    icon: MessageSquareText,
    title: 'Unified Interaction History',
    desc: 'Record calls, notes, and follow-up activities on a single enquiry timeline so any assigned staff member can pick up conversations with full context.',
  },
  {
    icon: Users,
    title: 'Connected Customer Directory',
    desc: 'Link every customer profile directly to their past enquiries, active trips, sent quotations, and confirmed bookings inside one workspace.',
  },
  {
    icon: ArrowRightLeft,
    title: 'One-Step Enquiry-to-Trip Conversion',
    desc: 'Convert qualified enquiries directly into structured trip workspaces without re-typing traveler names, destinations, or travel dates.',
  },
];

const COMPARISON_ROWS = [
  {
    capability: 'Travel fields (destination, dates, pax, budget)',
    spreadsheet: 'Manual columns that drift across files',
    generic: 'Requires custom fields & paid setup',
    ytd: 'Built-in on every enquiry record',
  },
  {
    capability: 'Overdue & today follow-up queues',
    spreadsheet: 'Color-coded cells easy to miss',
    generic: 'Generic tasks detached from trip context',
    ytd: 'Dedicated Overdue / Today / Upcoming views',
  },
  {
    capability: 'Pipeline stage accuracy',
    spreadsheet: 'Free-text status labels',
    generic: 'Generic "Won" deal with no booking check',
    ytd: 'Converted only upon booking confirmation',
  },
  {
    capability: 'Direct conversion to trip itinerary & quote',
    spreadsheet: 'Copy-paste into Word & Excel',
    generic: 'Needs third-party tools or manual exports',
    ytd: 'Native trip, quotation & booking workflow',
  },
  {
    capability: 'Optional Meta Instant Form Lead Ads import',
    spreadsheet: 'Manual CSV downloads from Meta',
    generic: 'Often needs paid middleware connectors',
    ytd: 'Supported for connected FB/IG Instant Forms',
  },
  {
    capability: 'Current subscription cost',
    spreadsheet: 'Free, high manual effort',
    generic: 'Recurring per-user SaaS pricing',
    ytd: 'Currently free to use (no subscription fee)',
  },
];

const PAGE_FAQS = [
  {
    question: 'What CRM pipeline stages does Your Travel Desk support?',
    answer:
      'Your Travel Desk supports New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, Converted, Lost (with a structured reason), and Cancelled. An enquiry moves to Converted when an authorized booking is confirmed — creating a trip or quotation does not automatically mark an enquiry converted.',
  },
  {
    question: 'Can I manage overdue and upcoming customer follow-ups?',
    answer:
      'Yes. Follow-ups can be scheduled, rescheduled, completed with structured outcomes, and filtered into Overdue, Today, Upcoming, and Completed queues so consultants stay on top of active callbacks.',
  },
  {
    question: 'Does this CRM send automated WhatsApp or email follow-up messages?',
    answer:
      'No. Your Travel Desk organizes follow-up queues and interaction history inside the CRM workspace so your team handles outreach directly with full context — it does not send automated WhatsApp broadcasts.',
  },
  {
    question: 'Can agencies capture Facebook and Instagram Lead Ads enquiries?',
    answer:
      'Yes, optionally. Travel agencies can connect their own Facebook account and select authorised Facebook Pages and Instant Forms to import Facebook and Instagram Instant Form lead submissions into their CRM workspace. This applies strictly to Instant Forms — not WhatsApp messages, Messenger chats, or website conversion leads.',
  },
  {
    question: 'Can I assign enquiries to different sales staff members?',
    answer:
      'Yes. Agency owners can create staff accounts with configurable module permissions and assign enquiries to team members inside the isolated agency workspace.',
  },
  {
    question: 'Is the travel CRM included free of charge?',
    answer:
      'Yes. Your Travel Desk is currently free to use, and the full CRM — enquiries, pipeline, follow-ups, customer directory, and interaction timeline — is included with no subscription fee.',
  },
];

export default function TravelAgencyCrmPage() {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Travel Agency CRM', item: PAGE_URL },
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
            <span className="text-[#A5B4FC]">Travel Agency CRM</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC] mb-4">
                <span>Built-in Travel CRM • Free to Use</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                Travel Agency CRM That Turns Enquiries Into Organized Bookings.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                Track every travel enquiry, manage overdue and upcoming follow-ups, log customer interactions, and convert qualified leads directly into trip workspaces, quotations, and confirmed bookings — built specifically for travel agencies.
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
                    app.yourtraveldesk.in/enquiries
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A5B4FC]">
                    CRM Pipeline
                  </span>
                </div>
                <div className="relative aspect-[16/9.5] w-full bg-[#F7F5F0]">
                  <Image
                    src="/images/product/product-enquiries-showcase.webp"
                    alt="Your Travel Desk Travel Agency CRM enquiry pipeline screen"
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

      {/* Supported Pipeline Stages & Core Capabilities (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Supported Pipeline Stages
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
              Clear visibility from first contact to confirmed booking.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Unlike generic sales pipelines where deals get marked &ldquo;Won&rdquo; loosely, Your Travel Desk ties conversion directly to booking confirmation — keeping reports honest.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            {CRM_PIPELINE_STAGES.map((stage, idx) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center rounded-full bg-white border border-[#E6E1D6] px-3.5 py-1.5 text-xs font-bold text-[#15283F]">
                  {stage}
                </span>
                {idx < CRM_PIPELINE_STAGES.length - 1 && (
                  <span className="text-slate-500 text-xs" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-xs text-slate-600 mb-12">
            Enquiries reach <strong className="text-[#15283F]">Converted</strong> only when a booking is confirmed. Enquiries that do not proceed can be marked <strong className="text-[#15283F]">Lost</strong> (with a structured reason) or <strong className="text-[#15283F]">Cancelled</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CRM_WORKFLOW_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[#E6E1D6] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#15283F] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Follow-ups & Customers Screenshots (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white">
        <Container size="default">
          <div className="space-y-14 sm:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
                  Follow-up Management
                </span>
                <h2 className="mt-2 font-editorial text-2xl sm:text-4xl font-semibold text-white">
                  Never let a warm holiday enquiry go cold.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Filter pending callbacks into Overdue, Today, Upcoming, and Completed queues. Record outcomes after every call so managers and consultants always know the next action date.
                </p>
                <Link
                  href="/blog/travel-enquiry-follow-up-workflow"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#A5B4FC] hover:text-white transition-colors"
                >
                  <span>Read the Enquiry Follow-up Playbook</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-7">
                <ScreenshotFrame
                  imageSrc="/images/product/product-followups-showcase.webp"
                  imageAlt="Your Travel Desk CRM follow-ups and callbacks queue"
                  title="Follow-up Queues"
                  badge="Verified Screen"
                  aspectRatio="video"
                  className="border-white/15 shadow-black/40"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 lg:order-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
                  Customer Profiles
                </span>
                <h2 className="mt-2 font-editorial text-2xl sm:text-4xl font-semibold text-white">
                  One customer record connected to every trip and quotation.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  When repeat travelers call back next season, open their customer profile to view prior enquiries, itineraries, quotes, and bookings in one place — instead of searching old emails.
                </p>
                <Link
                  href="/features/crm"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#A5B4FC] hover:text-white transition-colors"
                >
                  <span>View CRM Feature Reference</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-7 lg:order-1">
                <ScreenshotFrame
                  imageSrc="/images/product/product-customers-showcase.webp"
                  imageAlt="Your Travel Desk customer directory and linked travel history"
                  title="Customer Management"
                  badge="Verified Screen"
                  aspectRatio="video"
                  className="border-white/15 shadow-black/40"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Architectural Comparison Table (Warm Alabaster) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              How It Compares
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
              Spreadsheets vs. Generic CRM vs. Travel-Specific CRM
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              A factual architectural comparison for travel agencies evaluating how to organize enquiries and follow-ups.
            </p>
          </div>

          <p className="text-[11px] font-semibold text-slate-600 mb-2 sm:hidden">
            Swipe horizontally to compare →
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
              <thead className="bg-[#15283F] text-white">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Requirement</th>
                  <th className="py-3.5 px-4 font-bold">Spreadsheets &amp; Chats</th>
                  <th className="py-3.5 px-4 font-bold">Generic Sales CRM</th>
                  <th className="py-3.5 px-4 font-bold text-[#A5B4FC]">Your Travel Desk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D6]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability} className="align-top">
                    <td className="py-3.5 px-4 font-semibold text-[#15283F]">{row.capability}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.spreadsheet}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.generic}</td>
                    <td className="py-3.5 px-4 font-medium text-[#15283F] bg-[#EEF2FF]/40">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                        <span>{row.ytd}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6">
            <h3 className="text-sm sm:text-base font-bold text-[#15283F]">
              Optional Facebook &amp; Instagram Instant Form Lead Ads Import
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Agencies running Lead Ads can independently connect authorised Facebook Pages and Instant Forms to import new submissions directly into their isolated CRM workspace with campaign attribution. This integration covers Instant Forms only — not WhatsApp messages, Messenger chats, or website conversion leads. Learn more in our{' '}
              <Link href="/privacy#meta-lead-ads" className="text-[#4F46E5] font-semibold underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      {/* FAQs (Warm Alabaster continued cleanly with border) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="narrow">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F]">
              Travel Agency CRM FAQs
            </h2>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-8 shadow-2xs">
            <FaqAccordion items={PAGE_FAQS} allowMultiple />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
            <Link href="/travel-agency-management-software" className="text-[#4F46E5] hover:underline">
              Travel Agency Management Software →
            </Link>
            <Link href="/travel-quotation-and-itinerary-management" className="text-[#4F46E5] hover:underline">
              Quotations &amp; Itineraries →
            </Link>
            <Link href="/how-it-works" className="text-[#15283F] hover:text-[#4F46E5]">
              Enquiry-to-Booking Workflow →
            </Link>
          </div>
        </Container>
      </section>

      {/* CTA (Deep Navy) */}
      <section className="py-16 sm:py-24 bg-[#15283F] text-white text-center">
        <Container size="narrow">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Organize every travel enquiry and follow-up — free to use.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Create your agency workspace and manage leads, callbacks, trips, quotations, and bookings in one connected travel CRM.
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
