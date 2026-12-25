export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: string | null;
  imageAlt: string;
  coverAccent?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedSlugs: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'travel-enquiry-follow-up-workflow',
    title: 'How to Build a Reliable Travel Enquiry Follow-Up Workflow',
    excerpt:
      'A practical guide for travel agencies to capture customer requirements consistently, track follow-up queues, and move qualified enquiries into itineraries without losing context.',
    category: 'CRM & Sales',
    readTime: '6 min read',
    publishedAt: '2026-12-20',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-crm.jpg',
    imageAlt: 'Sunlit travel advisor desk with notebook and compass',
    sections: [
      {
        heading: 'Why travel enquiries slip through the cracks',
        paragraphs: [
          'Most independent travel agencies receive enquiries from multiple sources—phone calls, messaging apps, emails, referrals, and walk-ins. When those requests stay scattered across personal chat histories, important details such as travel dates, room preferences, or budget ceilings are easily missed.',
          'The cost is rarely dramatic in a single day, yet over a busy holiday season forgotten follow-ups quietly reduce repeat business and force consultants to ask travelers the same questions twice.',
        ],
      },
      {
        heading: 'Capture the same core details on every enquiry',
        paragraphs: [
          'Before sending a quote, standardize the minimum brief your team records for every new travel request. A structured brief saves back-and-forth during itinerary planning and makes handoffs between staff effortless.',
        ],
        bullets: [
          'Primary destination(s) and flexible or fixed travel dates.',
          'Exact passenger breakdown: adults, children (with ages), and infants.',
          'Hotel category preference, meal plan expectations, and transport needs.',
          'Stated budget range (per person or total) and enquiry source.',
          'Next scheduled follow-up date and the person responsible.',
        ],
      },
      {
        heading: 'Use clear, honest pipeline stages',
        paragraphs: [
          'A useful CRM pipeline reflects the real status of a conversation rather than wishful thinking. Separate early discovery (New, Contacted, Qualified) from active proposal work (Follow-Up, Quotation Sent, Negotiation).',
          'Keep the final outcome strict: treat an enquiry as Converted only after the booking is genuinely confirmed, and record Lost (with a clear reason such as price or changed dates) or Cancelled when a traveler steps away. Reviewing lost reasons monthly reveals where pricing, response time, or destination fit can improve.',
        ],
      },
      {
        heading: 'Separate daily follow-up queues from long-term planning',
        paragraphs: [
          'Rather than scanning a full list of dozens of enquiries every morning, divide follow-ups into three focused queues: Overdue, Today, and Upcoming. Completing a follow-up with a brief outcome note—and immediately setting the next action date if the enquiry is still open—keeps the pipeline healthy without relying on memory.',
        ],
      },
    ],
    relatedSlugs: ['structuring-multi-day-travel-itineraries', 'tracking-partial-payments-and-supplier-payables'],
  },
  {
    slug: 'structuring-multi-day-travel-itineraries',
    title: 'Structuring Multi-Day Travel Itineraries Clients Actually Understand',
    excerpt:
      'Learn how to organize day-wise schedules, hotel stays, transport notes, and quotation assumptions so travelers approve proposals faster and operations run smoothly.',
    category: 'Itineraries & Operations',
    readTime: '7 min read',
    publishedAt: '2026-12-18',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-itinerary.jpg',
    imageAlt: 'Heritage Indian sandstone palace courtyard in morning light',
    sections: [
      {
        heading: 'Clarity beats dense paragraphs',
        paragraphs: [
          'Travelers rarely read wall-of-text itineraries copied from older emails. What helps them feel confident about booking is knowing the rhythm of each day: where they wake up, how they travel, what is included, and where they stay that night.',
        ],
      },
      {
        heading: 'A clean day-by-day template',
        paragraphs: [
          'Consistent formatting allows your consultants to reuse proven destination structures while customizing pacing, hotels, and vehicle categories for each family or group.',
        ],
        bullets: [
          'Day number, date, and concise route title (e.g., Kochi to Munnar).',
          'Transfer type and approximate travel pacing notes.',
          'Confirmed or proposed property name, room category, and meal plan.',
          'Clear distinction between included sightseeing and optional activities.',
        ],
      },
      {
        heading: 'Keep costing snapshots tied to the proposal',
        paragraphs: [
          'One common operational headache happens when a supplier updates a seasonal tariff while older client quotes are still open. Keeping a snapshot of the line items, markup, discount, and tax on each sent quotation ensures both your agency and your traveler always refer to the exact terms that were proposed.',
        ],
      },
      {
        heading: 'Hand off seamlessly after confirmation',
        paragraphs: [
          'Once a traveler accepts a proposal and a booking is confirmed, separate internal operational details (supplier confirmations, vehicle dispatches, and payables) from the clean traveler-facing summary and vouchers. Shared digital trip and quotation links make it easy for travelers to review documents without hunting through email attachments.',
        ],
      },
    ],
    relatedSlugs: ['travel-enquiry-follow-up-workflow', 'tracking-partial-payments-and-supplier-payables'],
  },
  {
    slug: 'tracking-partial-payments-and-supplier-payables',
    title: 'Tracking Partial Customer Payments & Supplier Payables Clearly',
    excerpt:
      'Practical principles for separating booking value, collected installments, pending receivables, and outgoing hotel or transport payables in a growing travel agency.',
    category: 'Finance & Cash Flow',
    readTime: '6 min read',
    publishedAt: '2026-12-15',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-finance.jpg',
    imageAlt: 'Tranquil sunlit alpine lake framed by pine forests and morning mist',
    sections: [
      {
        heading: 'Why booking value is not the same as cash in hand',
        paragraphs: [
          'Travel packages are typically paid in stages—an advance deposit at booking confirmation, followed by one or more balance installments before departure. Treating the full booking total as available revenue creates cash-flow surprises when hotel deposits fall due before the traveler pays the final balance.',
        ],
      },
      {
        heading: 'Track four numbers per confirmed booking',
        paragraphs: [
          'Even for a small team, maintaining visibility on four distinct figures per booking removes almost all end-of-month guesswork.',
        ],
        bullets: [
          'Total agreed package value (including discounts and applicable tax/GST).',
          'Total customer payments received to date, with method and reference.',
          'Remaining customer balance (receivables) and due status.',
          'Recorded supplier costs, payables owed, and outgoing supplier payments.',
        ],
      },
      {
        heading: 'Reconcile supplier payables alongside departures',
        paragraphs: [
          'Keeping hotel and transport payables tied directly to the booking makes gross margin transparent before the trip even departs. When operational staff and owners look at the same ledger, missed hotel advances and double-paid vendor bills become far easier to prevent.',
        ],
      },
      {
        heading: 'Document tax and payment snapshots carefully',
        paragraphs: [
          'Always review invoice numbers, applicable intra-state (CGST/SGST) or inter-state (IGST) fields, and payment receipts before issuing them to travelers, and export regular CSV or PDF summaries for your accountant or internal review.',
        ],
      },
    ],
    relatedSlugs: ['travel-enquiry-follow-up-workflow', 'structuring-multi-day-travel-itineraries'],
  },
  {
    slug: 'preparing-accurate-travel-quotations',
    title: 'Preparing Clear, Margin-Safe Travel Quotations Without Spreadsheet Errors',
    excerpt:
      'A practical checklist for assembling hotel, vehicle, markup, discount, and tax components into client-ready travel proposals.',
    category: 'Quotations & Pricing',
    readTime: '6 min read',
    publishedAt: '2026-12-12',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-quotations.jpg',
    imageAlt: 'Sunlit travel consultant desk with linen-bound notebook, brass pen, and closed slate laptop',
    coverAccent: 'Quotations & Pricing',
    sections: [
      {
        heading: 'Separate net cost from client-facing price',
        paragraphs: [
          'Spreadsheet mistakes happen most often when net hotel tariffs, vehicle charges, agency markup, and client discounts are mixed inside one formula. Keeping base supplier cost separate from markup percentage and applicable taxes makes every revision predictable.',
        ],
      },
      {
        heading: 'Include assumptions directly on the proposal',
        paragraphs: [
          'Even an accurate total can cause friction later if travelers misunderstand what is covered. Always list key assumptions alongside the price.',
        ],
        bullets: [
          'Room category, occupancy count, and meal plan (EP, CP, MAP, or AP).',
          'Vehicle type, seating capacity, and transfer scope.',
          'Validity date of the quoted tariff and tax/GST treatment.',
          'Clear inclusions, exclusions, and cancellation expectations.',
        ],
      },
      {
        heading: 'Preserve snapshots of sent quotations',
        paragraphs: [
          'When seasonal tariffs change mid-month, older open quotes must still show the exact numbers the traveler received. Working from a quotation snapshot prevents awkward recalculations when a client decides to confirm a trip days later.',
        ],
      },
    ],
    relatedSlugs: ['structuring-multi-day-travel-itineraries', 'booking-confirmation-to-departure-checklist'],
  },
  {
    slug: 'booking-confirmation-to-departure-checklist',
    title: 'From Accepted Quotation to Departure: A Travel Operations Checklist',
    excerpt:
      'How small travel agencies coordinate hotel confirmations, vehicle dispatches, vouchers, and traveler documents after a client approves a trip.',
    category: 'Booking Operations',
    readTime: '5 min read',
    publishedAt: '2026-12-10',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-operations.jpg',
    imageAlt: 'Architectural airport departure lounge at golden sunrise with navy carry-on suitcase',
    coverAccent: 'Booking Operations',
    sections: [
      {
        heading: 'Confirm explicitly before marking a lead Converted',
        paragraphs: [
          'Sending a quotation or drafting a trip workspace is part of sales planning—not a guaranteed sale. Keep operational handoffs clean by confirming a booking only after traveler approval and required deposit terms are met.',
        ],
      },
      {
        heading: 'Verify every ground component before travel',
        paragraphs: [
          'A structured pre-departure checklist prevents last-minute airport pickup confusion and room-type mismatches.',
        ],
        bullets: [
          'Hotel confirmation reference, check-in/out dates, and meal plan verified.',
          'Vehicle dispatch details, pickup time, and route notes assigned.',
          'Customer itinerary and issued vouchers reviewed for accurate dates and names.',
          'Pending customer balance and supplier advance schedules checked.',
        ],
      },
      {
        heading: 'Share one clean link instead of scattered attachments',
        paragraphs: [
          'Providing travelers with a single read-only trip portal link containing their itinerary, booking confirmation, and issued vouchers cuts down on repeated calls asking for older PDFs right before departure.',
        ],
      },
    ],
    relatedSlugs: ['preparing-accurate-travel-quotations', 'organizing-hotel-vehicle-rate-sheets'],
  },
  {
    slug: 'organizing-hotel-vehicle-rate-sheets',
    title: 'How to Organize Hotel & Vehicle Rate Sheets for Faster Agency Quoting',
    excerpt:
      'Simple naming conventions, seasonal tagging, and room/vehicle structure tips so your team stops digging through old email attachments.',
    category: 'Resource Library',
    readTime: '5 min read',
    publishedAt: '2026-12-08',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-ratesheets.jpg',
    imageAlt: 'Indian heritage hotel stone arrival courtyard with luxury touring SUV in morning light',
    coverAccent: 'Resource Library',
    sections: [
      {
        heading: 'Standardize naming across destinations',
        paragraphs: [
          'When different consultants save hotel PDFs with inconsistent filenames, nobody knows which tariff is current. Adopt a predictable structure covering destination, property, room category, meal plan, and validity window.',
        ],
      },
      {
        heading: 'What to store in every reusable rate record',
        paragraphs: [
          'Clean master data turns every new quotation into a quick selection exercise instead of a search through archived emails.',
        ],
        bullets: [
          'Destination, hotel name, category, and linked supplier contact.',
          'Room type, meal plan, and base occupancy tariff.',
          'Vehicle type, seating capacity, and applicable route/day notes.',
          'Effective season dates and tax inclusion/exclusion notes.',
        ],
      },
      {
        heading: 'Audit tariffs ahead of peak travel seasons',
        paragraphs: [
          'Schedule a short review before major holiday windows (summer, Diwali, winter peak) to archive expired rates and flag properties requiring updated contracts.',
        ],
      },
    ],
    relatedSlugs: ['preparing-accurate-travel-quotations', 'booking-confirmation-to-departure-checklist'],
  },
];

export const BLOG_SLUGS = BLOG_ARTICLES.map((a) => a.slug);
