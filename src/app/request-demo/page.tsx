import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { DemoRequestForm } from '@/components/forms/DemoRequestForm';
import { BRAND } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import { CheckCircle2, Sparkles, Clock } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Request a Demo',
  description:
    'Schedule a personalized product demonstration of Your Travel Desk with a travel workflow specialist. Explore itineraries, quotations, bookings, and payment tracking.',
  path: '/request-demo',
});

export default function RequestDemoPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] sm:text-xs font-bold text-[#4F46E5] mb-5 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
              <span>Guided Product Demo</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[#15283F] tracking-tight leading-[1.12] break-words">
              See How {BRAND.name} Fits Your Agency.
            </h1>

            <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-slate-600 leading-relaxed font-normal">
              Every travel agency handles different destination mixes, supplier tariffs, and payment workflows. Request a guided walkthrough tailored to your team&apos;s operations.
            </p>

            <div className="mt-6 sm:mt-10 space-y-3 sm:space-y-4">
              <h2 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#15283F]">
                What we will cover together:
              </h2>
              <div className="space-y-2.5 sm:space-y-3.5">
                {[
                  'Managing travel enquiries, CRM pipeline stages, and follow-ups',
                  'Creating day-by-day trip workspaces and traveler rosters',
                  'Preparing quotations with configured markups, discounts, and taxes',
                  'Confirming bookings, dispatches, and travel vouchers',
                  'Recording invoices, partial customer payments, and supplier payables',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                    <span className="font-semibold text-[#15283F]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 sm:mt-10 rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#15283F] mb-1.5 sm:mb-2">
                <Clock className="h-4 w-4 text-[#4F46E5]" />
                <span>What happens next?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                After you submit your request, our team will review your requirements and contact you via email to coordinate a convenient meeting slot.
              </p>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <DemoRequestForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
