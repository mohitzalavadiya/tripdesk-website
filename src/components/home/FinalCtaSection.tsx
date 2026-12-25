import React from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { BRAND, APP_SIGNUP_URL } from '@/lib/constants';
import { ArrowRight, ChevronRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="bg-[#F4F7FA] py-16 sm:py-24 lg:py-28">
      <Container size="narrow">
        <div className="text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-[48px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            Bring your travel CRM and agency operations together.
          </h2>

          <p className="mt-4 text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
            Start organizing customer enquiries, follow-ups, trips, quotations, confirmed bookings, invoices, and payments with {BRAND.name}.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              className="px-7 py-3.5 text-sm sm:text-base font-bold w-full sm:w-auto"
              isExternal
            >
              <span>{BRAND.primaryCta}</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5] shrink-0" />
            </Button>
            <Button
              href="/request-demo"
              variant="outline"
              size="lg"
              className="px-7 py-3.5 text-sm sm:text-base font-bold w-full sm:w-auto"
            >
              <span>{BRAND.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1 shrink-0" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
