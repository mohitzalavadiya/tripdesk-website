export const CANONICAL_SITE_URL = 'https://yourtraveldesk.in';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_SITE_URL;
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.yourtraveldesk.in';

export const APP_SIGNUP_URL = `${APP_URL}/signup`;
export const APP_LOGIN_URL = `${APP_URL}/login`;

export const BRAND = {
  name: 'Your Travel Desk',
  shortName: 'Your Travel Desk',
  tagline: 'Run Your Entire Travel Agency in One Unified Platform',
  eyebrow: 'Travel Agency Operating System',
  description:
    'Manage customer enquiries, CRM follow-ups, multi-day itineraries, quotation proposals, confirmed bookings, supplier vouchers, invoices, and payments in one place.',
  primaryCta: 'Get Started Free',
  secondaryCta: 'Book a Demo',
  supportingText: 'Your Travel Desk is currently free to use. No subscription fee.',
  contactEmail: 'supportyourtraveldesk@gmail.com',
  supportEmail: 'supportyourtraveldesk@gmail.com',
} as const;

export const NAV_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'FAQ', href: '/faq' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_PRODUCT_LINKS = [
  { label: 'Core Features', href: '/features' },
  { label: 'Workflow & How It Works', href: '/how-it-works' },
  { label: 'Request a Demo', href: '/request-demo' },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Support', href: '/contact' },
  { label: 'Agency Login', href: APP_LOGIN_URL, isExternal: true },
] as const;

export const FOOTER_RESOURCE_LINKS = [
  { label: 'Frequently Asked Questions', href: '/faq' },
  { label: 'Get Started Free', href: APP_SIGNUP_URL, isExternal: true },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
] as const;

export const CRM_PIPELINE_STAGES = [
  'New',
  'Contacted',
  'Qualified',
  'Follow-Up',
  'Quotation Sent',
  'Negotiation',
  'Converted',
] as const;

export const CRM_FEATURES = [
  {
    id: 'enquiry-management',
    badge: 'Enquiry Management',
    title: 'Manage Every Travel Enquiry in One Place',
    description:
      'Keep customer travel enquiries organized with destination, travel dates, passenger counts, budget, and notes instead of managing everything through scattered messages and spreadsheets.',
    icon: 'Inbox',
  },
  {
    id: 'crm-pipeline',
    badge: 'CRM Pipeline',
    title: 'Track Enquiries from First Contact to Booking',
    description:
      'See where each enquiry stands across supported stages—New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, and Converted (upon booking confirmation), or Lost and Cancelled.',
    icon: 'GitBranch',
  },
  {
    id: 'follow-up-management',
    badge: 'Follow-up Management',
    title: 'Never Lose Track of Customer Follow-ups',
    description:
      'Organize upcoming and pending follow-ups, filter overdue or today’s activities, record outcomes, and keep customer communication moving.',
    icon: 'CalendarClock',
  },
  {
    id: 'customer-management',
    badge: 'Customer Management',
    title: 'Keep Customer Information Organized',
    description:
      'Manage customer profiles and contact details alongside their enquiries, trips, quotations, and bookings in one connected workspace.',
    icon: 'Users',
  },
  {
    id: 'interaction-history',
    badge: 'Interaction History',
    title: 'Keep Track of Customer Interactions',
    description:
      'Record customer conversations and follow-up activities in an enquiry timeline so your team can understand the history of each enquiry.',
    icon: 'MessageSquareText',
  },
  {
    id: 'enquiry-to-booking',
    badge: 'Enquiry-to-Booking Workflow',
    title: 'Move from Enquiry to Confirmed Booking',
    description:
      'Connect your CRM workflow with trips, quotations, and bookings. Convert qualified customer enquiries into trip workspaces and continue through quotation and booking confirmation.',
    icon: 'ArrowRightLeft',
  },
] as const;

