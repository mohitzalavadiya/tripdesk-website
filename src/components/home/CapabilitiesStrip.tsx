'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import {
  TrendingUp,
  Inbox,
  Compass,
  FileText,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    tag: 'EXECUTIVE OVERVIEW',
    icon: TrendingUp,
    title: 'Clear visibility over bookings, collections, and conversion funnels.',
    description:
      'Review total bookings, customer collections, pending receivables, supplier payables, gross profit, and enquiry-to-booking conversion steps in one dashboard.',
    bullets: [
      'Track total bookings, collections, receivables, and payables',
      'Monitor enquiry and quotation progression across stages',
      'Export reports in CSV or PDF formats when needed',
    ],
    screenshot: '/images/product/product-dashboard-showcase.webp',
    screenshotAlt: 'Your Travel Desk Executive Dashboard screen',
    appPath: 'app.yourtraveldesk.in/dashboard',
    href: '/features/reports',
  },
  {
    id: 'enquiries',
    label: 'CRM Pipeline',
    tag: 'ENQUIRIES & LEADS',
    icon: Inbox,
    title: 'Manage every travel enquiry across a structured pipeline.',
    description:
      'Track inbound requirements by stage, workload queue, follow-up urgency, and consultant ownership before converting qualified leads into trip workspaces.',
    bullets: [
      'Switch smoothly between Kanban Board and Table views',
      'Filter by Needs Attention, Due Today, or Quotation Sent',
      'Preserve linked customer history and enquiry notes',
    ],
    screenshot: '/images/product/product-enquiries-showcase.webp',
    screenshotAlt: 'Your Travel Desk Enquiries and CRM pipeline screen',
    appPath: 'app.yourtraveldesk.in/enquiries',
    href: '/features/crm',
  },
  {
    id: 'trips',
    label: 'Trips',
    tag: 'ITINERARY PLANNING',
    icon: Compass,
    title: 'Organize multi-day itineraries, destinations, and travelers together.',
    description:
      'Manage day-wise travel schedules, linked hotels, vehicles, sightseeing activities, and traveler lists inside each trip workspace.',
    bullets: [
      'Structured day-by-day schedules with day and item reordering',
      'Reusable day templates and package templates',
      'Track trip statuses from Planning through Completed',
    ],
    screenshot: '/images/product/product-trips-showcase.webp',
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
    screenshot: '/images/product/product-quotations-showcase.webp',
    screenshotAlt: 'Your Travel Desk Quotations screen',
    appPath: 'app.yourtraveldesk.in/quotations',
    href: '/features/quotations',
  },
  {
    id: 'bookings',
    label: 'Bookings',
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
    screenshot: '/images/product/product-bookings-showcase.webp',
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
    <section
      id="product-walkthrough"
      className="scroll-mt-24 bg-[#15283F] text-white py-16 sm:py-24 lg:py-28"
    >
      <Container size="default">
        <Reveal className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
            Inside the Platform
          </span>
          <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            Explore the actual workspace built for travel agencies.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Switch between live product screens to see how Your Travel Desk organizes enquiries, itineraries, quotations, bookings, and executive metrics.
          </p>
        </Reveal>

        {/* Accessible Editorial Tabs */}
        <div
          role="tablist"
          aria-label="Application module previews"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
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
                className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-white text-[#15283F] border-white shadow-sm'
                    : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                <TabIcon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#4F46E5]' : 'text-[#A5B4FC]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC] mb-3">
                <ActiveIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{activeTab.tag}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
                {activeTab.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeTab.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-100 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-[#A5B4FC] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <Link
                href={activeTab.href}
                className="inline-flex items-center gap-2 text-sm font-bold text-white border-b-2 border-[#A5B4FC] pb-0.5 hover:text-[#A5B4FC] transition-colors"
              >
                <span>Explore {activeTab.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0E1C2E] shadow-2xl shadow-black/35">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0E1C2E] border-b border-white/10 text-white text-xs">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="text-[11px] font-medium text-slate-300 truncate">
                  {activeTab.appPath}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A5B4FC] shrink-0">
                  Live UI
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#F4F7FA]">
                <Image
                  src={activeTab.screenshot}
                  alt={activeTab.screenshotAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
