import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CookiePreferencesButton } from '@/components/analytics/CookiePreferencesButton';
import { BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Your Travel Desk marketing website and SaaS platform. Explains data categories, Facebook and Instagram Lead Ads integration, providers, GA4 consent, user rights, and future advertising disclosures.',
  path: '/privacy',
});

const TOC = [
  { id: 'overview', label: '1. Scope & Overview' },
  { id: 'marketing-site', label: '2. Marketing Website Data' },
  { id: 'saas-app', label: '3. Your Travel Desk SaaS Application Data' },
  { id: 'meta-lead-ads', label: '4. Facebook & Instagram Lead Ads Integration' },
  { id: 'providers', label: '5. Infrastructure & Third-Party Platforms' },
  { id: 'analytics', label: '6. Cookies & Google Analytics 4' },
  { id: 'future-ads', label: '7. Advertising & Future Google AdSense' },
  { id: 'retention', label: '8. Security, Retention & Transfers' },
  { id: 'rights', label: '9. Privacy Rights & India DPDP Context' },
  { id: 'changes', label: '10. Changes & Contact' },
];

export default function PrivacyPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Privacy & Data Protection"
          title="Privacy Policy"
          description={`How ${BRAND.name} handles information across our public marketing website (${CANONICAL_SITE_URL.replace('https://', '')}) and our travel agency software platform (app.yourtraveldesk.in).`}
          titleAs="h1"
        />

        <div className="mb-8 pb-4 border-b border-[#E6E1D6] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
          <span>Last updated: 30 December 2026</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/data-deletion" className="text-[#4F46E5] font-semibold hover:underline">
              Data Deletion Instructions
            </Link>
            <Link href="/cookies" className="text-[#4F46E5] font-semibold hover:underline">
              View Cookie Policy →
            </Link>
          </div>
        </div>

        {/* Table of Contents */}
        <nav
          aria-label="Privacy policy sections"
          className="mb-10 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
            Contents
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {TOC.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-[#15283F] hover:text-[#4F46E5] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section id="overview" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              1. Scope &amp; Overview
            </h2>
            <p>
              This Privacy Policy describes how <strong>{BRAND.name}</strong>, operated by <strong>Mohit Zalavadiya</strong> (based in Surat, Gujarat, India), handles personal information across two distinct surfaces: (A) our public marketing website at{' '}
              <span className="font-medium text-[#15283F]">yourtraveldesk.in</span>, and (B) our cloud travel agency management software at{' '}
              <span className="font-medium text-[#15283F]">app.yourtraveldesk.in</span>.
            </p>
            <p className="mt-3">
              {BRAND.name} provides software tools for travel agencies to manage enquiries, customers, trips, itineraries, quotations, bookings, suppliers, invoices, and payments. We do not sell personal information.
            </p>
          </section>

          <section id="marketing-site" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              2. Public Marketing Website Data
            </h2>
            <p>When you visit or interact with our public marketing website, the following information may be processed:</p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>Contact &amp; demo submissions:</strong> Name, email address, agency name, optional phone number, inquiry text, business needs, and optional product-update preferences submitted via our contact or demo forms. Please do not submit passwords, payment card details, passport numbers, or sensitive personal data through marketing forms.
              </li>
              <li>
                <strong>Email delivery &amp; correspondence:</strong> Form submissions are transmitted via our email delivery provider (Resend) to our support inbox (<code>supportyourtraveldesk@gmail.com</code>). The marketing website itself does not maintain a separate database of form submissions, though email correspondence remains in our support inbox and provider logs under applicable retention practices.
              </li>
              <li>
                <strong>Technical &amp; hosting logs:</strong> Standard server and hosting request logs (such as IP address, browser user agent, requested URL, timestamp, and HTTP status) generated automatically by hosting infrastructure to serve pages, maintain security, and mitigate abuse.
              </li>
              <li>
                <strong>Consent preference storage:</strong> Your optional analytics preference is saved locally in your browser (<code>localStorage</code> key <code>ytd_analytics_consent_v1</code>) so the site remembers whether you accepted or rejected optional analytics.
              </li>
            </ul>
            <p className="mt-3">
              We use marketing website data to respond to inquiries, schedule product demonstrations, send optional updates where you have opted in, defend forms against spam (including honeypot checks), and improve site content.
            </p>
          </section>

          <section id="saas-app" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              3. Your Travel Desk SaaS Application Data
            </h2>
            <p>
              Within the authenticated travel agency application (<code>app.yourtraveldesk.in</code>), agencies and their authorized staff may enter, store, and manage operational business data, including:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li><strong>Agency &amp; staff accounts:</strong> Agency profile information, staff names, email addresses, role assignments, permissions, and authentication credentials managed via our authentication provider.</li>
              <li><strong>Customer &amp; traveler information:</strong> Contact details, passenger lists, travel preferences, and enquiry histories entered by the agency.</li>
              <li><strong>Enquiries, follow-ups &amp; communications:</strong> Lead requirements, scheduled follow-ups, call/outreach outcomes, and interaction timeline notes.</li>
              <li><strong>Trips, itineraries &amp; resources:</strong> Destinations, day-wise itinerary plans, hotels, room categories, vehicles, sightseeing activities, supplier records, and rate sheets.</li>
              <li><strong>Quotations, bookings &amp; travel documents:</strong> Proposal snapshots, markups, taxes, confirmed booking references, vouchers, confirmations, and generated PDF documents.</li>
              <li><strong>Payments &amp; financial records:</strong> Invoice numbers, GST/tax fields, recorded customer installments, payment methods/references, receivables, and supplier payables. (The application records payment entries; it does not act as a payment gateway.)</li>
              <li><strong>Uploaded files &amp; agency branding:</strong> Agency logos or documents uploaded by authorized users.</li>
              <li><strong>Security &amp; audit logs:</strong> Authentication events, session metadata, and agency activity audit logs used for operational accountability and security.</li>
              <li><strong>Shared client &amp; traveler portals:</strong> Read-only quotation links and trip document portals accessed via tokenized URLs shared directly by the agency with its customers.</li>
            </ul>
            <p className="mt-3">
              <strong>Division of responsibility:</strong> Each travel agency determines what customer, traveler, and supplier data it enters into its workspace, ensures it has the necessary permissions and notices to share that data with us, and verifies the accuracy of quotations, invoices, and travel documents before issuing them. {BRAND.name} processes that information to operate, maintain, and secure the software service on the agency&apos;s behalf.
            </p>
          </section>

          <section id="meta-lead-ads" className="scroll-mt-24 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              4. Facebook and Instagram Lead Ads Integration
            </h2>
            <p>
              Travel agencies using {BRAND.name} can independently connect their own Facebook accounts and select the Facebook Pages and Instant Forms they are authorised to manage. This integration is designed strictly for <strong>Facebook and Instagram Instant Form</strong> submissions (it does not support WhatsApp messages, Messenger conversations, or website conversion leads).
            </p>
            <p className="mt-3">
              Through authorised Meta APIs, the integration retrieves submitted lead details depending on the fields configured on the agency&apos;s form and made available by Meta. Retrieved information may include:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>Meta account identifiers and basic profile information used for connection (such as Meta user ID and name).</li>
              <li>Facebook Page and Instant Form identifiers and metadata (such as Page ID, Page name, form ID, form name, status, and locale).</li>
              <li>Available Instagram account information linked to a connected Facebook Page (such as Instagram business account ID and username).</li>
              <li>Lead contact details and custom Instant Form responses (such as name, email address, phone number, and any other answers submitted on the agency&apos;s form).</li>
              <li>Lead IDs and form submission timestamps.</li>
              <li>Available advertising attribution identifiers and names (such as ad ID, ad name, ad-set ID, ad-set name, campaign ID, and campaign name).</li>
            </ul>
            <p className="mt-3">
              <strong>How the information is used:</strong> Retrieved submissions are imported into the connected agency&apos;s Your Travel Desk workspace as CRM customer and enquiry records. The agency and its authorised staff use that information to respond to the travel enquiry, contact the prospective customer, and assist with travel planning. {BRAND.name} does <strong>not</strong> use an agency&apos;s lead information for {BRAND.name}&apos;s own advertising or marketing.
            </p>
            <p className="mt-3">
              <strong>Roles &amp; responsibilities:</strong> Each connected travel agency independently owns and manages its CRM records and is responsible for holding the appropriate authority, providing required privacy notices, and maintaining a lawful basis to collect, access, and use Instant Form submissions. {BRAND.name} processes this information to provide the CRM integration and related software services on behalf of the connected agency.
            </p>
            <p className="mt-3">
              <strong>Access &amp; credential protection:</strong> Agency data is isolated by workspace, with access limited through authenticated accounts and configurable staff permissions. Meta integration credentials are protected using encryption.
            </p>
            <p className="mt-3">
              <strong>Disconnection &amp; deletion requests:</strong> Disconnecting the Meta integration stops further synchronisation from Facebook and Instagram, but does not automatically delete customer or enquiry records independently maintained in the agency&apos;s CRM. Users may request deletion of Meta-derived information by following our{' '}
              <Link
                href="/data-deletion"
                className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
              >
                Data Deletion Instructions
              </Link>{' '}
              (<code>https://yourtraveldesk.in/data-deletion</code>).
            </p>
          </section>

          <section id="providers" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              5. Infrastructure &amp; Third-Party Platforms
            </h2>
            <p>
              To operate the marketing website and software application, we rely on third-party infrastructure and service providers who process information under their own terms and privacy practices:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li><strong>Resend:</strong> Outbound email delivery for marketing contact and demo request notifications.</li>
              <li><strong>Supabase:</strong> Authentication, session management, and supporting backend infrastructure for the Your Travel Desk SaaS application.</li>
              <li><strong>PostgreSQL database &amp; cloud hosting:</strong> Application hosting, edge delivery, and relational database storage for SaaS workspaces.</li>
              <li><strong>Google Analytics 4 (optional, consent-gated):</strong> Aggregate website traffic measurement on the marketing site only after explicit opt-in consent.</li>
            </ul>
            <p className="mt-3">
              <strong>External connected platform — Meta Platforms:</strong> When an agency chooses to enable the Facebook and Instagram Lead Ads integration, Meta Platforms is the external platform through which authorised Facebook and Instagram Page and Instant Form lead data is accessed via Meta APIs. Meta Platforms is not a hosting provider for {BRAND.name}.
            </p>
            <p className="mt-3">
              We do not publish unverified guarantees about specific server regions, third-party internal backup schedules, or certifications. Where providers or connected platforms operate servers outside India, information may be processed internationally in accordance with their safeguards and applicable law.
            </p>
          </section>

          <section id="analytics" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              6. Cookies &amp; Google Analytics 4
            </h2>
            <p>
              We distinguish between essential website functionality and optional analytics. Our marketing website has Google Analytics 4 (GA4) configured, but GA4 is <strong>never loaded or initialized</strong> on your first visit unless you explicitly click <strong>Accept analytics</strong> on the privacy banner.
            </p>
            <p className="mt-3">
              If you reject analytics, no Google Analytics scripts are loaded, no analytics cookies are set, and all website content and inquiry forms remain fully usable. If you accept, GA4 may set first-party cookies (such as <code>_ga</code>) to measure aggregate usage such as pages visited, browser/device type, approximate region, referral source, and session duration. Our code strips direct form identifiers—name, email, phone, agency name, and message text—so they are never transmitted as analytics parameters.
            </p>
            <p className="mt-3">
              You may revoke or change your consent at any time using the <strong>Cookie Preferences</strong> link in the footer of every page (or the button below). When consent is revoked, event dispatch stops immediately via <code>ga-disable</code> and first-party GA cookies are cleared where technically supported by the browser.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <CookiePreferencesButton className="inline-flex items-center rounded-xl bg-[#15283F] hover:bg-[#1E3756] text-white px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition-colors">
                Manage Cookie Preferences
              </CookiePreferencesButton>
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold text-[#4F46E5] underline hover:text-[#4338CA]"
              >
                How Google uses data from partner sites
              </a>
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-semibold text-[#4F46E5] underline hover:text-[#4338CA]"
              >
                GA4 Opt-out Add-on
              </a>
            </div>
          </section>

          <section id="future-ads" className="scroll-mt-24 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              7. Advertising &amp; Conditional Future Google AdSense Disclosure
            </h2>
            <p className="font-semibold text-[#15283F]">
              Current status: The Google AdSense publisher script is loaded on public marketing pages to support site verification. No display ad units or Auto ads are currently active, and this website does not place ads inside the SaaS application.
            </p>
            <p className="mt-3">
              Authenticated SaaS workspaces (<code>app.yourtraveldesk.in</code>), login screens, and private customer or traveler portals are kept free from advertising. If Google AdSense is enabled in the future strictly on public informational pages of the marketing website, the following will apply:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>Third-party vendors, including Google, may use cookies or similar technologies to serve ads based on a visitor&apos;s prior visits to this website or other websites.</li>
              <li>Google&apos;s use of advertising cookies enables it and its partners to serve personalized or non-personalized ads, perform ad measurement, cap ad frequency, and generate aggregate reporting using identifiers such as cookies and IP addresses where applicable.</li>
              <li>Third-party ad vendors may place or read cookies in a visitor&apos;s browser or use web beacons to collect information as a result of ad serving.</li>
              <li>Visitors may opt out of personalized advertising via{' '}
                <a
                  href="https://myadcenter.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
                >
                  Google Ads Settings
                </a>{' '}
                or opt out of some third-party vendors&apos; uses of cookies for personalized advertising via{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
                >
                  aboutads.info
                </a>
                .
              </li>
              <li>
                Further details on Google&apos;s partner data practices are available at{' '}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
                >
                  policies.google.com/technologies/partner-sites
                </a>
                . Where personalized ads are shown to visitors in the EEA, UK, or Switzerland, a Google-certified Consent Management Platform integrated with the IAB Transparency and Consent Framework (TCF) will be deployed before enabling those ads.
              </li>
            </ul>
          </section>

          <section id="retention" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              8. Security, Retention &amp; International Transfers
            </h2>
            <p>
              We apply reasonable application-level safeguards including authenticated access controls, role-based staff permissions, agency-scoped data boundaries, server-side input validation, and audit logging for key workspace events. However, no internet transmission or storage system can be guaranteed to be completely secure.
            </p>
            <p className="mt-3">
              We retain marketing inquiries and SaaS workspace data for as long as reasonably necessary to operate the service, respond to requests, and comply with applicable recordkeeping obligations. Note that deletion from active application views may not immediately purge historical email copies or third-party provider backups. If a security incident affecting personal data is identified, we will evaluate it and take appropriate steps, including any notifications required by applicable law.
            </p>
          </section>

          <section id="rights" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              9. Privacy Rights &amp; India DPDP Framework
            </h2>
            <p>
              Depending on your relationship with us and applicable law—including India&apos;s <strong>Digital Personal Data Protection Act, 2023</strong> and the <strong>Digital Personal Data Protection Rules, 2025</strong> (which take effect on a phased commencement timeline)—you may request access to, correction of, or erasure of personal information we hold about you, withdraw consent where processing relies on consent, or raise a privacy grievance.
            </p>
            <p className="mt-3">
              If your information was entered into an agency&apos;s Your Travel Desk workspace, we recommend contacting that travel agency directly first, as the agency manages its own customer records. For marketing website submissions or direct platform enquiries, please contact{' '}
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
              >
                {BRAND.contactEmail}
              </a>{' '}
              and clearly indicate whether your request relates to: (a) a general privacy enquiry, (b) data access, correction, or deletion, (c) consent withdrawal, or (d) a complaint or grievance. We review reasonable requests in line with applicable law and technical capabilities.
            </p>
            <p className="mt-3 text-slate-600">
              <strong>Grievance contact notice:</strong> The general support inbox above handles ordinary privacy and support enquiries. A formally designated Grievance Officer contact has not yet been appointed or confirmed; where applicable law requires a named grievance officer, this policy will be updated once that appointment is finalized.
            </p>
          </section>

          <section id="changes" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              10. Changes to This Policy &amp; Contact
            </h2>
            <p>
              We may update this Privacy Policy as our platform, providers, or legal obligations evolve. Material changes will be reflected on this page with an updated revision date.
            </p>
            <div className="mt-4 rounded-2xl border border-[#E6E1D6] bg-white p-5 text-sm space-y-1.5">
              <p className="font-bold text-[#15283F]">{BRAND.name}</p>
              <p>Operator: Mohit Zalavadiya</p>
              <p>Location: Surat, Gujarat, India</p>
              <p>
                Privacy &amp; Support Enquiries:{' '}
                <a
                  href={`mailto:${BRAND.contactEmail}`}
                  className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
                >
                  {BRAND.contactEmail}
                </a>
              </p>
              <p className="text-slate-600">Website: {CANONICAL_SITE_URL}</p>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