// Verified Core Product Modules from Staging
export const PRODUCT_MODULES = [
  {
    id: 'trips',
    title: 'Trip Workspaces & Itineraries',
    shortDesc: 'Build multi-day travel itineraries with destinations, schedules, passenger details, and costing in one central view.',
    longDesc: 'Stop juggling Word docs and messy folders. Create structured day-by-day itineraries with flight details, hotel check-ins, transfers, and activities. Every itinerary is linked directly to your customer profile and costing ledger.',
    badge: 'Operations & Itineraries',
    icon: 'Compass',
    screenshot: '/screenshots/trips.png',
  },
  {
    id: 'quotations',
    title: 'Fast Quotations & Proposals',
    shortDesc: 'Generate client-ready commercial proposals directly from trip workspaces with automated costing and markup.',
    longDesc: 'Speed up proposal turnaround times. Build multi-option quotations with real-time hotel and vehicle rates, custom agency margins, and clean presentation that clients understand and accept faster.',
    badge: 'Commercial Proposals',
    icon: 'FileText',
    screenshot: '/screenshots/quotations.png',
  },
  {
    id: 'bookings',
    title: 'Confirmed Bookings & Vouchers',
    shortDesc: 'Lock in confirmed services, generate supplier rooming vouchers, and track travel statuses in real time.',
    longDesc: 'Transform accepted quotations into confirmed operational bookings with a single click. Maintain booking reference codes, supplier vouchers, room allocations, and track whether a trip is Planning, Confirmed, On Trip, or Completed.',
    badge: 'Active Operations',
    icon: 'CalendarCheck',
    screenshot: '/screenshots/bookings.png',
  },
  {
    id: 'customers',
    title: 'Customer Directory & Travel History',
    shortDesc: 'Centralize traveler profiles, passport notes, dietary preferences, and multi-trip history in a unified CRM.',
    longDesc: 'Keep every client relationship intact. View all past, present, and upcoming trips for each customer, along with total lifetime spend, contact records, and quick quotation re-engagement.',
    badge: 'Agency CRM',
    icon: 'Users',
    screenshot: '/screenshots/dashboard.png',
  },
  {
    id: 'rates',
    title: 'Hotels, Vehicles & Rate Sheets',
    shortDesc: 'Maintain master supplier contracts, seasonal room rates, vehicle tariffs, and activity prices.',
    longDesc: 'No more searching through supplier emails or PDF price sheets. Store contracted room tariffs, extra bed charges, meal plans, and taxi rates in a reusable database ready to inject into any quotation.',
    badge: 'Resource Master',
    icon: 'Building2',
    screenshot: '/screenshots/dashboard.png',
  },
  {
    id: 'finance',
    title: 'Invoicing & Payment Collections',
    shortDesc: 'Issue professional tax invoices, record partial milestone installments, and track receivables automatically.',
    longDesc: 'Maintain complete financial clarity. Generate branded invoices directly from confirmed bookings, log bank and UPI installment collections, monitor supplier payables, and see gross profit margins per trip.',
    badge: 'Finance & Ledgers',
    icon: 'CreditCard',
    screenshot: '/screenshots/dashboard.png',
  },
  {
    id: 'analytics',
    title: 'Executive Dashboards & Conversion Funnel',
    shortDesc: 'Monitor total bookings, quotation win rates, receivables, and top destination trends at a glance.',
    longDesc: 'Make data-backed decisions. Track inquiries received, quotes sent, quotes viewed, quotes accepted, and net revenue. Identify your highest-grossing destinations and top repeat clients.',
    badge: 'Executive Suite',
    icon: 'TrendingUp',
    screenshot: '/screenshots/dashboard.png',
  },
  {
    id: 'branding',
    title: 'White-Label Agency Branding',
    shortDesc: 'Present your own agency identity with custom logos on vouchers, quotations, and client-facing documents.',
    longDesc: 'Maintain high trust with travelers. Your clients see your travel agency name and logo on every generated document, reinforcing your professional brand credibility.',
    badge: 'Brand Presence',
    icon: 'ShieldCheck',
    screenshot: '/screenshots/quotations.png',
  },
] as const;

