import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { WORKFLOW_LIFECYCLE, BRAND } from '@/lib/constants';
import { ArrowRight, Info } from 'lucide-react';

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-28 border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
            <span>Connected Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            From customer enquiry to confirmed booking and payment.
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {BRAND.name} connects each operational stage so your team moves smoothly from enquiry qualification to trip planning, quotations, bookings, and invoicing.
          </p>
        </div>

        {/* Desktop 6-Column Connected Grid */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-4">
          {WORKFLOW_LIFECYCLE.map((step, idx) => (
            <div
              key={step.step}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-5 transition-all hover:bg-white hover:border-[#4F46E5]/50 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#15283F] text-xs font-mono font-black text-white group-hover:bg-[#4F46E5] transition-colors">
                    {step.step}
                  </span>
                  {idx < WORKFLOW_LIFECYCLE.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#4F46E5] transition-colors" />
                  )}
                </div>
                <h3 className="text-sm font-bold text-[#15283F] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile / Tablet Timeline */}
        <div className="lg:hidden space-y-3 max-w-xl mx-auto">
          {WORKFLOW_LIFECYCLE.map((step, idx) => (
            <div
              key={step.step}
              className="flex items-start gap-3.5 rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 sm:p-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#15283F] text-xs font-mono font-black text-white">
                {step.step}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#15283F]">
                    {step.title}
                  </h3>
                  {idx < WORKFLOW_LIFECYCLE.length - 1 && (
                    <span className="text-[10px] font-bold text-[#4F46E5] uppercase tracking-wider shrink-0">
                      Next →
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-4 py-2.5 text-xs text-slate-600 max-w-2xl">
            <Info className="h-4 w-4 text-[#4F46E5] shrink-0" />
            <span>
              Each transition stays under your team&apos;s control—creating a trip or quotation does not automatically confirm a booking.
            </span>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA]"
          >
            <span>Walk through all 6 workflow steps</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
