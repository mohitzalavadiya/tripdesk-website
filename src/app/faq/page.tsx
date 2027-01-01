import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS, BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { ArrowRight, MessageSquare } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Comprehensive answers to questions about Your Travel Desk CRM, enquiry and follow-up management, free access, quotation generation, and onboarding.',
  path: '/faq',
});

export default function FaqPage() {
  const categories = Array.from(new Set(FAQ_ITEMS.map((item) => item.category)));

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${CANONICAL_SITE_URL}/faq` },
    ],
  };

  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Container size="narrow">
        <SectionHeading
          eyebrow="Help & Knowledge Base"
          title="Frequently Asked Questions"
          description={`Find clear answers to common questions about ${BRAND.name}, CRM enquiries, follow-ups, trips, quotations, bookings, and free access.`}
          titleAs="h1"
        />

        <div className="mt-8 sm:mt-14 space-y-10 sm:space-y-14">
          {categories.map((category) => {
            const categoryItems = FAQ_ITEMS.filter((item) => item.category === category);

            return (
              <div key={category} className="space-y-4">
                <div className="flex items-center gap-3 border-b border-[#DCE4EE] pb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" />
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] tracking-tight">{category}</h2>
                </div>
                <FaqAccordion items={categoryItems} allowMultiple />
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Card */}
        <div className="mt-12 sm:mt-20 rounded-3xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 sm:p-12 text-center shadow-2xs">
          <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] mb-4 sm:mb-5 border border-[#4F46E5]/20">
            <MessageSquare className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] tracking-tight">Still have questions?</h3>
          <p className="mt-2 text-xs sm:text-base text-slate-600 max-w-md mx-auto font-normal">
            Explore the{' '}
            <Link href="/product" className="font-semibold text-[#4F46E5] hover:underline">
              product overview
            </Link>{' '}
            and{' '}
            <Link href="/resources" className="font-semibold text-[#4F46E5] hover:underline">
              agency guides
            </Link>
            , or arrange a live walkthrough with our team.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/request-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#4F46E5] text-white text-xs sm:text-base font-bold hover:bg-[#4338CA] shadow-sm transition-all"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-4 w-4 ml-0.5" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#DCE4EE] bg-white text-[#15283F] text-xs sm:text-base font-bold hover:bg-slate-50 transition-all"
            >
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