export const WORKFLOW_LIFECYCLE = [
  {
    step: '01',
    title: 'Inquiry & Client Profile',
    desc: 'Capture customer details, travel dates, passenger count, and specific destination preferences.',
  },
  {
    step: '02',
    title: 'Trip Workspace Setup',
    desc: 'Map out the day-by-day travel schedule, destinations, sightseeing activities, and transport needs.',
  },
  {
    step: '03',
    title: 'Instant Quotation',
    desc: 'Pull rates from your hotel and vehicle master sheets, apply agency markup, and send a proposal.',
  },
  {
    step: '04',
    title: 'Booking Confirmation',
    desc: 'Client accepts the proposal. Convert the quotation into an active booking and issue supplier vouchers.',
  },
  {
    step: '05',
    title: 'Invoice Generation',
    desc: 'Create an invoice reflecting total package cost, applicable taxes, and milestone payment schedules.',
  },
  {
    step: '06',
    title: 'Payment Reconciliation',
    desc: 'Record advance deposits and balance payments. Monitor supplier payables and realize gross profit.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    category: 'General',
    question: 'What is Your Travel Desk?',
    answer:
      'Your Travel Desk is a specialized B2B SaaS operating system built for small travel agencies, independent tour operators, and DMCs in India and worldwide. It consolidates trip planning, quotations, booking management, supplier rates, invoicing, and payment collections into one clean, connected platform.',
  },
  {
    category: 'General',
    question: 'Who is Your Travel Desk designed for?',
    answer:
      'It is designed for boutique travel agencies, customized holiday planners, outbound & inbound tour operators, and destination management companies looking to replace fragmented spreadsheets, disorganized WhatsApp chats, and disconnected invoicing tools.',
  },
  {
    category: 'General',
    question: 'Is Your Travel Desk free to use?',
    answer:
      'Yes. Your Travel Desk is currently available free of charge. You can access the platform and manage your travel agency operations without a subscription fee.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Does Your Travel Desk include CRM?',
    answer:
      'Yes. Your Travel Desk includes CRM functionality to help travel agencies organize customer enquiries, manage follow-ups, and track their enquiry pipeline.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Can I manage customer follow-ups?',
    answer:
      'Yes. You can organize, schedule, reschedule, and track pending or overdue customer follow-up activities within the CRM workflow.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Can I track enquiries through the booking process?',
    answer:
      'Yes. You can track enquiries through supported CRM stages (New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, Converted, Lost, or Cancelled) and convert qualified enquiries into trip, quotation, and booking workflows.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Is the CRM included in the free application?',
    answer:
      'Yes. Your Travel Desk is currently free to use, and its CRM functionality is part of the application.',
  },
  {
    category: 'Features & Workflow',
    question: 'Can I generate quotations directly from trips?',
    answer:
      'Yes. Once you define a trip itinerary and select hotels and vehicles, you can generate a professional quotation with automated pricing calculations and markups in seconds.',
  },
  {
    category: 'Features & Workflow',
    question: 'Can I track partial payments and installments?',
    answer:
      'Yes. Your Travel Desk includes a dedicated payment ledger. You can record advance deposits, schedule remaining installment due dates, and monitor outstanding receivables in real time.',
  },
  {
    category: 'Features & Workflow',
    question: 'Can I store contracted hotel and taxi rates?',
    answer:
      'Yes. You can build your own library of hotels, room categories, seasonal rates, vehicle tariffs, and sightseeing activities, making quotation assembly fast and accurate.',
  },
  {
    category: 'Onboarding & Support',
    question: 'How quickly can our agency get started?',
    answer:
      'You can be up and running in under 5 minutes. No complicated installations, server setup, or technical training required. Simply create your account, configure your agency workspace, and start creating trips.',
  },
  {
    category: 'Onboarding & Support',
    question: 'Can I schedule a live product demonstration?',
    answer:
      'Yes! You can click "Book a Demo" or visit our Request Demo page to submit your details. Our team will arrange a guided walkthrough tailored to your agency’s specific operational workflow.',
  },
] as const;
