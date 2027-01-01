import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { BRAND, APP_SIGNUP_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us — Purpose-Built Travel SaaS',
  description:
    'Learn about Your Travel Desk, a focused SaaS operating system engineered to eliminate spreadsheet chaos for independent travel agencies and tour operators.',
  path: '/about',
});

const PRINCIPLES = [
  {
    title: 'Focused on Travel Realities',
    desc: 'Every module is built around travel agency workflows: customer enquiries, follow-ups, day-wise itineraries, supplier rate sheets, bookings, and payment records.',
  },
  {
    title: 'Clear, Practical Structure',
    desc: 'Organized around how boutique agencies and tour desks actually work so teams can adopt one connected workspace without complicated IT setup.',
  },
  {
    title: 'Connected Operations',
    desc: 'Keep customer profiles, enquiry follow-ups, trip workspaces, quotations, bookings, and invoices connected so teams do not re-enter the same details across separate apps.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Our Focus & Philosophy"
          title="Built for Modern Travel Agencies"
          description={`${BRAND.name} was built to solve a clear problem: travel professionals forced to run their agencies across scattered messaging threads, spreadsheets, and disconnected invoicing tools.`}
          titleAs="h1"
        />

        <div className="mt-8 sm:mt-14 space-y-8 sm:space-y-10 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          <div className="rounded-2xl sm:rounded-3xl border border-[#E6E1D6] bg-white p-6 sm:p-10 shadow-xs">
            <h2 className="font-editorial text-xl sm:text-3xl font-semibold text-[#15283F] mb-3 sm:mb-4 tracking-tight">
              Why We Built {BRAND.name}
            </h2>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Travel agencies create memorable experiences for travelers, yet managing daily agency operations across separate tools is exhausting. Enquiries sit in messaging apps, follow-ups get missed, itineraries live in separate documents, supplier rates stay buried in PDFs, and installment tracking depends on manual spreadsheets.
            </p>
            <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-600 leading-relaxed">
              {BRAND.name} brings customer relationship management and travel operations together in one workspace—connecting enquiries, follow-ups, trips, quotations, confirmed bookings, supplier records, invoices, and payments.
            </p>
          </div>

          <div className="rounded-2xl sm:rounded-3xl border border-[#E6E1D6] bg-white p-6 sm:p-8 shadow-2xs">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3 tracking-tight">
              Operator &amp; Support Details
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {BRAND.name} is operated by <strong className="text-[#15283F]">Mohit Zalavadiya</strong>, based in <strong className="text-[#15283F]">Surat, Gujarat, India</strong>. For product questions, onboarding guidance, or operational feedback, contact our support inbox directly at{' '}
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="font-semibold text-[#4F46E5] underline hover:text-[#4338CA]"
              >
                {BRAND.contactEmail}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-xl sm:text-3xl font-semibold text-[#15283F] mb-4 sm:mb-6 tracking-tight">
              Our Core Principles
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6 shadow-2xs hover:border-[#4F46E5]/40 transition-colors"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#15283F] flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#4F46E5] shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 pl-6 sm:pl-7 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl border border-[#1E3756] bg-[#15283F] p-6 sm:p-10 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-8 shadow-sm text-white">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Experience {BRAND.name} Today
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-300 max-w-md">
                {BRAND.name} is currently free to use. Access the platform and manage your travel agency operations without a subscription fee.
              </p>
            </div>
            <div className="mt-5 sm:mt-0 shrink-0">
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
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6 sm:p-8 shadow-2xs">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3 tracking-tight">
              Product Transparency &amp; Helpful Links
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We publish only capabilities that exist in the working application and keep legal, privacy, and data-handling policies easy to inspect. {BRAND.name} focuses on CRM, itineraries, quotations, bookings, supplier rate sheets, GST-ready invoicing, and payment ledgers—without claiming GDS flight APIs, preloaded hotel databases, or built-in WhatsApp Business API sending.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold">
              <Link href="/product" className="text-[#4F46E5] hover:underline">
                Product architecture &amp; modules →
              </Link>
              <Link href="/features" className="text-[#4F46E5] hover:underline">
                Full feature catalogue →
              </Link>
              <Link href="/solutions" className="text-[#4F46E5] hover:underline">
                Solutions by agency type →
              </Link>
              <Link href="/resources" className="text-[#4F46E5] hover:underline">
                Travel agency guides &amp; resources →
              </Link>
              <Link href="/privacy" className="text-[#15283F] hover:text-[#4F46E5]">
                Privacy Policy →
              </Link>
              <Link href="/contact" className="text-[#15283F] hover:text-[#4F46E5]">
                Contact support →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
