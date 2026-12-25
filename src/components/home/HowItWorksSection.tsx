import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { WORKFLOW_LIFECYCLE, BRAND } from '@/lib/constants';
import { ArrowRight, Info } from 'lucide-react';

export function HowItWorksSection() {
  return (
    <section className="bg-[#15283F] text-white py-16 sm:py-24 lg:py-28">
      <Container size="default">
        <Reveal className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
            Connected Workflow
          </span>
          <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            From first enquiry to confirmed booking and settlement.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {BRAND.name} links every operational stage so your team moves cleanly from enquiry qualification to planning, quoting, bookings, and invoicing.
          </p>
        </Reveal>

        {/* Horizontal Editorial Step Sequence */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-5">
          <div
            className="hidden lg:block absolute top-5 left-[8%] right-[8%] h-px bg-white/20"
            aria-hidden="true"
          />

          {WORKFLOW_LIFECYCLE.map((step, idx) => (
            <Reveal key={step.step} delayMs={idx * 60} className="relative">
              <div className="flex flex-col">
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold tabular-nums text-white ring-4 ring-[#15283F]">
                  {step.step}
                </span>
                <h3 className="mt-5 font-editorial text-lg font-semibold text-white leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
            <Info className="h-4 w-4 text-[#A5B4FC] shrink-0" />
            <span>
              Each transition stays under your team&apos;s control—creating a trip or quotation never auto-confirms a booking.
            </span>
          </div>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-bold text-white border-b-2 border-[#A5B4FC] pb-0.5 hover:text-[#A5B4FC] transition-colors shrink-0"
          >
            <span>See all 6 steps with live screens</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
