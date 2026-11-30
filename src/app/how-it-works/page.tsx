import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ScreenshotFrame } from '@/components/ui/ScreenshotFrame';
import { BRAND, APP_SIGNUP_URL } from '@/lib/constants';
import { Inbox, CalendarClock, Compass, FileText, CalendarCheck, Wallet, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How It Works — CRM & Travel Agency Workflow',
  description:
    'Discover how Your Travel Desk connects customer enquiries and CRM follow-ups with trip planning, quotations, confirmed bookings, and payment tracking.',
  alternates: {
    canonical: '/how-it-works',
  },
};

const STEP_DETAILS = [
  {
    step: '01',
    icon: Inbox,
    title: 'Receive an Enquiry',
    summary: 'Organize a customer’s travel requirement from the first contact.',
    details:
      'Capture customer travel enquiries with destination, travel dates, passenger count, budget, source, and notes, linked directly to a customer profile so requirements stay organized.',
    image: '/screenshots/dashboard.png',
  },
  {
    step: '02',
    icon: CalendarClock,
    title: 'Manage Follow-ups',
    summary: 'Track conversations, interaction history, and next actions.',
    details:
      'Schedule and track pending or overdue follow-ups, record interaction notes and outcomes, and move each enquiry through your CRM pipeline stages without losing context.',
    image: '/screenshots/dashboard.png',
  },
  {
    step: '03',
    icon: Compass,
    title: 'Plan the Trip',
    summary: 'Create the relevant trip workspace and day-wise itinerary.',
    details:
      'Convert qualified enquiries into a Trip Workspace. Define the travel window, specify destinations, allocate travelers, and draft day-by-day schedules with hotel check-ins, transfers, and activities.',
    image: '/screenshots/trips.png',
  },
  {
    step: '04',
    icon: FileText,
    title: 'Prepare a Quotation',
    summary: 'Present a clear commercial travel proposal to the customer.',
    details:
      'Generate a quotation directly from the trip. Select room types from your hotel database, add vehicle tariffs, compute net costs with your agency markup, and share the proposal with your client.',
    image: '/screenshots/quotations.png',
  },
  {
    step: '05',
    icon: CalendarCheck,
    title: 'Confirm the Booking',
    summary: 'Manage the confirmed booking through the existing workflow.',
    details:
      'Once the traveler accepts the quotation, convert it into a confirmed booking. Maintain booking reference numbers, supplier rooming vouchers, and trip status tracking.',
    image: '/screenshots/bookings.png',
  },
  {
    step: '06',
    icon: Wallet,
    title: 'Invoicing & Payment Reconciliation',
    summary: 'Generate invoices, log installments, and view margins.',
    details:
      'Create invoices from confirmed bookings, record collections as they arrive, and track outstanding receivables, supplier payables, and gross profit margins on your dashboard.',
    image: '/screenshots/dashboard.png',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="py-10 sm:py-20 lg:py-32 bg-white">
      <Container size="default">
        <SectionHeading
          eyebrow="Connected Agency Workflow"
          title="From initial inquiry to final payment collection."
          description={`Discover how ${BRAND.name} eliminates double entry and connects every phase of your travel operations into one seamless lifecycle.`}
        />

        {/* 6 Step Cards with Details */}
        <div className="mt-10 sm:mt-20 space-y-12 sm:space-y-24 lg:space-y-32">
          {STEP_DETAILS.map((step, idx) => {
            const Icon = step.icon;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={step.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-b border-slate-100 pb-12 sm:pb-24 last:border-0 last:pb-0"
              >
                {/* Text description */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                    <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-indigo-50 text-xs sm:text-sm font-mono font-bold text-indigo-700 shadow-2xs">
                      {step.step}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Phase {idx + 1}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-tight">
                    {step.title}
                  </h2>

                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
                    {step.summary}
                  </p>

                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {step.details}
                  </p>
                </div>

                {/* Screenshot visual */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ScreenshotFrame
                    imageSrc={step.image}
                    imageAlt={`${BRAND.name} ${step.title}`}
                    title={step.title}
                    subtitle={step.summary}
                    icon={Icon}
                    badge={`Step ${step.step}`}
                    aspectRatio="video"
                    floatingChips={[
                      {
                        label: step.title,
                        sublabel: `Phase ${idx + 1} • Connected Pipeline`,
                        icon: Icon,
                        position: 'top-right',
                      },
                    ]}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 sm:mt-24 rounded-2xl sm:rounded-3xl bg-[#0F172A] p-5 sm:p-14 text-center text-white shadow-2xl border border-slate-800 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-full max-w-xs sm:w-96 opacity-25 blur-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(79, 70, 229, 0.4) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          <h3 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Ready to experience this workflow firsthand?
          </h3>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
            Start using {BRAND.name} for free today, or schedule a personalized team demo.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              isExternal
              className="w-full sm:w-auto shadow-md shadow-indigo-600/30 text-xs sm:text-base py-3 sm:py-3.5"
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
              Book a Demo
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
