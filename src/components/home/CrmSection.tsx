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
    <section id="crm" className="scroll-mt-24 py-12 sm:py-20 lg:py-28 bg-[#F4F3EE] border-b border-slate-200/80">
      <Container size="default">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-700 mb-4 shadow-2xs">
            <span>Travel Agency CRM</span>
          </div>

          <h2 className="text-2xl sm:text-5xl lg:text-[52px] font-black tracking-tight text-slate-950 leading-[1.14] sm:leading-[1.1]">
            Built-in CRM for Your Travel Agency
          </h2>

          <p className="mt-3.5 sm:mt-5 text-xs sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Organize enquiries, manage customer follow-ups and track your sales pipeline alongside your everyday travel agency operations.
          </p>

          {/* Supported Pipeline Stages Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {CRM_PIPELINE_STAGES.map((stage, index) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center rounded-full bg-white border border-slate-200/90 px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-semibold text-slate-800 shadow-2xs">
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
          <p className="mt-2.5 text-[11px] sm:text-xs text-slate-500">
            Enquiries reach <span className="font-semibold text-slate-700">Converted</span> only when a booking is confirmed, or can be marked <span className="font-semibold text-slate-700">Lost</span> or <span className="font-semibold text-slate-700">Cancelled</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
          {CRM_FEATURES.map((item) => {
            const Icon = CRM_ICONS[item.icon] || Inbox;
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl sm:rounded-[28px] border border-slate-200/80 bg-white p-5 sm:p-8 shadow-2xs transition-all duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1"
              >
                <div>
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-[#F4F3EE] border border-slate-200/80 text-indigo-600 shadow-2xs group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-colors duration-200">
                    <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </div>

                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-indigo-600 transition-colors mt-4 sm:mt-5 block">
                    {item.badge}
                  </span>

                  <h3 className="text-lg sm:text-xl font-black text-slate-950 mt-1.5 sm:mt-2 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/features#crm"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Explore CRM &amp; Agency Features</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
