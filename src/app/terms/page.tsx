import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms of Service governing access to Your Travel Desk travel agency management software and public marketing website.',
  path: '/terms',
});

const TOC = [
  { id: 'service', label: '1. Service Scope & Current Free Access' },
  { id: 'accounts', label: '2. Accounts, Eligibility & Security' },
  { id: 'data', label: '3. Agency Data & Processing Permission' },
  { id: 'acceptable-use', label: '4. Acceptable Use' },
  { id: 'third-parties', label: '5. Third-Party Services & External Suppliers' },
  { id: 'availability', label: '6. Availability, Updates & Termination' },
  { id: 'ip', label: '7. Intellectual Property' },
  { id: 'disclaimers', label: '8. Disclaimers & Liability' },
  { id: 'governing-law', label: '9. Governing Law, Changes & Contact' },
];

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Terms & Conditions"
          title="Terms of Service"
          description={`Terms governing your use of the ${BRAND.name} public marketing website and travel agency management software platform.`}
          titleAs="h1"
        />

        <div className="mb-8 pb-4 border-b border-[#E6E1D6] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
          <span>Last updated: 30 December 2026</span>
          <Link href="/privacy" className="text-[#4F46E5] font-semibold hover:underline">
            View Privacy Policy →
          </Link>
        </div>

        {/* Table of Contents */}
        <nav
          aria-label="Terms of service sections"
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
          <section id="service" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              1. Service Scope &amp; Current Free Access
            </h2>
            <p>
              <strong>{BRAND.name}</strong> is operated by <strong>Mohit Zalavadiya</strong>, based in Surat, Gujarat, India. It provides cloud-based travel agency management software (<code>app.yourtraveldesk.in</code>) helping travel businesses organize enquiries, CRM follow-ups, customers, trips, itineraries, quotations, confirmed bookings, suppliers, rate sheets, invoices, payments, and operational reports.
            </p>
            <p className="mt-3">
              {BRAND.name} is a software tool only. We are <strong>not</strong> a travel agency, tour operator, booking aggregator, payment gateway, or party to any travel contract between an agency, its travelers, or third-party suppliers.
            </p>
            <p className="mt-3">
              <strong>Current free-access status:</strong> {BRAND.name} is currently available free of charge without a subscription fee. We do not guarantee that the service or every feature will remain free indefinitely; any future changes to access terms will be communicated with reasonable notice where required.
            </p>
          </section>

          <section id="accounts" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              2. Accounts, Eligibility &amp; Security
            </h2>
            <p>
              By creating or using an account, you confirm that you are using the platform for legitimate business purposes and are authorized to act on behalf of your agency. You are responsible for maintaining accurate account details, safeguarding login credentials, configuring appropriate staff roles and permissions, and promptly notifying us if you suspect unauthorized access.
            </p>
            <p className="mt-3">
              Agency owners are responsible for managing staff accounts and reviewing permissions granted to team members within their workspace.
            </p>
          </section>

          <section id="data" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              3. Agency Data &amp; Processing Permission
            </h2>
            <p>
              You retain ownership of the business records, customer profiles, itineraries, quotations, supplier tariffs, invoices, and documents you enter into {BRAND.name}. You grant us a limited, non-exclusive permission to host, process, transmit, and display that data solely as needed to operate, maintain, secure, and support the platform for your agency.
            </p>
            <p className="mt-3">
              You are responsible for ensuring you have the lawful rights and notices required to enter customer, traveler, or supplier personal information into the platform, and for checking the accuracy of quotations, taxes/GST, invoices, vouchers, and booking confirmations before sharing them with clients or vendors.
            </p>
          </section>

          <section id="acceptable-use" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              4. Acceptable Use
            </h2>
            <p>You agree not to:</p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>Use the platform for unlawful, fraudulent, or deceptive activities.</li>
              <li>Attempt to bypass authentication, probe vulnerabilities, or access another agency&apos;s workspace or data.</li>
              <li>Interfere with platform stability, upload malicious code, or submit automated spam through public forms.</li>
              <li>Copy, reverse engineer, or resell the underlying software without written permission.</li>
            </ul>
          </section>

          <section id="third-parties" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              5. Third-Party Services &amp; External Suppliers
            </h2>
            <p>
              The platform relies on third-party infrastructure providers (such as cloud hosting, authentication, database, and email delivery services) described in our{' '}
              <Link href="/privacy" className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]">
                Privacy Policy
              </Link>
              . We are not responsible for the performance, cancellation policies, pricing, or service delivery of hotels, transport operators, airlines, activity providers, or other external travel suppliers managed inside your records.
            </p>
            <p className="mt-3">
              <strong>Facebook and Instagram Lead Ads integration:</strong> If you choose to connect your agency&apos;s Meta account for Instant Form Lead Ads, you confirm that you are authorised to connect those Facebook Pages and Lead Forms, that you hold the necessary notices and lawful basis to collect and contact submitted leads, and that you will use retrieved lead information strictly for legitimate travel-enquiry follow-up and CRM management. Disconnecting the Meta integration stops further synchronisation but does not automatically delete customer or enquiry records independently maintained in your CRM. Instructions for disconnecting and requesting deletion of Meta-derived data are published at{' '}
              <Link href="/data-deletion" className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]">
                Data Deletion Instructions
              </Link>
              .
            </p>
          </section>

          <section id="availability" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              6. Availability, Changes &amp; Termination
            </h2>
            <p>
              We work to keep {BRAND.name} useful and reliable, but we do not provide a guaranteed service-level agreement (SLA) or promise uninterrupted, error-free availability. Scheduled maintenance, updates, or third-party outages may occasionally affect access.
            </p>
            <p className="mt-3">
              We may suspend or terminate access if an account violates these Terms, threatens platform security, or is used unlawfully. You may stop using the service at any time. Because the platform does not currently offer self-service account deletion or a one-click full-workspace export, please keep independent copies of critical business records and contact support to discuss export or deletion requests.
            </p>
          </section>

          <section id="ip" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              7. Intellectual Property
            </h2>
            <p>
              The {BRAND.name} name, logo, software code, visual design, and original marketing guides are owned by us or our licensors and are protected by applicable intellectual property laws. Nothing in these Terms transfers ownership of the platform to you.
            </p>
          </section>

          <section id="disclaimers" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              8. Disclaimers &amp; Limitation of Liability
            </h2>
            <p>
              To the extent permitted by applicable law, the website and software are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of uninterrupted operation or fitness for a specific commercial outcome. We are not liable for indirect or consequential losses, missed bookings, or inaccuracies in agency-entered pricing, tax/GST calculations, or supplier terms.
            </p>
            <p className="mt-3">
              Nothing in these Terms excludes, restricts, or waives any statutory consumer, privacy, or other right that cannot legally be excluded or limited under applicable law.
            </p>
          </section>

          <section id="governing-law" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              9. Governing Law, Changes &amp; Contact
            </h2>
            <p>
              These Terms are governed by the laws of India. Subject to applicable law and any mandatory statutory jurisdiction requirements, disputes arising from these Terms may be submitted to the competent courts at Surat, Gujarat, India. Nothing in these Terms limits or waives statutory consumer or privacy rights available under applicable law.
            </p>
            <p className="mt-3">
              We may revise these Terms as the platform develops. Updated versions will appear on this page with a revised date, and we will provide appropriate notice of material changes where required.
            </p>
            <div className="mt-4 rounded-2xl border border-[#E6E1D6] bg-white p-5 text-sm space-y-1.5">
              <p className="font-bold text-[#15283F]">{BRAND.name}</p>
              <p>Operator: Mohit Zalavadiya</p>
              <p>Location: Surat, Gujarat, India</p>
              <p>
                Support &amp; Enquiries:{' '}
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
