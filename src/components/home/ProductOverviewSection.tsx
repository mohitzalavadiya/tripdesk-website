import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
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
    <section
      id="product-overview"
      className="scroll-mt-24 py-16 sm:py-24 lg:py-28 bg-[#F7F5F0] border-b border-[#E6E1D6]"
    >
      <Container size="default">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Travel Agency Operations
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#15283F] leading-[1.12]">
              More than a CRM. Complete agency operations.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 shrink-0 self-start lg:self-auto">
            <Link
              href="/travel-agency-management-software"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
            >
              <span>Platform Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/product"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15283F] hover:text-[#4F46E5]"
            >
              <span>Product Architecture</span>
            </Link>
            <Link
              href="/travel-quotation-and-itinerary-management"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
            >
              <span>Quotes &amp; Itineraries</span>
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15283F] hover:text-[#4F46E5]"
            >
              <span>All Features</span>
            </Link>
          </div>
        </Reveal>

        {/* Clean 2-Column Editorial Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E6E1D6]">
          {PRODUCT_MODULES.map((item, idx) => {
            const Icon = MODULE_ICONS[item.icon] || Compass;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group flex items-start gap-5 py-7 sm:py-8 border-b border-[#DED8CB] transition-colors hover:bg-white/60 px-3 sm:px-5 ${
                  idx % 2 === 0 ? 'md:border-r md:border-[#DED8CB]' : ''
                }`}
              >
                <span className="text-xs font-bold tabular-nums text-[#4F46E5] mt-1.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[#4F46E5]">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-widest">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] group-hover:text-[#4F46E5] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
                    {item.shortDesc}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#4F46E5] group-hover:translate-x-1 transition-all shrink-0 mt-2" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
