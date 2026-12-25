import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ShieldCheck, FileClock, Mail, Layers, ArrowRight } from 'lucide-react';
import { BRAND } from '@/lib/constants';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Role-Based Team Permissions',
    description:
      'Separate agency owner and staff accounts with per-module permission profiles controlling view, create, edit, and export access.',
  },
  {
    icon: FileClock,
    title: 'Agency Activity Audit Logs',
    description:
      'Important workspace actions and entity updates are recorded in agency audit logs for accountability across your team.',
  },
  {
    icon: Mail,
    title: 'Direct Support & Guided Demos',
    description: `Reach our team directly via ${BRAND.contactEmail} or schedule a personalized walkthrough on the Request Demo page.`,
  },
  {
    icon: Layers,
    title: 'Transparent, Product-First Design',
    description:
      'Built strictly around travel agency workflows—no fabricated metrics, no locked paywalls, and full clarity on what the platform supports.',
  },
];

export function SecurityAndTrustSection() {
  return (
    <section className="bg-white py-16 sm:py-24 lg:py-28 border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-4">
              <span>Accountability &amp; Support</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#15283F] leading-[1.15]">
              Structured permissions, audit trails, and direct team support.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every agency workspace keeps customer enquiries, trip budgets, quotations, and payment records scoped to your organization with clear staff controls.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA]"
              >
                <span>Contact our support team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/privacy"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#15283F]"
              >
                <span>Read Privacy Policy</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-5 sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#DCE4EE] text-[#4F46E5]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#15283F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
