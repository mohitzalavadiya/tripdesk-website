# Your Travel Desk — Phase A Audit & Redesign Plan

**Date:** 2026-11-30  
**Marketing Repo:** `mohitzalavadiya/tripdesk-website.git`  
**SaaS Reference (Read-Only):** `c:\Users\hp\OneDrive\Desktop\Mohit\ssssyber`  

---

## 1. Route Inventory (Current Marketing Website)

| Route | Current Purpose | Current Quality / Accuracy Issues | Proposed Improvement | Keep / Merge / New |
|---|---|---|---|---|
| `/` | Main marketing homepage | Contains fabricated testimonial (`ROYAL WANDERLUST TOURS`, `45 Agents`, `14 hrs`, `3.5x`), unverified `+100 reviews`, `app.yourtraveldesk.com` typo, hardcoded `100% Win Rate`, broken `#itineraries`/`#hotels`/`#logistics` anchors, and generic indigo/beige palette instead of `#15283F`/`#147D78`/`#F4F7FA`. | Full 13-section product-led redesign using official brand palette, verified SaaS copy, real screenshots, prominent CRM section, audience/team/security-support sections, and free-access CTA. | Keep (Redesigned) |
| `/features` | Product modules catalogue | Mixes verified modules with unverified claims (`passport notes`, `rooming lists`, `driver duty slips`) and lacks links to module detail pages. | Redesign into a categorized visual product catalogue (CRM, Trip Planning, Quotations, Bookings, Suppliers, Finance, Reports, Branding) linking to `/features/[slug]`. | Keep (Redesigned) |
| `/features/[slug]` | *Does not exist* | Individual modules lack dedicated problem/workflow/capability pages. | Add clean, non-thin detail pages for core modules (`crm`, `trips`, `quotations`, `bookings`, `suppliers`, `finance`, `reports`) with breadcrumbs, workflow links, and verified capabilities. | New |
| `/how-it-works` | 6-step agency workflow | Contains unverified claims (`passport details`, `rooming lists`, `driver transfer sheets`) and doesn't clearly separate enquiry qualification, trip creation, quotation, and booking confirmation. | Redesign into a visual step-by-step lifecycle highlighting manual vs. system-assisted actions, genuine screenshots, input/output relationships, and next-step links. | Keep (Redesigned) |
| `/faq` | Knowledge base accordion | Only 2 categories effectively expanded; missing structured coverage across Trips, Quotations, Bookings, Suppliers, and Invoices/Payments. | Organize into clean categories (General, CRM & Enquiries, Trips & Itineraries, Quotations, Bookings, Suppliers, Invoices & Payments, Onboarding & Support) with verified answers only. | Keep (Improved) |
| `/about` | Mission & principles page | Good factual base, but uses old indigo palette and mentions "automated installment tracking". | Align with `#15283F`/`#147D78`/`#F4F7FA` palette, tighten copy around CRM + operations problem-solving, keep zero fabricated stats/founders/addresses. | Keep (Improved) |
| `/contact` | Support email & contact form | Uses old `slate-50`/`indigo` styling; metadata still says "plan inquiries". | Refresh visual card hierarchy while preserving `ContactForm`, `/api/contact`, Resend delivery, and `supportyourtraveldesk@gmail.com`; remove "plan inquiries" from metadata. | Keep (Improved) |
| `/request-demo` | Demo request form page | Uses old `indigo` styling; copy claims "automated markup calculation". | Improve visual hierarchy and mobile spacing; align copy with actual capabilities; preserve `DemoRequestForm`, `/api/demo`, Zod schema, and Resend delivery. | Keep (Improved) |
| `/privacy` | Privacy policy | Legal text must remain intact; minor styling alignment only. | Preserve legal text intact; align heading/container aesthetics if needed without altering legal guarantees. | Keep (Preserved) |
| `/terms` | Terms of Service | Updated in prior pricing-removal task; legal text must remain intact. | Preserve legal text intact. | Keep (Preserved) |
| `/pricing` | Removed pricing page | Intentionally removed (returns 404). | Keep removed (404 via `not-found.tsx`, excluded from `sitemap.xml`). | Removed (Keep 404) |
| `/api/contact`, `/api/demo` | Form submission endpoints | Working properly with honeypot, Zod, Resend, and webhook fallback. | Preserve untouched. | Keep (Untouched) |

---

## 2. Verified SaaS Feature-Claims Matrix (Read-Only Inspection of `ssssyber`)

