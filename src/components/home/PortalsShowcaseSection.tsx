import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight, ExternalLink, FileCheck2, Map } from 'lucide-react';

export function PortalsShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-[#15283F] py-16 sm:py-24 lg:py-32 text-white">
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#4F46E5]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#4F46E5]/15 blur-3xl"
        aria-hidden="true"
      />

      <Container size="default" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC]">
              Client-Facing Experience
            </span>
            <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Share polished digital proposals &amp; trip portals.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Instead of sending messy PDF revisions back and forth, share clean, dedicated links for client quotations and confirmed trip documents—carrying your agency identity.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/features/portals"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#15283F] hover:bg-[#EEF2FF] px-5 py-3 text-sm font-bold transition-colors"
              >
                <span>Explore Client Portals</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Reveal delayMs={80}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-6 hover:bg-white/15 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#A5B4FC]" />
                </div>
                <h3 className="text-lg font-bold text-white">Quotation Share Portal</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200/85 leading-relaxed">
                  Send a secure read-only proposal link displaying your trip breakdown, inclusions, agency logo, and quoted pricing snapshot.
                </p>
                <p className="mt-4 text-[11px] font-medium tracking-wide text-[#A5B4FC]">
                  app.yourtraveldesk.in/q/[token]
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-6 hover:bg-white/15 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                    <Map className="h-5 w-5" />
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#A5B4FC]" />
                </div>
                <h3 className="text-lg font-bold text-white">Traveler Trip Portal</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200/85 leading-relaxed">
                  Give confirmed travelers a single secure link for their itinerary, booking confirmation, vouchers, and trip updates.
                </p>
                <p className="mt-4 text-[11px] font-medium tracking-wide text-[#A5B4FC]">
                  app.yourtraveldesk.in/trip/[token]
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
