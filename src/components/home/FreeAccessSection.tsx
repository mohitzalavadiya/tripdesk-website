import React from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { APP_SIGNUP_URL, BRAND } from '@/lib/constants';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export function FreeAccessSection() {
  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-white border-b border-slate-200/80">
      <Container size="default">
        <div className="max-w-4xl mx-auto rounded-2xl sm:rounded-4xl border border-slate-200/80 bg-[#F4F3EE] p-6 sm:p-12 lg:p-16 text-center shadow-2xs">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-700 mb-5 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
            <span>Free Access</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-slate-950 leading-[1.1]">
            {BRAND.name} is Free to Use.
          </h2>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Manage your travel agency operations from one dashboard, without a subscription fee.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              className="rounded-full px-6 sm:px-8 py-3.5 text-sm sm:text-base font-bold shadow-md shadow-indigo-600/25 w-full sm:w-auto"
              isExternal
            >
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1 shrink-0" />
            </Button>
            <Button
              href="/request-demo"
              variant="outline"
              size="lg"
              className="rounded-full px-6 sm:px-8 py-3.5 text-sm sm:text-base font-bold bg-white text-slate-900 border-slate-300 hover:bg-slate-50 w-full sm:w-auto"
            >
              <span>{BRAND.secondaryCta}</span>
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-semibold text-slate-700">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              Currently Free to Use
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              No Subscription Fee
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              Quick Workspace Setup
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