| Marketing Claim (Current or Proposed) | Relevant SaaS Implementation Location | Verification Result | Approved Wording | Rejected / Unsupported Wording |
|---|---|---|---|---|
| `+100 reviews` / `G *****` badge | None in `ssssyber` | **Unsupported** (no verified public review count) | *Remove completely* | `+100 reviews`, Google star rating badge |
| `ROYAL WANDERLUST TOURS` / `45 Agents` / `14 hrs` / `3.5x` quote | None in `ssssyber` | **Fabricated** | *Remove completely; use product-focused trust section* | Fake agency names, agent counts, hours saved, speed multipliers |
| `app.yourtraveldesk.com` in mockup bar | `CANONICAL` app domain is `app.yourtraveldesk.in` | **Incorrect domain** | `app.yourtraveldesk.in` | `app.yourtraveldesk.com` |
| `100% Win Rate • ₹29,484` hardcoded badge | `dashboard.png` has sample test data (`100%` on 1 booking) | **Misleading** as marketing metric | Descriptive labels only (e.g., `Executive Dashboard Overview`) | Hardcoded `100% Win Rate`, `100% Margin Accuracy`, `Zero Uncollected Dues` |
| `1 Min Instant Onboarding` / `Zero Spreadsheets Needed` | `WhyTripDeskSection.tsx` | **Exaggerated absolute claim** | `Quick Workspace Setup`, `Replace Disconnected Spreadsheets` | `1 Min`, `Zero Spreadsheets`, `Zero operational drag` |
| `Passport notes/copies` & `dietary preferences` | `Customer` (`schema.prisma:613`), `TripTraveler` | **Unsupported** (no passport or dietary fields in schema) | `Customer contact details, address, nationality, source, and notes` | `Passport details`, `passport copies`, `dietary preferences` |
| `Drag-and-drop itinerary builders` | `trips/[id]/itinerary/reorder-day` & `reorder-item` | **Unsupported** (reordering API exists, no `dnd-kit`/`draggable`) | `Structured day-wise itinerary builder with day and item reordering` | `Drag-and-drop itinerary builders` |
| `Rooming lists` & `Driver duty slips` | `HotelConfirmation`, `VehicleDispatch`, `TravelDocument` | **Partially supported** (`HotelConfirmation`, `VehicleDispatch`, `TravelDocumentType` exist, not "rooming lists" or "duty slips") | `Hotel confirmations, vehicle dispatches, and hotel/vehicle/activity vouchers` | `Rooming lists`, `driver duty slips` |
| `Enquiry Management & CRM Pipeline` | `EnquiryStatus` (`schema.prisma:196`), `/enquiries` | **Verified** | `Stages: New, Contacted, Qualified, Follow-Up, Quotation Sent, Negotiation, Converted (upon booking confirmation), Lost, and Cancelled` | Implying every enquiry reaches `Converted` or auto-converts |
| `Follow-up Management` | `follow-up-schema.ts`, `/follow-ups` | **Verified** (manual scheduling, reschedule, complete, overdue/today/upcoming filters, outcomes) | `Schedule, reschedule, and track pending, today’s, and overdue follow-ups with structured outcomes` | `Automated reminders`, `automatic WhatsApp/SMS/email follow-ups` |
| `Interaction History` | `/api/enquiries/[id]/interactions`, `/timeline` | **Verified** | `Log customer conversations and follow-up activities in an enquiry timeline` | `Automatic WhatsApp sync`, `call recording` |
| `Enquiry-to-Trip Conversion` | `POST /api/enquiries/[id]/convert` | **Verified** (converts qualified enquiry to Trip; booking confirmation marks enquiry `CONVERTED`) | `Convert qualified enquiries into a Trip workspace, prepare quotations, and confirm bookings` | `Creating a trip or quotation automatically confirms a booking` |
| `Quotations & Markup` | `Quotation` (`schema.prisma:1038`), `QuotationStatus` | **Verified** (`markupPercentage`, `markupAmount`, `discount`, `tax`, statuses `DRAFT/SENT/VIEWED/ACCEPTED/REJECTED/EXPIRED/CANCELLED`, public share link `/q/[token]`) | `Create quotations from trips with configurable markup, discounts, taxes, shareable links, and status tracking` | `Quotations in 60 seconds / 3 minutes` |
| `Hotels, Vehicles, Activities & Rate Sheets` | `Hotel`, `Vehicle`, `Activity`, `Supplier`, `RateSheet` (`schema.prisma:1578`) | **Verified** | `Centralize destinations, hotels, room types, meal plans, vehicles, activities, suppliers, and rate sheets` | Unverified automated supplier API sync |
| `Invoices, Payments & Supplier Payables` | `Invoice`, `Payment`, `SupplierPayable`, `SupplierPayment` | **Verified** (GST `CGST/SGST/IGST`, partial payments, receivables, supplier payables & payments) | `Generate invoices with tax/GST support, record partial customer payments, and track receivables and supplier payables` | `Automatic payment gateway processing`, `Zero uncollected dues` |
| `Reports & CSV Exports` | `/api/reports`, `/api/reports/export`, `/api/reports/pdf` | **Verified** | `View booking, margin, receivable, and enquiry conversion summaries, with CSV and PDF report exports` | Fabricated performance benchmarks |
| `Agency Branding & Travel Documents` | `Agency.logo`, `TravelDocument` (`HOTEL_VOUCHER`, `VEHICLE_VOUCHER`, `ACTIVITY_VOUCHER`, `CUSTOMER_ITINERARY`, `BOOKING_CONFIRMATION`, `PAYMENT_RECEIPT`, `TRAVEL_SUMMARY`, `SUPPLIER_VOUCHER`) | **Verified** | `Display your agency logo on supported client-facing documents, quotations, and vouchers` | `Full white-label custom domains` |
| `Customer Portal & Share Links` | `/q/[shareToken]`, `/b/[secureToken]`, `/trip/[secureToken]`, `/customer/*` | **Verified** | `Share read-only quotation, booking, and trip document links with travelers` | Unverified self-service checkout |
| `Roles, Permissions & Audit Log` | `UserRole` (`AGENCY_OWNER`, `AGENCY_STAFF`), `StaffPermissionProfile`, `AgencyAuditLog` | **Verified** | `Role-based owner and staff permissions with activity audit logs` | Unverified SOC2/ISO certifications, 24/7 support, uptime SLAs |

