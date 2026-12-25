import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import {
  Inbox,
  CalendarClock,
  Compass,
  FileText,
  CalendarCheck,
  CreditCard,
  ArrowRight,
  Check,
} from 'lucide-react';

const PROBLEMS = [
  {
    icon: Inbox,
    problem: 'Enquiries spread across messages and spreadsheets',
    description:
      'Incoming customer travel requests live across chat threads, emails, and manual sheets with no unified record.',
    solution: 'Centralized Enquiry Management & Customer Profiles',
  },
  {
    icon: CalendarClock,
    problem: 'Follow-ups forgotten during busy travel seasons',
    description:
      'Without clear pending and overdue follow-up queues, promising customer enquiries go cold.',
    solution: 'Scheduled Follow-Up Queues & Interaction Timeline',
  },
  {
    icon: Compass,
    problem: 'Trip details maintained in separate documents',
    description:
      'Itinerary schedules, hotel stays, transport, and traveler lists fall out of sync when kept in separate files.',
    solution: 'Connected Multi-Day Trip Workspaces',
  },
  {
    icon: FileText,
    problem: 'Quotations repeatedly recalculated by hand',
    description:
      'Rebuilding spreadsheet formulas for room tariffs, vehicle rates, markups, and taxes takes unnecessary effort.',
    solution: 'Trip-Linked Quotations with Configured Markups',
  },
  {
    icon: CalendarCheck,
    problem: 'Booking details difficult to coordinate',
    description:
      'Confirming hotels, assigning vehicles, and preparing travel vouchers across teams is error-prone in scattered notes.',
    solution: 'Confirmed Booking Operations & Travel Vouchers',
  },
  {
    icon: CreditCard,
    problem: 'Customer collections difficult to track',
    description:
      'Partial installments, pending customer receivables, and supplier payables are hard to monitor accurately in diaries.',
    solution: 'Booking Invoices, Payment Records & Payables Tracking',
  },
];

export function ProblemSection() {
  return (
    <section className="bg-[#F4F7FA] py-16 sm:py-24 lg:py-28 border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCE4EE] text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
            <span>Problem &amp; Solution</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            Built for the daily realities of running a travel agency.
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Replace fragmented spreadsheets and disconnected notes with structured workflows designed for how travel teams actually operate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.problem}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE4EE] bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base sm:text-lg font-bold text-[#15283F] leading-snug">
                    {item.problem}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#4F46E5]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF2FF] shrink-0">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{item.solution}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA]"
          >
            <span>See how the full workflow connects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
