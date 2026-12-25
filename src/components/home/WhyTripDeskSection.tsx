import React from 'react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Globe, Briefcase, MapPin, Building2, Shield, Users, Compass, CalendarCheck } from 'lucide-react';
import { BRAND } from '@/lib/constants';

const AUDIENCES = [
  {
    icon: Briefcase,
    title: 'Travel Agencies',
    description:
      'Keep customer enquiries, follow-ups, package proposals, confirmed bookings, and payment balances organized in one shared team workspace.',
  },
  {
    icon: Compass,
    title: 'Customized Holiday Planners',
    description:
      'Build day-by-day itineraries tailored to each traveler group and generate clear quotations without maintaining separate Word and Excel sheets.',
  },
  {
    icon: MapPin,
    title: 'Independent Tour Operators',
    description:
      'Coordinate multi-destination tours, stored hotel and vehicle rates, operational confirmations, and client payment installments together.',
  },
  {
    icon: Globe,
    title: 'Destination Management Companies',
    description:
      'Manage local supplier records, hotel rate sheets, vehicle dispatches, and booking operations across destinations from a single platform.',
  },
];

const TEAM_ROLES = [
  {
    icon: Shield,
    role: 'AGENCY OWNERS',
    title: 'Operational visibility & access control',
    description:
      'Review dashboard totals for bookings, collections, receivables, payables, and gross profit while managing staff accounts and module permissions.',
  },
  {
    icon: Users,
    role: 'SALES & CRM STAFF',
    title: 'Enquiry pipelines & follow-up tracking',
    description:
      'Manage assigned travel enquiries, log customer interactions, stay on top of pending or overdue follow-ups, and convert qualified leads into trips.',
  },
  {
    icon: Building2,
    role: 'TRIP PLANNERS',
    title: 'Itineraries, suppliers & quotations',
    description:
      'Assemble day-wise schedules from stored hotels, vehicles, and activities, apply configured markups and taxes, and prepare client quotations.',
  },
  {
    icon: CalendarCheck,
    role: 'BOOKING & OPERATIONS',
    title: 'Confirmations, dispatches & ledgers',
    description:
      'Manage confirmed bookings, hotel confirmations, vehicle dispatches, travel vouchers, invoices, and customer or supplier payment records.',
  },
];

export function WhyTripDeskSection() {
  return (
    <>
      {/* Who Uses Your Travel Desk — Warm Alabaster */}
      <section id="audiences" className="scroll-mt-24 bg-[#F7F5F0] py-16 sm:py-24 lg:py-28 border-b border-[#E6E1D6]">
        <Container size="default">
          <Reveal className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Built for Travel Businesses
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#15283F] leading-[1.12]">
              Who uses {BRAND.name}.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              One connected workspace designed for travel teams handling custom itineraries, client quotations, bookings, and supplier coordination.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 border-t border-[#DED8CB] pt-10">
            {AUDIENCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <div className="flex flex-col">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15283F] text-[#A5B4FC] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#15283F]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Owner & Team Roles — Deep Navy */}
      <section id="team-benefits" className="relative overflow-hidden scroll-mt-24 bg-[#15283F] text-white py-16 sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-[#4F46E5]/15 blur-3xl"
          aria-hidden="true"
        />
        <Container size="default" className="relative z-10">
          <Reveal className="max-w-3xl mb-12 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
              Role-Based Collaboration
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Clear structure for owners and travel teams.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Invite staff members into your agency workspace with configurable permissions across CRM enquiries, trips, quotations, bookings, finance, and reports.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-white/15 pt-10">
            {TEAM_ROLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 50}>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-[#A5B4FC] mb-3">
                      <Icon className="h-4.5 w-4.5 shrink-0" />
                      <span className="text-[11px] font-bold uppercase tracking-widest">
                        {item.role}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
