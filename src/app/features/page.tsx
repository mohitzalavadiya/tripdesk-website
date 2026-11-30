import React from 'react';
import type { Metadata } from 'next';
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

export const metadata: Metadata = {
  title: 'Features — Travel Agency CRM & Management Modules',
  description:
    'Explore Travel Agency CRM and Operations modules in Your Travel Desk: enquiry management, CRM pipeline, follow-ups, trip workspaces, quotations, bookings, and payment tracking.',
  alternates: {
    canonical: '/features',
  },
};

const CRM_ICONS: Record<string, LucideIcon> = {
  Inbox,
  GitBranch,
  CalendarClock,
  Users,
  MessageSquareText,
  ArrowRightLeft,
};

const MODULE_ICONS: Record<string, LucideIcon> = {
  trips: Compass,
  quotations: FileText,
  bookings: CalendarCheck,
  customers: Users,
  rates: Building2,
  finance: CreditCard,
  analytics: TrendingUp,
  branding: ShieldCheck,
};

export default function FeaturesPage() {
  return (
    <div className="py-10 sm:py-20 lg:py-32 bg-white">
      <Container size="default">
        <SectionHeading
          eyebrow="CRM & Agency Operations"
          title="Engineered specifically for travel agency operations."
          description={`Every module in ${BRAND.name} connects customer relationship management with real tour operator workflows. Manage enquiries, follow-ups, trips, quotations, and bookings in one place.`}
        />

        {/* Customer Relationship Management Section */}
        <section id="crm" className="scroll-mt-24 mt-12 sm:mt-20 pb-12 sm:pb-20 border-b border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Built-in CRM
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Customer Relationship Management
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Organize travel enquiries, follow-ups, customer profiles, and interaction history before converting qualified enquiries into trips and bookings.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                href={APP_SIGNUP_URL}
                variant="primary"
                size="sm"
                isExternal
                className="text-xs sm:text-sm px-4 sm:px-5"
              >
                <span>{BRAND.primaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-bold text-slate-500 mr-1">Supported stages:</span>
            {CRM_PIPELINE_STAGES.map((stage, index) => (
              <React.Fragment key={stage}>
                <span className="inline-flex items-center rounded-full bg-[#F4F3EE] border border-slate-200/90 px-2.5 py-1 text-xs font-semibold text-slate-800">
                  {stage}
                </span>
                {index < CRM_PIPELINE_STAGES.length - 1 && (
                  <span className="text-slate-400 text-xs" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-xs text-slate-500 ml-1">(plus Lost &amp; Cancelled)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {CRM_FEATURES.map((item) => {
              const Icon = CRM_ICONS[item.icon] || Inbox;
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="rounded-2xl border border-slate-200/90 bg-[#F4F3EE]/70 p-5 sm:p-7 shadow-2xs"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/80 text-xs font-bold text-indigo-700 mb-4 shadow-2xs">
                    <Icon className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{item.badge}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-snug">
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

        {/* Travel Agency Operations Section Heading */}
        <div className="mt-12 sm:mt-20 mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Operations Suite
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Travel Agency Operations
          </h2>
        </div>

        {/* Feature Deep-Dive Grid */}
        <div className="mt-8 sm:mt-14 space-y-12 sm:space-y-24 lg:space-y-32">
          {PRODUCT_MODULES.map((module, idx) => {
            const Icon = MODULE_ICONS[module.id] || Compass;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={module.id}
                id={module.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-b border-slate-100 pb-12 sm:pb-24 last:border-0 last:pb-0"
              >
                {/* Details Column */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-bold text-indigo-700 mb-3 sm:mb-4 shadow-2xs">
                    <Icon className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{module.badge}</span>
                  </div>

                  <h2 className="text-xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-tight">
                    {module.title}
                  </h2>

                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-700 leading-relaxed font-semibold">
                    {module.shortDesc}
                  </p>

                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {module.longDesc}
                  </p>

                  <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                    <Button
                      href={APP_SIGNUP_URL}
                      variant="primary"
                      size="sm"
                      isExternal
                      className="text-xs sm:text-sm px-4 sm:px-5"
                    >
                      <span>{BRAND.primaryCta}</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                    <Button
                      href="/request-demo"
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm px-4 sm:px-5"
                    >
                      Book Demo
                    </Button>
                  </div>
                </div>

                {/* Screenshot Visual Column */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <ScreenshotFrame
                    imageSrc={module.screenshot}
                    imageAlt={`${BRAND.name} ${module.title}`}
                    title={module.title}
                    subtitle={module.shortDesc}
                    icon={Icon}
                    badge={module.badge}
                    aspectRatio="video"
                    floatingChips={[
                      {
                        label: module.title,
                        sublabel: 'Verified SaaS Module',
                        icon: Icon,
                        position: 'top-right',
                      },
                    ]}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Conversion Card */}
        <div className="mt-14 sm:mt-24 rounded-2xl sm:rounded-3xl bg-[#0F172A] p-5 sm:p-14 text-center text-white shadow-2xl border border-slate-800 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-full max-w-xs sm:w-96 opacity-25 blur-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(79, 70, 229, 0.4) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          <h3 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            Ready to streamline your travel desk?
          </h3>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
            Get instant access to all 8 core management modules. No setup fees, no credit card required.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button
              href={APP_SIGNUP_URL}
              variant="primary"
              size="lg"
              isExternal
              className="w-full sm:w-auto shadow-md shadow-indigo-600/30 text-xs sm:text-base py-3 sm:py-3.5"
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
              Book a Demo
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
