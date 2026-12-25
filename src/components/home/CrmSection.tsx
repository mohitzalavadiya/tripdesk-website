import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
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
    <section id="crm" className="scroll-mt-24 py-16 sm:py-24 lg:py-28 bg-[#F4F7FA] border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DCE4EE] text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-4 shadow-2xs">
            <span>Built-in Travel Agency CRM</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            Every Travel Enquiry Deserves a Follow-Up.
          </h2>

          <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Keep customer enquiries, follow-up schedules, interaction timelines, and customer profiles organized in the same platform where you build trips and confirm bookings.
          </p>

          {/* Supported Pipeline Stages Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {CRM_PIPELINE_STAGES.map((stage, index) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center rounded-full bg-white border border-[#DCE4EE] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#15283F] shadow-2xs">
                  {stage}
                </span>
                {index < CRM_PIPELINE_STAGES.length - 1 && (
                  <span className="text-slate-400 text-xs" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Enquiries transition to <span className="font-semibold text-[#15283F]">Converted</span> only when an authorized booking is confirmed, or can be marked <span className="font-semibold text-[#15283F]">Lost</span> or <span className="font-semibold text-[#15283F]">Cancelled</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CRM_FEATURES.map((item) => {
            const Icon = CRM_ICONS[item.icon] || Inbox;
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-white p-6 sm:p-7 shadow-2xs transition-all duration-200 hover:border-[#4F46E5]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#4F46E5] mt-4 block">
                    {item.badge}
                  </span>

                  <h3 className="text-lg sm:text-xl font-black text-[#15283F] mt-1.5 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/features/crm"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EE] bg-white hover:bg-[#15283F] hover:text-white text-[#15283F] font-semibold text-xs sm:text-sm px-6 py-3 shadow-xs transition-all"
          >
            <span>Explore CRM &amp; Enquiry Management</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
