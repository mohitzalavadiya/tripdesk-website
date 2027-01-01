import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { CRM_FEATURES, CRM_PIPELINE_STAGES } from '@/lib/constants';
import {
  Inbox,
  GitBranch,
  CalendarClock,
  Users,
  MessageSquareText,
  ArrowRightLeft,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';

const CRM_ICONS: Record<string, LucideIcon> = {
  Inbox,
  GitBranch,
  CalendarClock,
  Users,
  MessageSquareText,
  ArrowRightLeft,
};

export function CrmSection() {
  return (
    <section
      id="crm"
      className="scroll-mt-24 py-16 sm:py-24 lg:py-28 bg-[#F7F5F0] border-b border-[#E6E1D6]"
    >
      <Container size="default">
        {/* Asymmetric Editorial Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14 sm:mb-20">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Built-in Travel Agency CRM
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#15283F] leading-[1.12]">
              Every travel enquiry deserves a structured follow-up.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Stop losing promising trips inside personal chat threads and scattered spreadsheets. Manage inbound enquiries, follow-up queues, interaction history, and customer profiles in the same workspace where you build itineraries.
            </p>

            {/* Pipeline Stages Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {CRM_PIPELINE_STAGES.map((stage, index) => (
                <React.Fragment key={stage}>
                  <span className="inline-flex items-center rounded-full bg-white border border-[#E6E1D6] px-2.5 py-1 text-[11px] font-semibold text-[#15283F]">
                    {stage}
                  </span>
                  {index < CRM_PIPELINE_STAGES.length - 1 && (
                    <span className="text-slate-600 text-[11px]" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
              Enquiries move to <strong className="text-[#15283F]">Converted</strong> only upon authorized booking confirmation, or can be marked <strong className="text-[#15283F]">Lost</strong> or <strong className="text-[#15283F]">Cancelled</strong>.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/travel-agency-crm"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
              >
                <span>Explore Travel Agency CRM</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/features/crm"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
              >
                <span>CRM Feature Specs</span>
              </Link>
            </div>
          </Reveal>

          <Reveal variant="clip" delayMs={100} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E6E1D6] bg-white shadow-xl shadow-[#15283F]/10">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/product/product-followups-showcase.webp"
                  alt="Your Travel Desk CRM Follow-ups and Callbacks screen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Refined Hairline Editorial Grid (no repetitive boxed cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9 border-t border-[#DED8CB] pt-10 sm:pt-12">
          {CRM_FEATURES.map((item, idx) => {
            const Icon = CRM_ICONS[item.icon] || Inbox;
            return (
              <Reveal key={item.id} delayMs={idx * 40}>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2.5 text-[#4F46E5] mb-3">
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-widest">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#15283F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
