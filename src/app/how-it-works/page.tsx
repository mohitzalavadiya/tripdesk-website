import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ScreenshotFrame } from '@/components/ui/ScreenshotFrame';
import { BRAND, APP_SIGNUP_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import {
  Inbox,
  CalendarClock,
  Compass,
  FileText,
  CalendarCheck,
  Wallet,
  ArrowRight,
  Info,
} from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'How It Works — CRM & Travel Agency Workflow',
  description:
    'See how Your Travel Desk connects customer enquiries and follow-ups with trip planning, quotations, confirmed bookings, invoices, and payment tracking.',
  path: '/how-it-works',
});

const STEP_DETAILS = [
  {
    step: '01',
    icon: Inbox,
    title: 'Receive an Enquiry',
    summary: 'Organize a customer’s travel requirement in the CRM.',
    details:
      'Create an enquiry record linked to a customer profile with destination, travel dates, passenger counts, budget, source, and notes so enquiries do not get buried in messaging threads.',
    inputOutput: 'Input: Customer travel request → Output: Structured CRM enquiry in New stage',
    nextLabel: 'Next: Manage Follow-ups',
    moduleHref: '/features/crm',
    image: '/images/product/product-enquiries-showcase.webp',
  },
  {
    step: '02',
    icon: CalendarClock,
    title: 'Manage Follow-ups',
    summary: 'Track conversations, interaction history, and next actions.',
    details:
      'Schedule follow-up tasks, monitor overdue or today’s follow-ups, record outreach outcomes in the interaction timeline, and advance qualified enquiries across CRM stages.',
    inputOutput: 'Input: Enquiry & outreach activity → Output: Qualified enquiry ready for trip planning',
    nextLabel: 'Next: Plan the Trip',
    moduleHref: '/features/crm',
    image: '/images/product/product-followups-showcase.webp',
  },
  {
    step: '03',
    icon: Compass,
    title: 'Plan the Trip',
    summary: 'Create the trip workspace and day-wise itinerary.',
    details:
      'Convert a qualified enquiry into a Trip workspace (or create a trip directly). Structure destinations, day-by-day activities, hotel stays, vehicle transfers, and traveler lists.',
    inputOutput: 'Input: Qualified enquiry → Output: Structured Trip Workspace & itinerary',
    nextLabel: 'Next: Prepare a Quotation',
    moduleHref: '/features/trips',
    image: '/images/product/product-trips-showcase.webp',
  },
  {
    step: '04',
    icon: FileText,
    title: 'Prepare a Quotation',
    summary: 'Present a clear commercial proposal to the customer.',
    details:
      'Generate a quotation from your trip workspace with configured agency markups, discounts, and taxes. Share a secure client link and track Draft, Sent, Viewed, or Accepted status.',
    inputOutput: 'Input: Trip costing & markup → Output: Client-ready quotation proposal',
    nextLabel: 'Next: Confirm the Booking',
    moduleHref: '/features/quotations',
    image: '/images/product/product-quotations-showcase.webp',
  },
  {
    step: '05',
    icon: CalendarCheck,
    title: 'Confirm the Booking',
    summary: 'Manage the confirmed booking and travel documents.',
    details:
      'When the customer accepts, explicitly create and confirm a booking from the quotation. Coordinate hotel confirmations and vehicle dispatches, and generate travel vouchers and booking confirmations. Only an authorized booking confirmation marks the linked CRM enquiry as Converted.',
    inputOutput: 'Input: Accepted quotation → Output: Confirmed booking, vouchers & Converted CRM status',
    nextLabel: 'Next: Invoice & Payments',
    moduleHref: '/features/bookings',
    image: '/images/product/product-bookings-showcase.webp',
  },
  {
    step: '06',
    icon: Wallet,
    title: 'Generate Invoice & Record Payments',
    summary: 'Issue booking invoices, record customer payments, and track payables.',
    details:
      'Create numbered invoices with applicable tax/GST breakdowns, log partial customer installments, monitor remaining receivables, and record supplier payables and payments.',
    inputOutput: 'Input: Confirmed booking → Output: Invoices, payment ledger & margin overview',
    nextLabel: 'Explore Reporting',
    moduleHref: '/features/finance',
    image: '/images/product/product-finance-showcase.webp',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <Container size="default">
        <SectionHeading
          eyebrow="Connected Agency Lifecycle"
          title="From customer enquiry to confirmed booking and payment."
          description={`Understand how each step in ${BRAND.name} connects—while keeping enquiry qualification, trip planning, quoting, and booking confirmation under your team's explicit control.`}
          titleAs="h1"
        />

        <div className="mb-12 mx-auto max-w-3xl rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
          <Info className="h-5 w-5 text-[#4F46E5] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#15283F]">How transitions work:</strong> Converting an enquiry creates a Trip workspace; creating a trip or sending a quotation does not automatically confirm a booking. A booking is confirmed only when your team explicitly confirms it, which marks the enquiry as <strong className="text-[#15283F]">Converted</strong>.
          </p>
        </div>

        <div className="space-y-14 sm:space-y-24">
          {STEP_DETAILS.map((step, idx) => {
            const Icon = step.icon;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={step.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[#DCE4EE] pb-14 sm:pb-20 last:border-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15283F] text-xs font-bold tabular-nums text-white">
                      {step.step}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                      Step {idx + 1} of {STEP_DETAILS.length}
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] tracking-tight leading-tight">
                    {step.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-[#15283F] font-semibold leading-relaxed">
                    {step.summary}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.details}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-3.5 py-2.5 text-xs font-medium text-[#15283F]">
                    {step.inputOutput}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                    <Link
                      href={step.moduleHref}
                      className="inline-flex items-center gap-1.5 font-bold text-[#4F46E5] hover:text-[#4338CA]"
                    >
                      <span>Explore this module</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <span className="text-slate-400">•</span>
                    <span className="font-semibold text-slate-600">{step.nextLabel}</span>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  {step.image ? (
                    <ScreenshotFrame
                      imageSrc={step.image}
                      imageAlt={`${BRAND.name} ${step.title}`}
                      title={step.title}
                      subtitle={step.summary}
                      icon={Icon}
                      badge={`Step ${step.step}`}
                      aspectRatio="video"
                    />
                  ) : (
                    <div className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 sm:p-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#DCE4EE] text-[#4F46E5]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                            CRM Workflow Step {step.step}
                          </div>
                          <div className="text-base font-bold text-[#15283F]">{step.title}</div>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.details}
                      </p>
                      <div className="mt-4 pt-4 border-t border-[#DCE4EE] text-xs font-semibold text-[#15283F]">
                        {step.inputOutput}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-24 rounded-3xl bg-[#15283F] p-6 sm:p-14 text-center text-white shadow-xl border border-[#1E3756]">
          <h3 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-tight">
            Ready to organize your travel agency workflow?
          </h3>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            {BRAND.name} is currently free to use. Create your agency workspace or schedule a personalized demonstration.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              isExternal
              className="w-full sm:w-auto text-xs sm:text-base py-3 sm:py-3.5"
            >
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button
              href="/request-demo"
              variant="outlineDark"
              size="lg"
              className="w-full sm:w-auto text-xs sm:text-base py-3 sm:py-3.5"
            >
              {BRAND.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
