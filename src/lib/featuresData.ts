export interface FeatureDetailConfig {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  screenshot: string | null;
  screenshotAlt: string;
  problemTitle: string;
  problems: string[];
  howItWorksTitle: string;
  howItWorksSteps: { title: string; detail: string }[];
  capabilities: { title: string; description: string }[];
  relatedWorkflowLinks: { label: string; href: string }[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const FEATURE_DETAILS: Record<string, FeatureDetailConfig> = {
  crm: {
    slug: 'crm',
    eyebrow: 'Customer Relationship Management',
    title: 'Every Travel Enquiry Deserves a Structured Follow-Up.',
    subtitle:
      'Organize incoming travel enquiries, manage pending and overdue follow-ups, record interaction history, and connect qualified leads directly to trips and bookings.',
    screenshot: '/images/product/product-enquiries-showcase.webp',
    screenshotAlt: 'Your Travel Desk CRM and Enquiry Management',
    problemTitle: 'Why agency enquiries slip through the cracks',
    problems: [
      'Customer enquiries sit scattered across personal chat threads and spreadsheets.',
      'Follow-ups are forgotten when consultants juggle multiple active itineraries.',
      'Team members lack visibility into prior conversations when picking up an enquiry.',
      'Repeating customer and travel requirement details when creating a trip wastes time.',
    ],
    howItWorksTitle: 'How CRM works in Your Travel Desk',
    howItWorksSteps: [
      {
        title: 'Capture Enquiry Details',
        detail:
          'Log destination, travel dates, passenger counts, budget, source, priority, and customer contact details in one enquiry record.',
      },
      {
        title: 'Schedule & Track Follow-ups',
        detail:
          'Create follow-up tasks, view overdue, today’s, and upcoming queues, reschedule as needed, and record structured call or outreach outcomes.',
      },
      {
        title: 'Progress Through Supported Pipeline Stages',
        detail:
          'Move enquiries across New, Contacted, Qualified, Follow-Up, Quotation Sent, and Negotiation—or mark as Lost (with a structured reason) or Cancelled.',
      },
      {
        title: 'Convert to Trip & Confirm Booking',
        detail:
          'Convert a qualified enquiry into a Trip workspace with one action. The enquiry moves to Converted once an authorized booking is confirmed.',
      },
    ],
    capabilities: [
      {
        title: 'Enquiry Management',
        description: 'Centralize every travel request with traveler counts, destinations, dates, budget, and notes.',
      },
      {
        title: 'CRM Pipeline Stages',
        description: 'Track stage progress clearly from New through Negotiation, Converted, Lost, or Cancelled.',
      },
      {
        title: 'Follow-up Queues',
        description: 'Filter follow-ups by Overdue, Today, Upcoming, and Completed so nothing is overlooked.',
      },
      {
        title: 'Customer Directory',
        description: 'Connect each customer profile to their enquiries, trips, quotations, and bookings.',
      },
      {
        title: 'Interaction Timeline',
        description: 'Maintain an activity log of customer interactions and follow-up outcomes per enquiry.',
      },
      {
        title: 'Team Assignment',
        description: 'Assign enquiries to staff members within your agency workspace.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'See full CRM-to-Booking workflow', href: '/how-it-works' },
      { label: 'Explore Trip & Itinerary Management', href: '/features/trips' },
    ],
    relatedSlugs: ['trips', 'quotations', 'bookings'],
    faqs: [
      {
        question: 'When does an enquiry become Converted?',
        answer:
          'An enquiry transitions to Converted when an authorized booking is confirmed—creating a trip or quotation does not automatically mark it converted.',
      },
      {
        question: 'Does the CRM send automatic WhatsApp messages?',
        answer:
          'No. Follow-ups and interaction logs are managed directly by your team inside the CRM workspace without automated WhatsApp messaging.',
      },
    ],
  },
  trips: {
    slug: 'trips',
    eyebrow: 'Trip & Itinerary Management',
    title: 'Structured Day-Wise Trip Workspaces for Every Tour.',
    subtitle:
      'Keep destinations, day-by-day schedules, traveler rosters, hotel stays, vehicles, and activities organized in one trip workspace.',
    screenshot: '/images/product/product-trips-showcase.webp',
    screenshotAlt: 'Your Travel Desk Trip Workspaces screen',
    problemTitle: 'Common challenges with manual trip planning',
    problems: [
      'Itineraries maintained in disconnected Word documents get out of sync with costing.',
      'Changes to travel dates or passenger counts require updating multiple separate files.',
      'Consultants rebuild similar destination schedules from scratch for repeat routes.',
    ],
    howItWorksTitle: 'How Trip Workspaces keep itineraries connected',
    howItWorksSteps: [
      {
        title: 'Start Directly or Convert from CRM',
        detail:
          'Create a new trip workspace or convert a qualified CRM enquiry while carrying over customer and travel date details.',
      },
      {
        title: 'Structure Destinations & Day-Wise Plans',
        detail:
          'Add destinations, reorder days or itinerary items, and attach day templates or package templates where configured.',
      },
      {
        title: 'Attach Hotels, Vehicles, Activities & Travelers',
        detail:
          'Link stays, transport, sightseeing activities, and trip travelers inside the same workspace used for quotations.',
      },
    ],
    capabilities: [
      {
        title: 'Day-by-Day Schedules',
        description: 'Organize multi-day itineraries clearly by day, destination, and activity order.',
      },
      {
        title: 'Day & Package Templates',
        description: 'Save and reuse structured day plans or package templates across future trips.',
      },
      {
        title: 'Traveler Rosters',
        description: 'Track adult, child, and infant traveler entries tied directly to each trip.',
      },
      {
        title: 'Trip Status Tracking',
        description: 'Monitor trips across Draft, Planning, Quoted, Confirmed, Travelling, Completed, and Cancelled.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'Next: Quotations & Proposals', href: '/features/quotations' },
      { label: 'Explore Suppliers & Rate Sheets', href: '/features/suppliers' },
    ],
    relatedSlugs: ['crm', 'quotations', 'suppliers'],
    faqs: [
      {
        question: 'Can I reuse itinerary days across trips?',
        answer:
          'Yes. You can save itinerary days as templates and apply day or package templates to new trips.',
      },
    ],
  },
  quotations: {
    slug: 'quotations',
    eyebrow: 'Quotations & Commercial Proposals',
    title: 'Prepare Clear Travel Quotations Directly From Trips.',
    subtitle:
      'Configure agency markups, discounts, and taxes from your trip costing, track quotation status, and share branded proposal links with clients.',
    screenshot: '/images/product/product-quotations-showcase.webp',
    screenshotAlt: 'Your Travel Desk Quotations and Proposals screen',
    problemTitle: 'Why spreadsheet quoting slows agencies down',
    problems: [
      'Recalculating hotel nights, transfer costs, markups, and taxes in spreadsheets invites errors.',
      'Agencies lose track of which quote version was sent or viewed by a client.',
      'Re-entering accepted quotation figures into booking records duplicates work.',
    ],
    howItWorksTitle: 'From trip workspace to client proposal',
    howItWorksSteps: [
      {
        title: 'Generate Quotation From Trip',
        detail:
          'Pull trip line items into a structured quotation snapshot with subtotal, markup, discount, and tax calculations.',
      },
      {
        title: 'Apply Your Agency Branding & Share',
        detail:
          'Share a read-only proposal link displaying your agency branding and trip breakdown.',
      },
      {
        title: 'Track Status & Convert to Booking',
        detail:
          'Monitor Draft, Sent, Viewed, Accepted, Rejected, and Expired statuses before creating a confirmed booking.',
      },
    ],
    capabilities: [
      {
        title: 'Markup, Discount & Tax Controls',
        description: 'Configure percentage or calculated markups, discounts, and applicable taxes per quotation.',
      },
      {
        title: 'Quotation Snapshots',
        description: 'Preserve line-item snapshots on sent proposals even if underlying master rates change later.',
      },
      {
        title: 'Shareable Client Links',
        description: 'Send secure quotation links to travelers so they can review structured itinerary pricing.',
      },
      {
        title: 'Agency Logo Branding',
        description: 'Present your agency name and logo on supported client-facing proposals and documents.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'Previous: Trip Workspaces', href: '/features/trips' },
      { label: 'Next: Bookings & Vouchers', href: '/features/bookings' },
    ],
    relatedSlugs: ['trips', 'bookings', 'finance'],
    faqs: [
      {
        question: 'Does sending a quotation confirm a booking?',
        answer:
          'No. A quotation stays in Draft, Sent, Viewed, or Accepted status until you explicitly create and confirm a booking.',
      },
    ],
  },
  bookings: {
    slug: 'bookings',
    eyebrow: 'Booking Operations & Travel Documents',
    title: 'Coordinate Confirmed Bookings, Dispatches, and Vouchers.',
    subtitle:
      'Convert accepted quotations into confirmed bookings, track hotel and vehicle confirmations, and generate structured travel documents.',
    screenshot: '/images/product/product-bookings-showcase.webp',
    screenshotAlt: 'Your Travel Desk Bookings and Operations screen',
    problemTitle: 'Operational bottlenecks after a client says yes',
    problems: [
      'Booking confirmations, hotel checks, and vehicle dispatches get tracked in separate notes.',
      'Teams struggle to see which confirmed trips have pending supplier confirmations.',
      'Generating consistent hotel, vehicle, and booking confirmation documents takes manual formatting.',
    ],
    howItWorksTitle: 'How booking operations stay organized',
    howItWorksSteps: [
      {
        title: 'Create Confirmed Booking',
        detail:
          'Convert an accepted quotation into a booking with a dedicated booking number and payment status.',
      },
      {
        title: 'Manage Confirmations & Dispatches',
        detail:
          'Track hotel confirmations, vehicle dispatches, and activity confirmations inside trip operations.',
      },
      {
        title: 'Generate Travel Documents',
        detail:
          'Issue hotel vouchers, vehicle vouchers, activity vouchers, booking confirmations, customer itineraries, and supplier vouchers.',
      },
    ],
    capabilities: [
      {
        title: 'Booking Status Views',
        description: 'Filter bookings across Confirmed, On Trip, Completed, and Cancelled statuses.',
      },
      {
        title: 'Operations Coordination',
        description: 'Track hotel confirmations, vehicle dispatches, activity confirmations, and operational issues.',
      },
      {
        title: 'Generated Travel Documents',
        description: 'Generate versioned hotel, vehicle, activity, supplier, and customer itinerary documents.',
      },
      {
        title: 'Shareable Booking & Trip Portals',
        description: 'Share secure booking and trip document links with travelers where enabled.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'Next: Invoices & Payments', href: '/features/finance' },
      { label: 'Explore Suppliers & Rate Sheets', href: '/features/suppliers' },
    ],
    relatedSlugs: ['quotations', 'finance', 'suppliers'],
    faqs: [
      {
        question: 'What types of travel documents are supported?',
        answer:
          'The platform supports hotel vouchers, vehicle vouchers, activity vouchers, supplier vouchers, customer itineraries, booking confirmations, payment receipts, and travel summaries.',
      },
    ],
  },
  suppliers: {
    slug: 'suppliers',
    eyebrow: 'Suppliers & Resource Master',
    title: 'Keep Destinations, Hotels, Vehicles, and Rate Sheets Organized.',
    subtitle:
      'Maintain a reusable agency database of suppliers, hotels, room categories, meal plans, vehicle tariffs, and activities.',
    screenshot: '/images/product/product-hotels-showcase.webp',
    screenshotAlt: 'Your Travel Desk Suppliers and Rate Sheets',
    problemTitle: 'Why scattered supplier rate files slow down quoting',
    problems: [
      'Contracted hotel tariffs and meal plans stay buried in old emails and PDF attachments.',
      'Vehicle capacities and supplier contacts have to be looked up manually for every trip.',
      'Rate updates across seasons are hard to keep consistent across team members.',
    ],
    howItWorksTitle: 'One centralized resource library for your team',
    howItWorksSteps: [
      {
        title: 'Build Your Resource Directory',
        detail:
          'Add destinations, supplier profiles, hotels, vehicles with capacity details, and sightseeing activities.',
      },
      {
        title: 'Maintain Structured Rate Sheets',
        detail:
          'Store hotel room types, meal plans, and inventory tariffs in Rate Sheets linked to suppliers.',
      },
      {
        title: 'Apply Rates During Trip Planning',
        detail:
          'Select stored hotels, vehicles, and activities when building trips and preparing quotations.',
      },
    ],
    capabilities: [
      {
        title: 'Supplier Directory',
        description: 'Keep supplier codes, contacts, cities, and linked payables organized.',
      },
      {
        title: 'Hotels & Room Categories',
        description: 'Store hotel properties by destination with room categories and meal plans.',
      },
      {
        title: 'Vehicles & Activities',
        description: 'Maintain transport types, seating capacities, and sightseeing options.',
      },
      {
        title: 'Rate Sheets',
        description: 'Centralize inventory tariffs ready to reference when costing itineraries.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'See how rates flow into Trips', href: '/features/trips' },
      { label: 'Explore Invoices & Supplier Payables', href: '/features/finance' },
    ],
    relatedSlugs: ['trips', 'quotations', 'finance'],
    faqs: [
      {
        question: 'Do suppliers connect via external live APIs?',
        answer:
          'Your Travel Desk manages your agency’s own entered supplier records, hotels, vehicles, activities, and rate sheets—it does not claim live third-party GDS/hotel API connectivity.',
      },
    ],
  },
  finance: {
    slug: 'finance',
    eyebrow: 'Invoicing, Payments & Supplier Payables',
    title: 'Track Customer Invoices, Partial Payments, and Supplier Payables.',
    subtitle:
      'Create booking invoices with tax/GST fields, record partial installments, monitor receivables, and track supplier payables in one ledger.',
    screenshot: '/images/product/product-finance-showcase.webp',
    screenshotAlt: 'Your Travel Desk Finance and Payment Tracking overview',
    problemTitle: 'Where manual travel accounting breaks down',
    problems: [
      'Advance deposits and balance installments recorded in notebooks lead to missed receivables.',
      'GST/tax breakdowns have to be retyped manually from booking sheets into invoices.',
      'Tracking how much is owed to hotels and transport suppliers is disconnected from client collections.',
    ],
    howItWorksTitle: 'Connected billing from confirmed booking to settlement',
    howItWorksSteps: [
      {
        title: 'Generate Booking Invoices',
        detail:
          'Create numbered invoices from confirmed bookings with subtotal, discount, taxable amount, and CGST/SGST/IGST fields.',
      },
      {
        title: 'Record Customer Payments',
        detail:
          'Log advance and balance installments along with payment method and reference details.',
      },
      {
        title: 'Track Receivables & Supplier Payables',
        detail:
          'Monitor paid vs. remaining customer balances alongside supplier payables and supplier payment records.',
      },
    ],
    capabilities: [
      {
        title: 'Tax & GST-Ready Invoices',
        description: 'Support intra-state and inter-state GST fields (CGST, SGST, IGST) and sequential invoice numbering.',
      },
      {
        title: 'Partial Payment Tracking',
        description: 'Record multiple customer installments against bookings and update balance due.',
      },
      {
        title: 'Receivables Visibility',
        description: 'See unpaid, partially paid, and paid booking statuses at a glance.',
      },
      {
        title: 'Supplier Payables & Payments',
        description: 'Log payables owed to suppliers and record outgoing supplier payments.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'Previous: Bookings & Vouchers', href: '/features/bookings' },
      { label: 'Next: Reports & Analytics', href: '/features/reports' },
    ],
    relatedSlugs: ['bookings', 'reports', 'suppliers'],
    faqs: [
      {
        question: 'Does Your Travel Desk process online credit card payments?',
        answer:
          'No. The platform records and tracks customer payments, installments, invoices, and supplier payables; it does not act as a payment gateway.',
      },
    ],
  },
  reports: {
    slug: 'reports',
    eyebrow: 'Executive Dashboard & Reports',
    title: 'Visibility Over Bookings, Margins, Receivables, and Conversions.',
    subtitle:
      'Monitor agency performance across sales, collections, gross profit, top destinations, and enquiry conversions—with CSV and PDF exports.',
    screenshot: '/images/product/product-reports-showcase.webp',
    screenshotAlt: 'Your Travel Desk Executive Dashboard and Reports',
    problemTitle: 'Running an agency without clear operational numbers',
    problems: [
      'Founders have to ask staff individually for total bookings, pending balances, or enquiry volume.',
      'Calculating trip-level margins manually across spreadsheets takes hours at month-end.',
      'Sharing clean operational summaries for accounting requires exporting data manually from multiple sheets.',
    ],
    howItWorksTitle: 'Live metrics built from your actual agency records',
    howItWorksSteps: [
      {
        title: 'Monitor Executive Dashboard',
        detail:
          'Review total bookings, collections, receivables, payables, gross profit, and upcoming trip counts across selectable date ranges.',
      },
      {
        title: 'Track Enquiry & Quotation Funnels',
        detail:
          'Follow enquiries and quotations from initial request through viewed, accepted, and confirmed bookings.',
      },
      {
        title: 'Export CSV or PDF Reports',
        detail:
          'Download sanitized CSV or PDF reports for accounting review and internal reporting.',
      },
    ],
    capabilities: [
      {
        title: 'Sales & Receivables Overview',
        description: 'Track total booking value, collected amounts, pending receivables, and supplier payables.',
      },
      {
        title: 'Gross Profit & Margin Visibility',
        description: 'Compare booking revenue against recorded supplier costs on the dashboard.',
      },
      {
        title: 'Destination & Customer Insights',
        description: 'View top destinations and customer booking summaries from live workspace data.',
      },
      {
        title: 'CSV & PDF Exports',
        description: 'Export structured reports directly from the reporting module with permission controls.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'See how CRM feeds the funnel', href: '/features/crm' },
      { label: 'Explore Invoices & Payments', href: '/features/finance' },
    ],
    relatedSlugs: ['crm', 'finance', 'bookings'],
    faqs: [
      {
        question: 'Can staff permissions restrict access to reports and exports?',
        answer:
          'Yes. Agency owners can configure role-based staff permissions, including report viewing and CSV export access.',
      },
    ],
  },
  portals: {
    slug: 'portals',
    eyebrow: 'Customer Quotation & Trip Portals',
    title: 'Give Every Traveler a Clean, Branded Digital Experience.',
    subtitle:
      'Share secure read-only links for client quotations and confirmed trip itineraries—reducing messy PDF attachments and back-and-forth threads.',
    screenshot: '/images/product/product-quotations-showcase.webp',
    screenshotAlt: 'Your Travel Desk Quotations and Share Links',
    problemTitle: 'Why attachment-heavy communication confuses travelers',
    problems: [
      'Clients open outdated PDF quote versions sent days earlier in chat threads.',
      'Booking confirmations, itineraries, and vouchers get scattered across multiple emails.',
      'Agencies lack a single clean place to present branded trip details to travelers.',
    ],
    howItWorksTitle: 'How shared portals work',
    howItWorksSteps: [
      {
        title: 'Generate a Secure Share Link',
        detail:
          'Create a tokenized read-only link for a quotation (/q/[shareToken]) or confirmed trip (/trip/[secureToken]).',
      },
      {
        title: 'Share With Your Traveler',
        detail:
          'Send the link directly via your preferred communication channel so the client views structured trip details on any device.',
      },
      {
        title: 'Keep Documents Accessible',
        detail:
          'Travelers can view supported trip itineraries, booking confirmation details, and issued travel documents from one portal link.',
      },
    ],
    capabilities: [
      {
        title: 'Quotation Share Portal',
        description: 'Present trip breakdowns, inclusions, quoted pricing snapshots, and agency branding via a secure link.',
      },
      {
        title: 'Traveler Trip Portal',
        description: 'Provide confirmed travelers with itinerary views, booking references, and supported documents.',
      },
      {
        title: 'Revocable Access Tokens',
        description: 'Share links are tokenized per quotation or trip and can be revoked when no longer needed.',
      },
    ],
    relatedWorkflowLinks: [
      { label: 'Explore Quotations & Proposals', href: '/features/quotations' },
      { label: 'Explore Bookings & Operations', href: '/features/bookings' },
    ],
    relatedSlugs: ['quotations', 'bookings', 'trips'],
    faqs: [
      {
        question: 'Do travelers need to install an app to view shared links?',
        answer:
          'No. Shared quotation and trip portals open directly in a web browser on desktop or mobile.',
      },
      {
        question: 'Are ads ever shown inside customer portals?',
        answer:
          'No. The SaaS application and all customer portals remain completely free of advertising.',
      },
    ],
  },
};

export const FEATURE_SLUGS = Object.keys(FEATURE_DETAILS);
