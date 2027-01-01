import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { APP_SIGNUP_URL, BRAND } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';
import { ArrowRight, Briefcase, Compass, MapPin, Globe, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Solutions — For Travel Agencies, Tour Operators & DMCs',
  description:
    'Discover how Your Travel Desk supports travel agencies, customized holiday planners, independent tour operators, and destination management companies.',
  path: '/solutions',
});

const SEGMENTS = [
  {
    icon: Briefcase,
    title: 'Travel Agencies',
    summary: 'Replace scattered messaging threads and spreadsheets with one structured agency workspace.',
    workflows: [
      'Centralize incoming customer enquiries and assign follow-ups to staff.',
      'Track client proposals and confirmed bookings with shared links.',
      'Monitor advance deposits, pending receivables, and supplier payables.',
    ],
  },
  {
    icon: Compass,
    title: 'Customized Holiday Planners',
    summary: 'Craft multi-day personalized itineraries with consistent costing and clear client proposals.',
    workflows: [
      'Structure day-wise itineraries using reusable day and package templates.',
      'Keep traveler counts, room preferences, and transport notes tied to the trip.',
      'Share polished read-only quotation and trip portals bearing your agency logo.',
    ],
  },
  {
    icon: MapPin,
    title: 'Independent Tour Operators',
    summary: 'Coordinate multi-destination schedules, hotel stays, vehicle dispatches, and collections.',
    workflows: [
      'Store destinations, hotels, vehicles, and rate sheets in one resource library.',
      'Coordinate hotel confirmations and vehicle dispatches per booking.',
      'Track partial customer installments and booking payment statuses.',
    ],
  },
  {
    icon: Globe,
    title: 'Destination Management Companies',
    summary: 'Organize ground operations, contracted tariffs, and team permissions across staff roles.',
    workflows: [
      'Maintain structured hotel room types, meal plans, and seasonal rate sheets.',
      'Control view, edit, and export permissions with owner and staff profiles.',
      'Record operational changes in agency audit logs for accountability.',
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-[#F7F5F0]">
      <section className="bg-[#F7F5F0] border-b border-[#E6E1D6] py-14 sm:py-20 lg:py-24">
        <Container size="default">
          <SectionHeading
            eyebrow="Solutions"
            title="One platform adapted to how your travel business works."
            description={`${BRAND.name} provides the same core verified CRM, trip planning, quotation, booking, and finance capabilities across travel agencies, holiday planners, operators, and DMCs.`}
            titleAs="h1"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F5F0]">
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {SEGMENTS.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.title}
                  className="border-t border-[#E6E1D6] pt-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#15283F] text-[#A5B4FC]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F]">
                        {seg.title}
                      </h2>
                    </div>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {seg.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {seg.workflows.map((wf) => (
                        <li key={wf} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#15283F]">
                          <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                          <span>{wf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="/features"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
                    >
                      <span>Explore matching features</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#15283F] py-16 sm:py-24 text-center text-white">
        <Container size="narrow">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
            Currently Free to Use Across Your Agency.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Create your agency workspace and organize enquiries, trips, quotations, bookings, and payment ledgers without a subscription fee.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal>
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button href="/request-demo" variant="outlineDark" size="lg">
              <span>{BRAND.secondaryCta}</span>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
