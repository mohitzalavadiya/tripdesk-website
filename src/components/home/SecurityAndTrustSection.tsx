import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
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
    <section className="bg-[#F7F5F0] py-16 sm:py-24 lg:py-28 border-b border-[#E6E1D6]">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Accountability &amp; Support
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#15283F] leading-[1.15]">
              Structured permissions, audit trails, and direct team support.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every agency workspace keeps customer enquiries, trip budgets, quotations, and payment records scoped to your organization with clear staff controls.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
              >
                <span>Contact our support team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-slate-600 hover:text-[#15283F] transition-colors"
              >
                About {BRAND.name}
              </Link>
              <Link
                href="/privacy"
                className="text-sm font-semibold text-slate-600 hover:text-[#15283F] transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-[#DED8CB] pt-8 lg:border-t-0 lg:pt-0">
            {TRUST_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 50}>
                  <div className="flex flex-col border-t border-[#DED8CB] pt-5">
                    <div className="flex items-center gap-2.5 text-[#4F46E5] mb-2.5">
                      <Icon className="h-4.5 w-4.5 shrink-0" />
                      <h3 className="text-base font-bold text-[#15283F]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
