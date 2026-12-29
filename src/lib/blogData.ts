export interface BlogArticleTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface BlogArticleCallout {
  title: string;
  body: string;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogArticleTable;
  callout?: BlogArticleCallout;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  image: string | null;
  imageAlt: string;
  coverAccent?: string;
  sections: BlogArticleSection[];
  relatedSlugs: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'travel-enquiry-follow-up-workflow',
    title: 'How to Build a Reliable Travel Enquiry Follow-Up Workflow',
    excerpt:
      'A practical guide for travel agencies to capture customer requirements consistently, track follow-up queues, and move qualified enquiries into itineraries without losing context.',
    category: 'CRM & Sales',
    readTime: '4 min read',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-crm.jpg',
    imageAlt: 'Sunlit travel advisor desk with notebook and compass',
    sections: [
      {
        heading: 'Why travel enquiries slip through the cracks',
        paragraphs: [
          'Most independent travel agencies receive enquiries across phone calls, WhatsApp messages, email threads, Instagram DMs, and personal referrals. When a single consultant handles both active departures and new leads, details like preferred check-in dates, child ages, or meal-plan requests stay trapped inside separate chat histories.',
          'The loss rarely feels dramatic on any one afternoon. Instead, a handful of warm leads simply wait too long for a callback, book with another agency, or ask the same question twice because a teammate picking up the call cannot see what was already discussed.',
        ],
      },
      {
        heading: 'Standardize the first-contact intake brief',
        paragraphs: [
          'Before building an itinerary or checking hotel availability, capture the same minimum brief on every incoming request. Keeping this brief consistent shortens quoting cycles and makes handing an enquiry from sales to operations effortless.',
        ],
        bullets: [
          'Primary destination(s) and whether travel dates are fixed or flexible.',
          'Exact passenger breakdown: adults, children (with exact ages for extra-bed rules), and infants.',
          'Preferred hotel category, room count, meal plan (EP, CP, MAP, or AP), and transport type.',
          'Stated budget range (per person or total package) plus lead source.',
          'Next follow-up date, time, channel, and the consultant responsible.',
        ],
      },
      {
        heading: 'Use honest, evidence-based pipeline stages',
        paragraphs: [
          'A sales pipeline only helps an agency owner when every stage reflects reality. Separate early qualification from active proposal work, and avoid moving an enquiry to a won stage until a booking is genuinely confirmed.',
        ],
        table: {
          headers: ['Stage', 'Exit Criteria', 'Typical Next Action'],
          rows: [
            ['New', 'Enquiry logged with contact details and rough travel intent', 'First call or message to confirm dates, travelers, and budget'],
            ['Contacted', 'Initial outreach completed; awaiting full brief or confirmation', 'Follow up to clarify missing details before quoting'],
            ['Qualified', 'Destination, dates, pax count, and rough budget are confirmed', 'Convert enquiry into a Trip workspace and draft itinerary'],
            ['Follow-Up', 'Active conversation pending a client or supplier decision', 'Keep a dated next action in Today or Upcoming queue'],
            ['Quotation Sent', 'Proposal link or quote shared with the traveler', 'Schedule check-in to walk through inclusions and options'],
            ['Negotiation', 'Traveler requested adjustments to hotels, dates, or pricing', 'Update revision cleanly and confirm final approval terms'],
            ['Converted', 'Authorized booking is confirmed (not merely quoted)', 'Hand over to booking confirmation and payment schedule'],
            ['Lost / Cancelled', 'Traveler declined or postponed indefinitely', 'Record brief reason (price, dates, competitor, or dropped)'],
          ],
          caption: 'Review Lost reasons once a month to separate pricing mismatches from slow response times or unavailable inventory.',
        },
      },
      {
        heading: 'Run your morning from three focused queues',
        paragraphs: [
          'Scanning a long table of every enquiry every morning drains attention. Divide follow-up work into three queues: Overdue (handle first before starting new quotes), Today (scheduled callbacks and quote check-ins), and Upcoming (future touchpoints).',
          'Build one simple team habit: whenever a consultant marks a follow-up complete, they log a two-line outcome note and immediately decide whether to schedule the next follow-up or close the enquiry as Lost/Cancelled. Zero open enquiries should sit without a clear next step.',
        ],
        callout: {
          title: 'Practical outreach message examples',
          body: 'After sending a quotation (24–48 hours later):\n"Hi [Name], just checking in to see if you had a chance to review the [Destination] itinerary and hotel options. Happy to adjust the room category, pacing, or vehicle if anything should be tweaked."\n\nRe-engaging a quiet lead (5–7 days later):\n"Hi [Name], hotel availability for [Month] tends to tighten closer to travel dates. Should we keep your [Destination] trip active on our list, or would you prefer we check alternative dates?"',
        },
      },
    ],
    relatedSlugs: ['structuring-multi-day-travel-itineraries', 'preparing-accurate-travel-quotations'],
  },
  {
    slug: 'structuring-multi-day-travel-itineraries',
    title: 'Structuring Multi-Day Travel Itineraries Clients Actually Understand',
    excerpt:
      'Learn how to organize day-wise schedules, hotel stays, transport notes, and quotation assumptions so travelers approve proposals faster and operations run smoothly.',
    category: 'Itineraries & Operations',
    readTime: '3 min read',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-itinerary.jpg',
    imageAlt: 'Heritage Indian sandstone palace courtyard in morning light',
    sections: [
      {
        heading: 'Why clear rhythm beats dense copy-paste paragraphs',
        paragraphs: [
          'Travelers comparing two holiday proposals rarely read five paragraphs of copy-pasted sightseeing history per day. What actually helps a family or couple say yes is clarity about the rhythm of the trip: where they wake up, roughly how long the drive takes, what is included versus optional, and which hotel they check into that night.',
          'Well-structured itineraries also protect your operations team later. When pickup notes, meal plans, and room categories are explicit before confirmation, there are far fewer misunderstandings on Day 1 at the airport.',
        ],
      },
      {
        heading: 'A sample 5-day domestic route structure',
        paragraphs: [
          'Grouping each day under consistent headings makes proposals fast to scan on a phone while giving consultants a repeatable template for popular destinations.',
        ],
        table: {
          headers: ['Day', 'Route / Title', 'Transfer & Pacing', 'Stay & Meal Plan'],
          rows: [
            ['Day 1', 'Arrival in Kochi → Drive to Munnar', 'Private cab pickup; ~4–4.5 hrs scenic hill drive with en-route stops', 'Munnar — Deluxe Room (MAP: Dinner + Breakfast)'],
            ['Day 2', 'Munnar Local Sightseeing', 'Dedicated vehicle within city limits; relaxed morning start', 'Munnar — Deluxe Room (MAP)'],
            ['Day 3', 'Munnar → Thekkady', 'Private transfer; ~3–3.5 hrs; optional evening spice plantation visit', 'Thekkady — Cottage Room (MAP)'],
            ['Day 4', 'Thekkady → Alleppey Backwaters', 'Morning transfer; check-in by midday; quiet afternoon cruise/stay', 'Alleppey — Houseboat or Resort (AP/MAP as quoted)'],
            ['Day 5', 'Alleppey → Kochi Departure', 'Transfer to airport/station; allow buffer for traffic before flight', 'Check-out after breakfast (CP/Breakfast included)'],
          ],
          caption: 'Illustrative itinerary layout only. Always verify real transfer durations, entry timings, and property meal plans before issuing client proposals.',
        },
      },
      {
        heading: 'Reusable day and package templates save hours without sounding generic',
        paragraphs: [
          'Rather than rebuilding the same Goa, Kashmir, Himachal, or Kerala day schedules from scratch for every enquiry, maintain clean base templates by destination. When a new family asks for five nights instead of four, insert or duplicate a day block, swap the hotel category and vehicle capacity, and review the pacing.',
        ],
        bullets: [
          'Keep sightseeing descriptions concise: name the key stops and note whether entry tickets are included or payable directly.',
          'Flag heavy driving days honestly (for example, hill routes or peak-season traffic) so travelers arrive with realistic expectations.',
          'Separate optional add-ons (candlelight dinner, boat rides, adventure permits) from core package inclusions.',
          'Specify exact occupancy assumptions (adults, extra mattress, child without bed) right beside the stay summary.',
        ],
      },
      {
        heading: 'Separate proposal presentation from internal operations',
        paragraphs: [
          'Once a traveler approves the itinerary and confirms the booking, keep internal operational details—net supplier rates, driver contact coordination, confirmation numbers, and payables—inside the back office. Share a clean read-only itinerary and voucher view with the traveler so they never have to dig through older draft emails to find their final plan.',
        ],
      },
    ],
    relatedSlugs: ['travel-enquiry-follow-up-workflow', 'preparing-accurate-travel-quotations'],
  },
  {
    slug: 'tracking-partial-payments-and-supplier-payables',
    title: 'Tracking Partial Customer Payments & Supplier Payables Clearly',
    excerpt:
      'Practical principles for separating booking value, collected installments, pending receivables, and outgoing hotel or transport payables in a growing travel agency.',
    category: 'Finance & Cash Flow',
    readTime: '3 min read',
    publishedAt: '2026-12-15',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-finance.jpg',
    imageAlt: 'Tranquil sunlit alpine lake framed by pine forests and morning mist',
    sections: [
      {
        heading: 'Why booking value is not the same as available cash',
        paragraphs: [
          'In most travel agencies, customer payments arrive in stages: an initial booking advance to lock hotels and transport, a mid-term installment for peak-season cut-offs, and a final balance before departure. Treating total confirmed booking value as cash in hand creates liquidity surprises when hotel deposits fall due before the traveler finishes paying.',
          'Separating receivables (money owed to your agency by travelers) from payables (money owed by your agency to hotels, transporters, and local partners) keeps both cash flow and true trip margin clear.',
        ],
      },
      {
        heading: 'Four core figures to track on every confirmed booking',
        paragraphs: [
          'Even for a small agency team, maintaining four distinct numbers per booking removes almost all month-end guesswork.',
        ],
        bullets: [
          'Total agreed booking value (after discounts and including applicable tax/GST as billed).',
          'Total customer payments received to date, with date, method (bank transfer/UPI/cash), and reference number.',
          'Remaining customer balance (receivables) and payment status (Unpaid, Partial, or Paid).',
          'Recorded supplier costs, advances paid to vendors, and pending supplier payables.',
        ],
      },
      {
        heading: 'Worked reconciliation example for a single booking',
        paragraphs: [
          'Consider an illustrative confirmed family package valued at ₹1,00,000 total (inclusive of applicable tax as invoiced) with recorded supplier costs of ₹88,000. Tracking each inflow and outflow against the same booking reference prevents double payments and missed balances.',
        ],
        table: {
          headers: ['Entry', 'Type', 'Amount', 'Status / Running Effect'],
          rows: [
            ['Booking Confirmed', 'Total Value', '₹1,00,000', 'Receivable opened: ₹1,00,000'],
            ['Advance #1 (Bank Transfer)', 'Customer IN', '+ ₹40,000', 'Collected: ₹40,000 | Receivable due: ₹60,000'],
            ['Hotel Advance Paid', 'Supplier OUT', '- ₹50,000', 'Payable remaining: ₹38,000 | Net cash: -₹10,000'],
            ['Balance #2 (UPI)', 'Customer IN', '+ ₹60,000', 'Collected: ₹1,00,000 | Receivable due: ₹0 (Paid)'],
            ['Final Hotel & Cab Payout', 'Supplier OUT', '- ₹38,000', 'Payables due: ₹0 | Recorded margin: ₹12,000'],
          ],
          caption: 'Illustrative example only. Notice that midway through the booking, net cash is temporarily negative (-₹10,000) because the hotel advance exceeded the first customer installment.',
        },
      },
      {
        heading: 'Operational habits for cleaner monthly accounting',
        paragraphs: [
          'Tie every payment entry directly to a booking reference and record the exact transfer reference or UTR so bank reconciliation takes minutes rather than hours. Before each peak departure week, review a quick list of upcoming trips with unpaid customer balances or unconfirmed supplier advances.',
          'Review invoice numbering, applicable tax fields (such as CGST/SGST or IGST where relevant), and payment receipts carefully before sending them to travelers, and export regular CSV or PDF summaries for review with your accountant.',
        ],
      },
    ],
    relatedSlugs: ['preparing-accurate-travel-quotations', 'booking-confirmation-to-departure-checklist'],
  },
  {
    slug: 'preparing-accurate-travel-quotations',
    title: 'Preparing Clear, Margin-Safe Travel Quotations Without Spreadsheet Errors',
    excerpt:
      'A practical checklist for assembling hotel, vehicle, markup, discount, and tax components into client-ready travel proposals.',
    category: 'Quotations & Pricing',
    readTime: '3 min read',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-quotations.jpg',
    imageAlt: 'Sunlit travel consultant desk with linen-bound notebook, brass pen, and closed slate laptop',
    sections: [
      {
        heading: 'Why spreadsheet quotes erode agency margins',
        paragraphs: [
          'Most quoting errors are not caused by complex math—they happen when net supplier tariffs, extra-bed charges, agency markup, client discounts, and tax lines get blended inside a single edited Excel cell. Copying last week’s spreadsheet for a new family trip often leaves behind an old room rate, a forgotten night, or an outdated vehicle charge.',
          'Separating base supplier cost from markup, discount, and tax makes every revision transparent and prevents accidental under-quoting during busy holiday seasons.',
        ],
      },
      {
        heading: 'Worked quotation breakdown (illustrative calculation)',
        paragraphs: [
          'The table below demonstrates a clean separation between net cost, agency margin, client discount, and tax. The 5% tax line is strictly an illustrative arithmetic example—tax treatment and applicable GST/TCS rules depend on your agency’s registration, service structure, and prevailing law, so always confirm exact rates with your accountant.',
        ],
        table: {
          headers: ['Line Item', 'Basis', 'Amount'],
          rows: [
            ['Hotel Stays (4 nights, 2 rooms, MAP)', 'Net supplier cost', '₹48,000'],
            ['Private SUV & Transfers (5 days)', 'Net supplier cost', '₹18,000'],
            ['Guided Sightseeing & Permits', 'Net supplier cost', '₹4,000'],
            ['Subtotal (Total Net Cost)', 'Sum of supplier items', '₹70,000'],
            ['Agency Markup (15%)', 'Applied on net cost', '+ ₹10,500'],
            ['Pre-Tax Selling Price', 'Net + Markup', '₹80,500'],
            ['Goodwill Discount', 'Explicit adjustment', '- ₹500'],
            ['Taxable Value', 'Pre-tax adjusted', '₹80,000'],
            ['Illustrative Tax (5% example only)', 'Verify with accountant', '+ ₹4,000'],
            ['Quoted Package Total', 'Client-facing proposal', '₹84,000'],
          ],
          caption: 'Illustrative calculation only. Always verify applicable GST, SAC codes, or TCS requirements for domestic and outbound packages with a qualified tax advisor.',
        },
      },
      {
        heading: 'Write assumptions directly inside the proposal',
        paragraphs: [
          'Even an arithmetically spotless quotation can lead to disputes if travelers assume something is included when it is not. State every material assumption alongside the quoted price.',
        ],
        bullets: [
          'Hotel names (or "similar category" wording if awaiting confirmation), room type, occupancy, and meal plan.',
          'Vehicle class, seating capacity, AC/non-AC policy on hill routes, and approximate driving limits.',
          'Quote validity date—hotel and seasonal peak tariffs can change without notice until booked.',
          'Clear bulleted inclusions, exclusions (flights, personal expenses, camera fees, tips), and payment/cancellation terms.',
        ],
      },
      {
        heading: 'Preserve snapshots of every sent revision',
        paragraphs: [
          'When a client asks for Option A (3-star stay) and Option B (4-star upgrade), avoid overwriting the earlier quote. Keeping a snapshot of each sent quotation preserves exact line items, markup, and quoted price even if master hotel rates change before the traveler decides.',
          'Before clicking Send, run a quick 60-second sanity check: match check-in/check-out nights against the itinerary days, confirm passenger count matches room occupancy, and verify whether taxes are stated as included or extra.',
        ],
      },
    ],
    relatedSlugs: ['structuring-multi-day-travel-itineraries', 'organizing-hotel-vehicle-rate-sheets'],
  },
  {
    slug: 'booking-confirmation-to-departure-checklist',
    title: 'From Accepted Quotation to Departure: A Travel Operations Checklist',
    excerpt:
      'How small travel agencies coordinate hotel confirmations, vehicle dispatches, vouchers, and traveler documents after a client approves a trip.',
    category: 'Booking Operations',
    readTime: '3 min read',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-operations.jpg',
    imageAlt: 'Architectural airport departure lounge at golden sunrise with navy carry-on suitcase',
    sections: [
      {
        heading: 'Keep approval and booking confirmation distinct',
        paragraphs: [
          'Drafting a trip workspace or emailing a quotation is sales preparation—not a confirmed sale. A reliable operations workflow only starts when the traveler explicitly accepts the proposal, agrees to the payment terms, and your team creates and confirms the booking record.',
          'Keeping that boundary strict prevents premature hotel reservations, inaccurate revenue counts, and confused handoffs between sales consultants and operations staff.',
        ],
      },
      {
        heading: 'Staged booking-to-departure checklist',
        paragraphs: [
          'Instead of scrambling the night before departure, break post-booking fulfillment into three predictable checkpoints.',
        ],
        table: {
          headers: ['Window', 'Verification Task', 'Owner / Output'],
          rows: [
            ['Day 0 (Confirmation)', 'Create confirmed booking reference from accepted quotation; log advance payment', 'Sales → Ops handover complete'],
            ['Day 0–2', 'Send reservation requests to hotels & transport vendor; record confirmation numbers', 'Written supplier confirmations logged'],
            ['7–10 Days Pre-Travel', 'Verify remaining customer balance, room categories, child beds, and meal plans', 'Customer reminder sent if balance due'],
            ['2–3 Days Pre-Travel', 'Reconfirm arrival flight/train timing, pickup point, and vehicle capacity', 'Vehicle dispatch notes updated'],
            ['24–48 Hours Pre-Travel', 'Generate & review final itinerary, hotel vouchers, and booking confirmation', 'Clean client portal link shared'],
            ['Day 1 / Arrival', 'Confirm smooth check-in and vehicle pickup; log any operational issue promptly', 'Booking moved to On Trip status'],
          ],
          caption: 'Adapt checkpoint windows for last-minute bookings (for example, completing confirmation and balance checks on the same day).',
        },
      },
      {
        heading: 'Double-check these voucher details before sending',
        paragraphs: [
          'Small typos on travel vouchers cause unnecessary stress at hotel desks and pickup gates. Review these items carefully on every issued document:',
        ],
        bullets: [
          'Exact traveler names, adult/child count, and room count matching the reservation.',
          'Check-in and check-out dates, meal plan abbreviations (EP/CP/MAP/AP), and special bedding requests.',
          'Arrival/departure timings, terminal or station details, and local transfer scope.',
          'Agency contact information and emergency coordination instructions.',
        ],
      },
      {
        heading: 'Replace scattered attachments with one calm traveler link',
        paragraphs: [
          'Travelers frequently end up scrolling through dozens of chat messages to locate the newest voucher PDF while standing at the airport. Sharing one clean read-only trip portal link containing their finalized itinerary, booking reference, and issued documents keeps the departure experience calm and organized.',
        ],
      },
    ],
    relatedSlugs: ['tracking-partial-payments-and-supplier-payables', 'organizing-hotel-vehicle-rate-sheets'],
  },
  {
    slug: 'organizing-hotel-vehicle-rate-sheets',
    title: 'How to Organize Hotel & Vehicle Rate Sheets for Faster Agency Quoting',
    excerpt:
      'Simple naming conventions, seasonal tagging, and room/vehicle structure tips so your team stops digging through old email attachments.',
    category: 'Resource Library',
    readTime: '3 min read',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-29',
    author: 'Your Travel Desk Editorial',
    image: '/images/blog-ratesheets.jpg',
    imageAlt: 'Indian heritage hotel stone arrival courtyard with luxury touring SUV in morning light',
    sections: [
      {
        heading: 'Why messy rate files slow down every quote',
        paragraphs: [
          'When hotel contract PDFs arrive as "Final_Rates_Updated_v2.pdf" or sit inside one consultant’s email inbox, the whole agency slows down. Every time a client requests a quote, staff waste minutes guessing which seasonal tariff is still valid, whether taxes are included, or what the extra-bed charge is for a child.',
          'A clean, standardized resource library turns quoting from an archaeological dig through old attachments into a quick, reliable selection step.',
        ],
      },
      {
        heading: 'Adopt one predictable naming convention',
        paragraphs: [
          'Consistent naming lets anyone on your team locate the right property or fleet tariff in seconds—even if they did not negotiate the contract themselves.',
        ],
        callout: {
          title: 'Recommended naming pattern',
          body: 'Hotels: [Destination]_[Property]_[Category]_[Season]_[MealPlan]_[Validity]\nExample: Munnar_ValleyView_4Star_Peak_MAP_Oct2026-Jan2027\n\nVehicles: [Region]_[VehicleType]_[Capacity]_[Basis]_[Validity]\nExample: Himachal_InnovaCrysta_6Pax_PerDay_2026-27',
        },
      },
      {
        heading: 'Sample hotel & vehicle rate-sheet matrix',
        paragraphs: [
          'Whether you maintain a structured spreadsheet or a dedicated agency rate-sheet library, capture the same core columns so quotes stay consistent across every consultant.',
        ],
        table: {
          headers: ['Resource Type', 'Core Identifier', 'Pricing Basis', 'Key Notes to Store'],
          rows: [
            ['Hotel / Resort', 'Property, Room Category & Meal Plan', 'Per room / night (single/double)', 'Extra adult, CWB/CNB child charges, blackout dates, tax status'],
            ['Sedan / Hatchback', 'Vehicle Class & Seating (e.g., 4 pax)', 'Per day or fixed route transfer', 'Toll, parking, driver allowance, AC hill-route policy'],
            ['SUV / Tempo Traveller', 'Vehicle Class & Seating (6–12+ pax)', 'Per day or circuit slab', 'Luggage limits, night halt charges, state permit exclusions'],
            ['Activity / Sightseeing', 'Activity Name & Destination', 'Per person or per group/boat', 'Operating days, ticket inclusions, minimum pax requirement'],
          ],
          caption: 'Always flag whether stored rates are net supplier cost (before agency markup) and whether applicable taxes are inclusive or exclusive.',
        },
      },
      {
        heading: 'Seasonal review cycle to prevent expired-rate mistakes',
        paragraphs: [
          'Rate sheets go stale fastest right before peak travel windows—summer school holidays, festive long weekends, and winter peak. Put a recurring 30-minute audit on your calendar ahead of each major season.',
        ],
        bullets: [
          'Archive expired seasonal PDFs so consultants cannot accidentally pull last year’s tariffs.',
          'Mark peak/blackout supplements separately (such as gala dinner or festive surcharges) so they are visible during quoting.',
          'Verify supplier contact details, cancellation cut-offs, and advance-deposit rules on high-volume properties.',
          'Preserve snapshots on already-sent client quotations so updating a master rate sheet never alters historical proposals.',
        ],
      },
    ],
    relatedSlugs: ['preparing-accurate-travel-quotations', 'booking-confirmation-to-departure-checklist'],
  },
];

export const BLOG_SLUGS = BLOG_ARTICLES.map((a) => a.slug);
