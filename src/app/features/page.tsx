import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScreenshotFrame } from '@/components/ui/ScreenshotFrame';
import { Button } from '@/components/ui/Button';
import {
  BRAND,
  APP_SIGNUP_URL,
  PRODUCT_MODULES,
  CRM_FEATURES,
  CRM_PIPELINE_STAGES,
} from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import {
  Compass,
  FileText,
  CalendarCheck,
  Users,
  Building2,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Inbox,
  GitBranch,
  CalendarClock,
  MessageSquareText,
  ArrowRightLeft,
  LucideIcon,
} from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Features — Travel Agency CRM & Management Modules',
  description:
    'Explore Your Travel Desk features: travel agency CRM, enquiry pipeline, follow-ups, trip workspaces, quotations, confirmed bookings, supplier rate sheets, invoices, and reports.',
  path: '/features',
});

const CRM_ICONS: Record<string, LucideIcon> = {
  Inbox,
  GitBranch,
  CalendarClock,
  Users,
  MessageSquareText,
  ArrowRightLeft,
};

const MODULE_ICONS: Record<string, LucideIcon> = {
  crm: Users,
  trips: Compass,
  quotations: FileText,
  bookings: CalendarCheck,
  suppliers: Building2,
  finance: CreditCard,
  reports: TrendingUp,
  branding: ShieldCheck,
};

export default function FeaturesPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <Container size="default">
        <SectionHeading
          eyebrow="Product Catalogue"
          title="Built-in CRM and Travel Agency Operations in One Workspace."
          description={`Every module in ${BRAND.name} connects customer enquiry tracking with trip planning, quotations, bookings, suppliers, invoicing, and reporting. Currently free to use.`}
          titleAs="h1"
        />

        {/* Quick Category Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16">
          {[
            { label: 'CRM & Enquiries', href: '#crm' },
            { label: 'Trip Planning', href: '#trips' },
            { label: 'Quotations', href: '#quotations' },
            { label: 'Booking Operations', href: '#bookings' },
            { label: 'Suppliers & Rates', href: '#suppliers' },
            { label: 'Invoices & Payments', href: '#finance' },
            { label: 'Reports & Analytics', href: '#reports' },
            { label: 'Agency Branding', href: '#branding' },
          ].map((pill) => (
            <a
              key={pill.href}
              href={pill.href}
              className="rounded-full border border-[#DCE4EE] bg-[#F4F7FA] hover:bg-[#EEF2FF] hover:border-[#4F46E5]/30 px-3.5 py-1.5 text-xs font-semibold text-[#15283F] transition-colors"
            >
              {pill.label}
            </a>
          ))}
        </div>

        {/* Category 1: Customer Relationship Management */}
        <section id="crm" className="scroll-mt-24 pb-14 sm:pb-20 border-b border-[#DCE4EE]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                Category 01 • Customer Relationship Management
              </span>
              <h2 className="mt-1.5 font-editorial text-2xl sm:text-4xl font-semibold text-[#15283F] tracking-tight">
                Customer Relationship Management
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Organize travel enquiries, follow-up queues, customer profiles, and interaction history—then convert qualified enquiries into trips and confirmed bookings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button href="/features/crm" variant="outline" size="sm" className="px-4 py-2">
                <span>CRM Feature Details</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
              <Button href={APP_SIGNUP_URL} variant="primary" size="sm" isExternal className="px-4 py-2">
                <span>{BRAND.primaryCta}</span>
              </Button>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-bold text-slate-500 mr-1">Supported stages:</span>
            {CRM_PIPELINE_STAGES.map((stage, index) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center rounded-full bg-[#F4F7FA] border border-[#DCE4EE] px-2.5 py-1 text-xs font-semibold text-[#15283F]">
                  {stage}
                </span>
                {index < CRM_PIPELINE_STAGES.length - 1 && (
                  <span className="text-slate-400 text-xs" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-xs text-slate-500 ml-1">(Converted upon booking confirmation; plus Lost &amp; Cancelled)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {CRM_FEATURES.map((item) => {
              const Icon = CRM_ICONS[item.icon] || Inbox;
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-6 shadow-2xs"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#DCE4EE] text-xs font-bold text-[#4F46E5] mb-4">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.badge}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#15283F] tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Category 2+: Travel Agency Operations Modules */}
        <div className="mt-14 sm:mt-20 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            Category 02 • Travel Agency Operations
          </span>
          <h2 className="mt-1.5 font-editorial text-2xl sm:text-4xl font-semibold text-[#15283F] tracking-tight">
            Connected Operational Modules
          </h2>
        </div>

        <div className="mt-8 sm:mt-12 space-y-14 sm:space-y-24">
          {PRODUCT_MODULES.filter((m) => m.id !== 'crm').map((module, idx) => {
            const Icon = MODULE_ICONS[module.id] || Compass;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={module.id}
                id={module.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[#DCE4EE] pb-14 sm:pb-20 last:border-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-xs font-bold text-[#4F46E5] mb-4">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{module.badge}</span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#15283F] tracking-tight leading-tight">
                    {module.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#15283F] leading-relaxed font-semibold">
                    {module.shortDesc}
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {module.longDesc}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={module.href}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#15283F] hover:bg-[#1E3756] text-white text-xs sm:text-sm font-bold px-4 py-2.5 transition-colors"
                    >
                      <span>View Module Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Button
                      href={APP_SIGNUP_URL}
                      variant="outline"
                      size="sm"
                      isExternal
                      className="text-xs sm:text-sm px-4 py-2.5"
                    >
                      <span>{BRAND.primaryCta}</span>
                    </Button>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ScreenshotFrame
                    imageSrc={module.screenshot}
                    imageAlt={`${BRAND.name} ${module.title}`}
                    title={module.title}
                    subtitle={module.shortDesc}
                    icon={Icon}
                    badge={module.badge}
                    aspectRatio="video"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion Card */}
        <div className="mt-14 sm:mt-20 rounded-3xl bg-[#15283F] p-6 sm:p-12 lg:p-14 text-center text-white shadow-xl border border-[#1E3756]">
          <h3 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-tight">
            {BRAND.name} is Currently Free to Use.
          </h3>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Access CRM enquiry management, trip workspaces, quotations, bookings, invoices, and reports from one connected dashboard without a subscription fee.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              isExternal
              className="w-full sm:w-auto text-xs sm:text-base py-3 sm:py-3.5"
            >
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button
              href="/request-demo"
              variant="outlineDark"
              size="lg"
              className="w-full sm:w-auto text-xs sm:text-base py-3 sm:py-3.5"
            >
              {BRAND.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
