import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ChevronRight, CheckCircle2, ArrowDownRight } from 'lucide-react';
import { APP_SIGNUP_URL, BRAND } from '@/lib/constants';
import { ParallaxLayer } from '@/components/ui/ParallaxLayer';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#15283F] text-white">
      {/* Cinematic Background Photography */}
      <div className="absolute inset-0 overflow-hidden">
        <ParallaxLayer speed={0.12} className="absolute -inset-12">
          <Image
            src="/images/hero-horizon.jpg"
            alt="Misty mountain valley and tranquil lake at golden dawn"
            fill
            preload
            fetchPriority="high"
            quality={60}
            sizes="calc(100vw + 96px)"
            className="object-cover object-center opacity-55"
          />
        </ParallaxLayer>
        <div
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#4F46E5]/15 blur-3xl animate-ambient-drift"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#15283F]/78 via-[#15283F]/52 to-[#15283F]"
          aria-hidden="true"
        />
      </div>

      {/* Balanced top spacing right beneath sticky header */}
      <Container size="default" className="relative z-10 pt-7 sm:pt-10 lg:pt-12 pb-0">
        {/* Centered Editorial Display Header */}
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-hero-stagger-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#A5B4FC] mb-4 sm:mb-5">
            <span className="h-2 w-2 rounded-full bg-[#A5B4FC]" aria-hidden="true" />
            <span>Built-in CRM • Currently Free to Use</span>
          </div>

          <h1 className="animate-hero-stagger-2 font-editorial text-[32px] sm:text-5xl lg:text-[60px] font-semibold tracking-tight text-white leading-[1.1] break-words">
            Travel Agency Management
            <br className="hidden sm:inline" /> Software for Calm Operations.
          </h1>

          <p className="animate-hero-stagger-3 mt-4 sm:mt-5 text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Run your travel agency from one connected workspace — customer enquiries, CRM follow-ups, day-wise itineraries, quotations, confirmed bookings, supplier rate sheets, and payment ledgers, currently free to use.
          </p>

          <div className="animate-hero-stagger-4 mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={APP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.98] text-white px-7 py-3.5 text-sm sm:text-base font-bold shadow-lg shadow-[#4F46E5]/30 transition-all w-full sm:w-auto"
            >
              <span>{BRAND.primaryCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/#product-walkthrough"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-[0.98] text-white border border-white/25 backdrop-blur-xs px-7 py-3.5 text-sm sm:text-base font-bold transition-all w-full sm:w-auto"
            >
              <span>Explore the Platform</span>
              <ArrowDownRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </div>

          <div className="animate-hero-stagger-4 mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-200/90">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
              Built-in Travel CRM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
              Shared Client Portals
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
              No Subscription Fee
            </span>
          </div>
        </div>

        {/* Elevated Genuine SaaS Dashboard Frame */}
        <div className="animate-hero-frame mt-9 sm:mt-12 max-w-[1140px] mx-auto">
          <div className="relative mx-auto rounded-t-2xl sm:rounded-t-[28px] border-t-[6px] sm:border-t-[10px] border-x-[6px] sm:border-x-[10px] border-white/15 bg-[#0E1C2E] shadow-2xl shadow-black/40 overflow-hidden">
            <div className="flex h-9 sm:h-11 items-center justify-between border-b border-white/10 bg-[#0E1C2E] px-3 sm:px-5 text-xs">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="rounded-md bg-white/10 px-3 py-1 text-[10px] sm:text-[11px] font-medium text-slate-200 truncate max-w-[200px] sm:max-w-none">
                app.yourtraveldesk.in/dashboard
              </div>
              <span className="hidden xs:inline-block text-[10px] font-bold text-[#A5B4FC] bg-[#4F46E5]/25 px-2.5 py-0.5 rounded-full border border-[#A5B4FC]/25 shrink-0">
                Agency Suite
              </span>
            </div>

            <div className="relative aspect-[16/9.2] w-full bg-[#F7F5F0] overflow-hidden">
              <Image
                src="/images/product/product-dashboard-showcase.webp"
                alt="Your Travel Desk Executive Dashboard Overview"
                fill
                loading="eager"
                fetchPriority="low"
                sizes="(max-width: 1200px) calc(100vw - 44px), 1120px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
