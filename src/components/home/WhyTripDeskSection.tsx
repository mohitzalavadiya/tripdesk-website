import React from 'react';
import { Container } from '@/components/layout/Container';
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
      {/* Section 8: Who Uses Your Travel Desk */}
      <section id="audiences" className="scroll-mt-24 bg-[#15283F] py-16 sm:py-24 lg:py-28 text-white">
        <Container size="default">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#A5B4FC] mb-3.5">
              <span>Built for Travel Businesses</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-white leading-[1.14]">
              Who uses {BRAND.name}
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              One connected workspace designed for travel teams that handle custom itineraries, client quotations, bookings, and supplier coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {AUDIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs hover:bg-white/10 transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Section 9: Owner and Team Benefits */}
      <section id="team-benefits" className="scroll-mt-24 bg-[#F4F7FA] py-16 sm:py-24 lg:py-28 border-b border-[#DCE4EE]">
        <Container size="default">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCE4EE] text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
              <span>Role-Based Collaboration</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
              Clear structure for owners and travel teams.
            </h2>
            <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Invite staff members into your agency workspace with configurable permissions across CRM enquiries, trips, quotations, bookings, finance, and reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {TEAM_ROLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-2xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#4F46E5] mt-4 block">
                    {item.role}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#15283F] mt-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
