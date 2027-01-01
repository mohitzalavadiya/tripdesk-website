export const CANONICAL_SITE_URL = 'https://yourtraveldesk.in';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_SITE_URL;
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://app.yourtraveldesk.in';

export const APP_SIGNUP_URL = `${APP_URL}/signup`;
export const APP_LOGIN_URL = `${APP_URL}/login`;

export const BRAND = {
  name: 'Your Travel Desk',
  shortName: 'Your Travel Desk',
  tagline: 'Travel Agency Operating Software',
  eyebrow: 'Travel Agency Management Software with Built-in CRM',
  description:
    'Manage customer enquiries, CRM follow-ups, trips, quotations, confirmed bookings, supplier rate sheets, invoices, and payments in one travel agency workspace. Currently free to use.',
  primaryCta: 'Get Started Free',
  secondaryCta: 'Book a Demo',
  supportingText: 'Your Travel Desk is currently free to use. No subscription fee.',
  contactEmail: 'supportyourtraveldesk@gmail.com',
  supportEmail: 'supportyourtraveldesk@gmail.com',
  instagramUrl: 'https://www.instagram.com/yourtraveldesk.in/',
  linkedinUrl: 'https://www.linkedin.com/company/yourtraveldesk/',
  facebookUrl: 'https://www.facebook.com/share/1G9GQTftzJ/',
} as const;

export const PRODUCT_NAV_ITEMS = [
  {
    label: 'Platform Overview',
    description: 'See how CRM, planning, and operations connect',
    href: '/product',
  },
  {
    label: 'All Features',
    description: 'Visual catalogue of verified agency modules',
    href: '/features',
  },
  {
    label: 'CRM & Enquiries',
    description: 'Enquiry pipeline, follow-ups, and interaction history',
    href: '/features/crm',
  },
  {
    label: 'Trip & Itinerary Management',
    description: 'Day-wise itineraries, travelers, stays, and routes',
    href: '/features/trips',
  },
  {
    label: 'Quotations & Proposals',
    description: 'Trip-linked quotes with markups, taxes, and share links',
    href: '/features/quotations',
  },
  {
    label: 'Bookings & Operations',
    description: 'Confirmed bookings, dispatches, and travel documents',
    href: '/features/bookings',
  },
  {
    label: 'Rate Sheets & Resources',
    description: 'Destinations, hotels, vehicles, and rate sheets',
    href: '/features/suppliers',
  },
  {
    label: 'Finance & Payments',
    description: 'Payment tracking, receivables, and supplier payables',
    href: '/features/finance',
  },
  {
    label: 'Reports & Analytics',
    description: 'Dashboard metrics and CSV/PDF report exports',
    href: '/features/reports',
  },
] as const;

export const SOLUTIONS_NAV_ITEMS = [
  {
    label: 'Travel Agency Management Software',
    description: 'Complete guide to running agency operations in one workspace',
    href: '/travel-agency-management-software',
  },
  {
    label: 'Travel Agency CRM',
    description: 'Enquiry pipeline, follow-up queues, and booking conversion',
    href: '/travel-agency-crm',
  },
  {
    label: 'Quotations & Itineraries',
    description: 'Day-wise trip planning, rate sheets, and client proposals',
    href: '/travel-quotation-and-itinerary-management',
  },
  {
    label: 'Solutions by Agency Type',
    description: 'Travel agencies, holiday planners, operators, and DMCs',
    href: '/solutions',
  },
] as const;

