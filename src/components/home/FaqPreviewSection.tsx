import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS, BRAND } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export function FaqPreviewSection() {
  const previewItems = FAQ_ITEMS.slice(0, 6);

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-[#F7F5F0] border-b border-[#E6E1D6]">
      <Container size="narrow">
        <Reveal className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#15283F] leading-[1.12]">
            Questions about {BRAND.name}?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Clear answers about CRM enquiries, follow-ups, trip workflows, and free access.
          </p>
        </Reveal>

        <div className="rounded-2xl sm:rounded-3xl border border-[#E6E1D6] bg-white p-4 sm:p-8 shadow-2xs">
          <FaqAccordion items={previewItems} allowMultiple />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
          >
            <span>View all frequently asked questions</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
