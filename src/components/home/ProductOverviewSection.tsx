import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { PRODUCT_MODULES } from '@/lib/constants';
import {
  Users,
  Compass,
  FileText,
  CalendarCheck,
  Building2,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';

const MODULE_ICONS: Record<string, LucideIcon> = {
  Users,
  Compass,
  FileText,
  CalendarCheck,
  Building2,
  CreditCard,
  TrendingUp,
  ShieldCheck,
};

export function ProductOverviewSection() {
  return (
    <section id="product-overview" className="scroll-mt-24 py-16 sm:py-24 lg:py-28 bg-white border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
            <span>Travel Agency Operations</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            More than a CRM. Complete travel agency operations.
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Connect customer enquiries and follow-ups directly with trip planning, quotations, confirmed bookings, supplier resources, invoicing, and reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PRODUCT_MODULES.map((item) => {
            const Icon = MODULE_ICONS[item.icon] || Compass;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 transition-all duration-200 hover:bg-white hover:border-[#4F46E5]/50 hover:shadow-lg hover:shadow-[#15283F]/5"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#DCE4EE] text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#4F46E5] mt-4 block">
                    {item.badge}
                  </span>

                  <h3 className="text-base sm:text-lg font-bold text-[#15283F] mt-1.5 tracking-tight leading-snug group-hover:text-[#4F46E5] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE4EE]/80 flex items-center justify-between text-xs font-bold text-[#15283F] group-hover:text-[#4F46E5]">
                  <span>View module details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 rounded-xl bg-[#15283F] hover:bg-[#1E3756] text-white font-semibold text-xs sm:text-sm px-6 py-3 shadow-xs transition-all"
          >
            <span>Explore Full Feature Catalogue</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