export const RESOURCES_NAV_ITEMS = [
  {
    label: 'Travel Agency Guides',
    description: 'Playbooks and operational checklists for agencies',
    href: '/resources',
  },
  {
    label: 'Editorial Blog',
    description: 'Practical articles on CRM, itineraries, and finance',
    href: '/blog',
  },
  {
    label: 'How It Works',
    description: 'See how CRM connects with trips, quotes, and bookings',
    href: '/how-it-works',
  },
  {
    label: 'Frequently Asked Questions',
    description: 'Answers on CRM, workflows, data, and free access',
    href: '/faq',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_PRODUCT_LINKS = [
  { label: 'Platform Overview', href: '/product' },
  { label: 'All Features', href: '/features' },
  { label: 'CRM & Enquiries', href: '/features/crm' },
  { label: 'Trip & Itinerary Management', href: '/features/trips' },
  { label: 'Quotations & Proposals', href: '/features/quotations' },
  { label: 'Bookings & Operations', href: '/features/bookings' },
  { label: 'Finance & Payments', href: '/features/finance' },
  { label: 'Reports & Analytics', href: '/features/reports' },
] as const;

export const FOOTER_RESOURCE_LINKS = [
  { label: 'Travel Agency Guides', href: '/resources' },
  { label: 'Editorial Blog', href: '/blog' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Frequently Asked Questions', href: '/faq' },
  { label: 'Get Started Free', href: APP_SIGNUP_URL, isExternal: true },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Support', href: '/contact' },
  { label: 'Request a Demo', href: '/request-demo' },
  { label: 'Agency Login', href: APP_LOGIN_URL, isExternal: true },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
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
      'Organize upcoming and pending follow-ups, filter overdue or today’s activities, record structured outcomes, and keep customer communication moving.',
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

export const PRODUCT_MODULES = [
  {
    id: 'crm',
    slug: 'crm',
    title: 'CRM, Enquiries & Customers',
    shortDesc: 'Track travel enquiries, follow-up schedules, interaction history, and customer profiles in one connected pipeline.',
    longDesc: 'Capture enquiry requirements, organize pending and overdue follow-ups, record interactions on a unified timeline, and convert qualified enquiries directly into trip workspaces.',
    badge: 'Built-in CRM',
    icon: 'Users',
    screenshot: '/images/product/product-enquiries-showcase.webp',
    href: '/features/crm',
  },
  {
    id: 'trips',
    slug: 'trips',
    title: 'Trip Workspaces & Itineraries',
    shortDesc: 'Plan multi-day travel itineraries with destinations, travel dates, passenger lists, stays, and activities.',
    longDesc: 'Replace scattered Word documents with structured trip workspaces. Organize destinations, day-wise itinerary items, traveler rosters, hotel stays, and vehicle transfers in one central view.',
    badge: 'Trip Planning',
    icon: 'Compass',
    screenshot: '/images/product/product-trips-showcase.webp',
    href: '/features/trips',
  },
  {
    id: 'quotations',
    slug: 'quotations',
    title: 'Quotations & Commercial Proposals',
    shortDesc: 'Generate client-ready quotations from trips with markups, discounts, taxes, and shareable links.',
    longDesc: 'Assemble quotations directly from your trip workspace. Configure agency markups, discounts, and tax percentages, track Draft, Sent, Viewed, and Accepted statuses, and share client-facing proposal links.',
    badge: 'Quotations',
    icon: 'FileText',
    screenshot: '/images/product/product-quotations-showcase.webp',
    href: '/features/quotations',
  },
  {
    id: 'bookings',
    slug: 'bookings',
    title: 'Confirmed Bookings & Vouchers',
    shortDesc: 'Convert accepted quotations into confirmed bookings, manage confirmations, and generate travel vouchers.',
    longDesc: 'Create confirmed bookings with dedicated reference numbers, coordinate hotel confirmations and vehicle dispatches, and generate hotel, vehicle, activity, and booking documents.',
    badge: 'Booking Operations',
    icon: 'CalendarCheck',
    screenshot: '/images/product/product-bookings-showcase.webp',
    href: '/features/bookings',
  },
  {
    id: 'suppliers',
    slug: 'suppliers',
    title: 'Suppliers, Hotels, Vehicles & Rate Sheets',
    shortDesc: 'Maintain destinations, hotels, room types, meal plans, vehicle records, activities, and supplier rate sheets.',
    longDesc: 'Store contracted hotel tariffs, seasonal rate sheets, transport options, sightseeing activities, and supplier contacts in one searchable resource library ready to apply to trips.',
    badge: 'Supplier Management',
    icon: 'Building2',
    screenshot: '/images/product/product-hotels-showcase.webp',
    href: '/features/suppliers',
  },
  {
    id: 'finance',
    slug: 'finance',
    title: 'Invoices, Payments & Supplier Payables',
    shortDesc: 'Issue invoices with tax/GST support, record partial customer payments, and track receivables and payables.',
    longDesc: 'Generate invoices from confirmed bookings with tax and GST breakdowns, log customer payments and installments, monitor pending receivables, and track supplier payables and payouts.',
    badge: 'Finance & Ledgers',
    icon: 'CreditCard',
    screenshot: '/images/product/product-finance-showcase.webp',
    href: '/features/finance',
  },
  {
    id: 'reports',
    slug: 'reports',
    title: 'Executive Dashboard & Reports',
    shortDesc: 'Track bookings, collections, gross profit, receivables, and enquiry conversion with CSV and PDF exports.',
    longDesc: 'Monitor sales totals, customer collections, gross margins, top destinations, and enquiry-to-booking conversion trends, and export reports to CSV or PDF when needed.',
    badge: 'Reports & Analytics',
    icon: 'TrendingUp',
    screenshot: '/images/product/product-reports-showcase.webp',
    href: '/features/reports',
  },
  {
    id: 'branding',
    slug: 'quotations',
    title: 'Agency Logo & Branded Documents',
    shortDesc: 'Present your travel agency name and logo on supported client-facing quotations, vouchers, and documents.',
    longDesc: 'Configure your agency profile and logo so supported quotations, booking confirmations, itineraries, and vouchers carry your agency identity consistently.',
    badge: 'Agency Branding',
    icon: 'ShieldCheck',
    screenshot: '/images/product/product-quotations-showcase.webp',
    href: '/features/quotations',
  },
] as const;

export const WORKFLOW_LIFECYCLE = [
  {
    step: '01',
    title: 'Receive Enquiry',
    desc: 'Log customer travel requirements, destination, dates, travelers, and budget in the CRM.',
  },
  {
    step: '02',
    title: 'Manage Follow-ups',
    desc: 'Schedule follow-up tasks, track pending or overdue actions, and record interaction history.',
  },
  {
    step: '03',
    title: 'Create Trip Workspace',
    desc: 'Convert qualified enquiries into a trip workspace and build the day-wise itinerary.',
  },
  {
    step: '04',
    title: 'Prepare Quotation',
    desc: 'Add rates, markups, discounts, and taxes to prepare and share a client proposal.',
  },
  {
    step: '05',
    title: 'Confirm Booking',
    desc: 'Create a confirmed booking from the accepted quotation and generate travel documents.',
  },
  {
    step: '06',
    title: 'Generate Invoice & Payments',
    desc: 'Create booking invoices, record customer payments, and track supplier payables.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    category: 'General',
    question: 'What is Your Travel Desk?',
    answer:
      'Your Travel Desk is travel agency management software with built-in CRM. It connects customer enquiries, follow-ups, trip planning, quotations, confirmed bookings, supplier rate sheets, invoices, and payment records in one workspace.',
  },
  {
    category: 'General',
    question: 'Is Your Travel Desk free to use?',
    answer:
      'Yes. Your Travel Desk is currently available free of charge. You can access the platform and manage your travel agency operations without a subscription fee.',
  },
  {
    category: 'General',
    question: 'Who is Your Travel Desk designed for?',
    answer:
      'It is designed for travel agencies, customized holiday planners, independent tour operators, and destination management companies looking to move away from scattered spreadsheets and messaging threads.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Does Your Travel Desk include CRM?',
    answer:
      'Yes. Your Travel Desk includes CRM functionality to help travel agencies organize customer enquiries, manage follow-ups, record interaction history, and track their enquiry pipeline.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Can I manage customer follow-ups?',
    answer:
      'Yes. You can schedule, reschedule, and complete follow-up tasks, filter overdue or upcoming activities, and record structured outcomes directly inside the CRM.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Can I track enquiries through the booking process?',
    answer:
      'Yes. You can track enquiries across supported CRM stages (New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, Converted, Lost, and Cancelled). Qualified enquiries can be converted into a trip workspace, and an enquiry reaches Converted when a booking is confirmed.',
  },
  {
    category: 'CRM & Enquiries',
    question: 'Is the CRM included in the free application?',
    answer:
      'Yes. Your Travel Desk is currently free to use, and its CRM functionality is included as part of the application.',
  },
  {
    category: 'Trips & Itineraries',
    question: 'How does trip and itinerary planning work?',
    answer:
      'Each trip workspace holds travel dates, destinations, passenger lists, day-wise itinerary items, hotel stays, vehicles, and activities, keeping all operational details connected to the customer.',
  },
  {
    category: 'Quotations',
    question: 'Can I generate quotations directly from trips?',
    answer:
      'Yes. Once you set up a trip and add hotels, vehicles, or activities, you can prepare a quotation with configurable markup, discounts, and taxes, and share a link with your client.',
  },
  {
    category: 'Bookings',
    question: 'Does creating a trip or quotation automatically confirm a booking?',
    answer:
      'No. Converting an enquiry creates a trip workspace, and preparing a quotation lets you share pricing with the traveler. A booking is confirmed separately when you create and confirm a booking from the accepted quotation or trip.',
  },
  {
    category: 'Suppliers',
    question: 'Can I store hotel, vehicle, and supplier rate information?',
    answer:
      'Yes. You can maintain your own directory of destinations, hotels, room categories, meal plans, vehicles, activities, suppliers, and rate sheets to reuse when planning trips.',
  },
  {
    category: 'Invoices & Payments',
    question: 'Can I track partial payments, invoices, and supplier payables?',
    answer:
      'Yes. You can create invoices from bookings with applicable tax/GST fields, record partial customer installments, monitor outstanding receivables, and track supplier payables and payments.',
  },
  {
    category: 'Onboarding & Support',
    question: 'Can I schedule a live product demonstration?',
    answer:
      'Yes. You can click "Book a Demo" or visit the Request Demo page to submit your details, and our team will coordinate a walkthrough for your agency.',
  },
] as const;
