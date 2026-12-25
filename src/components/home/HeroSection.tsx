import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { APP_SIGNUP_URL, BRAND } from '@/lib/constants';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-16 pb-0 bg-gradient-to-b from-[#F4F7FA] to-white border-b border-[#DCE4EE]">
      <Container size="default">
        {/* Centered Editorial Header */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCE4EE] text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-5 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" aria-hidden="true" />
            <span>Currently Free to Use</span>
          </div>

          <h1 className="text-[28px] sm:text-5xl lg:text-[56px] font-black tracking-tight text-[#15283F] leading-[1.12] break-words">
            Run Your Travel Agency. Manage Every Customer. All in One Place.
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From customer enquiries and follow-ups to trip planning, quotations, confirmed bookings and payments — manage your travel business from one connected workspace.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={APP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.98] text-white px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-md shadow-[#4F46E5]/20 transition-all w-full sm:w-auto"
            >
              <span>{BRAND.primaryCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </a>
            <Link
              href="/request-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#F4F7FA] active:scale-[0.98] text-[#15283F] border border-[#DCE4EE] px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-bold shadow-xs transition-all w-full sm:w-auto"
            >
              <span>{BRAND.secondaryCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5] text-slate-500" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0" />
              Built-in Travel CRM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0" />
              Trips, Quotations &amp; Bookings
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0" />
              No Subscription Fee
            </span>
          </div>
        </div>

        {/* Genuine SaaS Dashboard Preview */}
        <div className="mt-10 sm:mt-14 max-w-[1160px] mx-auto">
          <div className="relative mx-auto rounded-t-2xl sm:rounded-t-[28px] border-t-[6px] sm:border-t-[10px] border-x-[6px] sm:border-x-[10px] border-[#15283F] bg-[#15283F] shadow-2xl shadow-[#15283F]/15 overflow-hidden">
            {/* Browser Bar */}
            <div className="flex h-9 sm:h-11 items-center justify-between border-b border-white/10 bg-[#15283F] px-3 sm:px-5 text-xs">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="rounded-md bg-white/10 px-3 py-1 font-mono text-[10px] sm:text-[11px] text-slate-200 truncate max-w-[200px] sm:max-w-none">
                app.yourtraveldesk.in/dashboard
              </div>
              <span className="hidden xs:inline-block text-[10px] font-bold text-[#A5B4FC] bg-[#4F46E5]/25 px-2.5 py-0.5 rounded-full border border-[#A5B4FC]/25 shrink-0">
                Agency Workspace
              </span>
            </div>

            {/* Genuine Screenshot */}
            <div className="relative aspect-[16/9.2] w-full bg-[#F4F7FA] overflow-hidden">
              <Image
                src="/screenshots/dashboard.png"
                alt="Your Travel Desk Executive Dashboard Overview"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1160px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
