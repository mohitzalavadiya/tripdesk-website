'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import {
  TrendingUp,
  Compass,
  FileText,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard & Reports',
    tag: 'EXECUTIVE OVERVIEW',
    icon: TrendingUp,
    title: 'Clear visibility over bookings, receivables, and conversion funnels.',
    description:
      'Review total bookings, customer collections, pending receivables, supplier payables, gross profit, and enquiry-to-booking conversion steps in one dashboard.',
    bullets: [
      'Track total bookings, collections, receivables, and payables',
      'Monitor enquiry and quotation progression across stages',
      'Export reports in CSV or PDF formats when needed',
    ],
    screenshot: '/screenshots/dashboard.png',
    screenshotAlt: 'Your Travel Desk Executive Dashboard screen',
    appPath: 'app.yourtraveldesk.in/dashboard',
    href: '/features/reports',
  },
  {
    id: 'trips',
    label: 'Trip Workspaces',
    tag: 'ITINERARY PLANNING',
    icon: Compass,
    title: 'Organize multi-day itineraries, destinations, and travelers in one place.',
    description:
      'Manage day-wise travel schedules, linked hotels, vehicles, sightseeing activities, and traveler lists inside each trip workspace.',
    bullets: [
      'Structured day-by-day schedules with day and item reordering',
      'Reusable day templates and package templates',
      'Track trip statuses from Planning through Completed',
    ],
    screenshot: '/screenshots/trips.png',
    screenshotAlt: 'Your Travel Desk Trip Workspaces screen',
    appPath: 'app.yourtraveldesk.in/trips',
    href: '/features/trips',
  },
  {
    id: 'quotations',
    label: 'Quotations',
    tag: 'COMMERCIAL PROPOSALS',
    icon: FileText,
    title: 'Prepare trip-linked quotations with configured markups and taxes.',
    description:
      'Generate client-ready proposals directly from your trip workspace, preserve line-item snapshots, and share secure client links.',
    bullets: [
      'Configurable markups, discounts, and tax percentages',
      'Track Draft, Sent, Viewed, Accepted, and Rejected statuses',
      'Display your agency logo on supported client-facing quotes',
    ],
    screenshot: '/screenshots/quotations.png',
    screenshotAlt: 'Your Travel Desk Quotations screen',
    appPath: 'app.yourtraveldesk.in/quotations',
    href: '/features/quotations',
  },
  {
    id: 'bookings',
    label: 'Bookings & Vouchers',
    tag: 'CONFIRMED OPERATIONS',
    icon: CalendarCheck,
    title: 'Manage confirmed bookings, dispatches, and travel documents.',
    description:
      'Convert accepted quotations into confirmed bookings, track payment balances, coordinate hotel and vehicle confirmations, and generate vouchers.',
    bullets: [
      'Booking reference numbers with unpaid, partial, and paid status',
      'Hotel confirmations, vehicle dispatches, and activity tracking',
      'Generate hotel, vehicle, activity, and booking documents',
    ],
    screenshot: '/screenshots/bookings.png',
    screenshotAlt: 'Your Travel Desk Bookings and Operations screen',
    appPath: 'app.yourtraveldesk.in/bookings',
    href: '/features/bookings',
  },
];

export function CapabilitiesStrip() {
  const [activeTabId, setActiveTabId] = useState('dashboard');
  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <section className="bg-white py-16 sm:py-24 lg:py-28 border-b border-[#DCE4EE]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-3.5">
            <span>Inside the Application</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#15283F] leading-[1.14]">
            Explore the actual workspace built for travel agencies.
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Switch between core operational screens to see how Your Travel Desk organizes trips, quotations, bookings, and executive metrics.
          </p>
        </div>

        {/* Interactive Product Preview */}
        <div className="rounded-2xl sm:rounded-3xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 sm:p-8 lg:p-10 shadow-xs">
          {/* Accessible Tabs */}
          <div
            role="tablist"
            aria-label="Application module previews"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 pb-6 border-b border-[#DCE4EE]"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 sm:px-5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#15283F] text-white shadow-sm'
                      : 'bg-white hover:bg-white/90 text-[#15283F] border border-[#DCE4EE]'
                  }`}
                >
                  <TabIcon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#A5B4FC]' : 'text-[#4F46E5]'}`} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            role="tabpanel"
            id={`panel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
            className="pt-6 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] bg-[#EEF2FF] border border-[#4F46E5]/20 px-3 py-1 rounded-full mb-4">
                  <ActiveIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{activeTab.tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#15283F] tracking-tight leading-snug">
                  {activeTab.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeTab.description}
                </p>

                <div className="mt-5 space-y-2.5">
                  {activeTab.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#15283F] font-medium">
                      <div className="h-4.5 w-4.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="h-3.5 w-3.5 stroke-[2.5]" />
                      </div>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCE4EE]">
                <Link
                  href={activeTab.href}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA] group"
                >
                  <span>Explore {activeTab.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCE4EE] bg-white p-2.5 sm:p-4 shadow-lg shadow-[#15283F]/5">
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100 min-w-0">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <div className="h-2.5 w-2.5 rounded-full bg-rose-400 shrink-0" />
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shrink-0" />
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0" />
                    <span className="ml-2 text-[11px] font-mono text-slate-500 truncate">
                      {activeTab.appPath}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#4F46E5] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full shrink-0">
                    {activeTab.label}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F4F7FA]">
                  <Image
                    src={activeTab.screenshot}
                    alt={activeTab.screenshotAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 680px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
