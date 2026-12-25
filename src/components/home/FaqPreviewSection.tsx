import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS, BRAND } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export function FaqPreviewSection() {
  const previewItems = FAQ_ITEMS.slice(0, 6);

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-white border-b border-[#DCE4EE]">
      <Container size="narrow">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            Questions about {BRAND.name}?
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Clear answers about CRM enquiries, follow-ups, trip workflows, and free access.
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 sm:p-8 shadow-2xs">
          <FaqAccordion items={previewItems} allowMultiple />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA] transition-colors"
          >
            <span>View all frequently asked questions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