---

## 3. Genuine Screenshots Inventory (`public/screenshots/`)

1. `/screenshots/dashboard.png` (1920×953) — Executive Dashboard (note: contains legacy trial top-bar from staging capture).
2. `/screenshots/trips.png` — Trip Workspaces table (note: contains legacy trial top-bar from staging capture).
3. `/screenshots/quotations.png` — Quotations & Proposals list.
4. `/screenshots/bookings.png` — Bookings & Operations table.

**Missing screenshots:** Dedicated CRM Enquiries/Pipeline, Follow-ups, Suppliers/Rate Sheets, Finance/Invoices, and Reports screens. Per Part 11, no fake HTML/CSS UI or stock screenshots will be fabricated for these; brand-consistent structured text/icon layouts will be used and missing screenshots will be reported.

---

## 4. Current-vs-Proposed Design Plan

- **Color Palette Transition:**
  - Replace generic Perk-clone `#4f46e5` (indigo) + `#F4F3EE` (beige) with official Your Travel Desk palette:
    - Deep Navy: `#15283F` (primary dark sections, headings, footer, contrast blocks)
    - Teal: `#147D78` (primary brand accent, primary CTAs, active tabs, highlights, badges)
    - Light Surface: `#F4F7FA` (soft editorial bands, card surfaces, subtle contrast panels)
    - White: `#FFFFFF` (primary canvas and elevated cards)
- **Navigation & Footer (`Navbar.tsx`, `MobileNav.tsx`, `Footer.tsx`):**
  - Top Nav: `Product` (dropdown: Overview, CRM & Enquiries, Trip Management, Quotations, Bookings, Suppliers, Finance, Reports), `Solutions` (dropdown / jump to audience & workflow), `Resources` (`How It Works`, `FAQ`), `About`, `Contact`.
  - Header CTAs: `Log In` (`APP_LOGIN_URL`), `Book a Demo` (`/request-demo`), `Get Started Free` (`APP_SIGNUP_URL`).
  - Footer: 4 clean link columns (Product, Resources, Company, Legal + Cookie Preferences) + Brand column.
- **Homepage (13-Section Product Story):**
  1. Sticky Navigation Header (`Navbar`)
  2. Hero with headline, free-access badge, dual CTAs (`Get Started Free`, `Book a Demo` / `Explore the Platform`), and genuine `dashboard.png` preview
  3. Interactive Product Proof Tabs (`CRM & Dashboard`, `Trip Workspaces`, `Quotations`, `Bookings`) using real screenshots
  4. CRM Introduction (`Every Travel Enquiry Deserves a Follow-Up`) with verified pipeline stages & explicit booking-confirmation rule
  5. Travel Agency Operations 8-module showcase linking to `/features/[slug]`
  6. Problem & Solution mapping (6 realistic agency struggles → verified capabilities)
  7. Complete 6-step Workflow timeline (Enquiry → Follow-ups → Trip → Quotation → Booking → Invoice & Payments)
  8. Who Uses Your Travel Desk (Travel Agencies, Holiday Planners, Tour Operators, DMCs)
  9. Owner & Team Benefits (`AGENCY_OWNER`, `AGENCY_STAFF`, granular `StaffPermissionProfile`)
  10. Security & Support (verified facts only: role-based access, audit logs, email support `supportyourtraveldesk@gmail.com`)
  11. Product-Focused Trust Section (replacing fabricated `ROYAL WANDERLUST TOURS` / `+100 reviews`)
  12. Free Access CTA (`Your Travel Desk is Currently Free to Use.`)
  13. FAQ Preview & Final CTA
