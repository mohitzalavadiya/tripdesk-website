import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { APP_SIGNUP_URL, BRAND } from '@/lib/constants';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export function FreeAccessSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-32 bg-[#15283F] text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/cta-twilight.jpg"
          alt="Deep navy twilight horizon over calm ocean and coastal ridges"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#15283F] via-[#15283F]/75 to-[#15283F]/85"
          aria-hidden="true"
        />
      </div>

      <Container size="narrow" className="relative z-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#A5B4FC] mb-5">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>Free Access</span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-white leading-[1.1]">
          {BRAND.name} is Currently Free to Use.
        </h2>

        <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Manage your customer enquiries, CRM follow-ups, trip itineraries, quotations, confirmed bookings, and payments from one dashboard—without a subscription fee.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button
            href={APP_SIGNUP_URL}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-bold"
            isExternal
          >
            <span>{BRAND.primaryCta}</span>
            <ArrowRight className="h-4 w-4 ml-1 shrink-0" />
          </Button>
          <Button
            href="/request-demo"
            variant="outlineDark"
            size="lg"
            className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-bold"
          >
            <span>{BRAND.secondaryCta}</span>
          </Button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-semibold text-slate-200">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
            Currently Free to Use
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
            No Subscription Fee
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0" />
            CRM &amp; Operations Included
          </span>
        </div>
      </Container>
    </section>
  );
}
