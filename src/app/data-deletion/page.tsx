import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Data Deletion Instructions',
  description:
    'Learn how to disconnect your Facebook or Instagram integration and request deletion of Meta-derived data associated with Your Travel Desk.',
  path: '/data-deletion',
});

const TOC = [
  { id: 'overview', label: '1. Overview' },
  { id: 'information', label: '2. Information Involved' },
  { id: 'disconnect', label: '3. How to Disconnect Meta' },
  { id: 'request', label: '4. How to Request Deletion' },
  { id: 'process', label: '5. What Happens After a Request' },
  { id: 'crm-distinction', label: '6. Important CRM Distinction' },
  { id: 'contact', label: '7. Contact Information' },
];

export default function DataDeletionPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Meta Integration & Privacy"
          title="Data Deletion Instructions"
          description={`How to disconnect your Meta account and request deletion of Facebook and Instagram Lead Ads data connected to ${BRAND.name}.`}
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
          aria-label="Data deletion instructions sections"
          className="mb-10 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-600 mb-3">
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
              1. Overview
            </h2>
            <p>
              <strong>{BRAND.name}</strong>, operated by <strong>Mohit Zalavadiya</strong> (based in Surat, Gujarat, India), respects user privacy and provides a clear process for disconnecting Facebook and Instagram integrations and requesting deletion of data obtained through authorised Meta APIs.
            </p>
            <p className="mt-3">
              These instructions are publicly available without logging in and apply to Meta-related integrations associated with our travel agency management platform (<code>app.yourtraveldesk.in</code>).
            </p>
          </section>

          <section id="information" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              2. Information That May Be Involved
            </h2>
            <p>
              Depending on how an agency configures and uses its Facebook and Instagram Lead Ads integration, information obtained from or associated with Meta may include:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>Meta account connection information and integration credentials.</li>
              <li>Facebook Page and Lead Form identifiers and configuration details.</li>
              <li>Facebook and Instagram Lead Ads form submissions.</li>
              <li>Lead contact details retrieved through authorised Meta APIs.</li>
              <li>Integration mapping, source, and campaign attribution information.</li>
              <li>Related technical delivery records and audit logs needed for troubleshooting and security.</li>
            </ul>
            <p className="mt-3">
              Information retrieved from Meta is distinct from customer, enquiry, trip, quotation, booking, payment, or supplier records that an agency independently creates, imports, or maintains inside its CRM workspace.
            </p>
          </section>

          <section id="disconnect" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              3. How to Disconnect Your Meta Account
            </h2>
            <p>To stop ongoing synchronization from inside {BRAND.name}:</p>
            <ol className="mt-3 list-decimal pl-5 space-y-2">
              <li>Log in to the relevant <strong>{BRAND.name}</strong> agency account.</li>
              <li>
                Navigate to <strong>Settings → Integrations</strong> (Facebook &amp; Instagram Lead Ads).
              </li>
              <li>
                Select the <strong>Disconnect</strong> button.
              </li>
              <li>Confirm the disconnection by clicking <strong>Disconnect Meta</strong> when prompted.</li>
            </ol>
            <p className="mt-4">
              You can also review or revoke app access directly from your Facebook account&apos;s{' '}
              <a
                href="https://www.facebook.com/settings?tab=business_tools"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
              >
                Business Integrations settings
              </a>{' '}
              by locating the {BRAND.name} integration and choosing <strong>Remove</strong>. Removing access stops further interaction with Facebook data; completing the steps inside your agency workspace ensures the integration is cleanly disconnected on our side as well.
            </p>
          </section>

          <section id="request" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              4. How to Request Data Deletion
            </h2>
            <p>
              To request deletion of Meta-derived data connected to {BRAND.name}, please follow these steps:
            </p>
            <ol className="mt-3 list-decimal pl-5 space-y-2">
              <li>
                Send an email to{' '}
                <a
                  href={`mailto:${BRAND.contactEmail}?subject=Meta%20Data%20Deletion%20Request`}
                  className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
                >
                  {BRAND.contactEmail}
                </a>
                .
              </li>
              <li>
                Use the subject line: <strong>Meta Data Deletion Request</strong>.
              </li>
              <li>
                Include the agency account name or registered email address associated with the Meta integration.
              </li>
              <li>
                State clearly that your request concerns Facebook or Instagram data connected to {BRAND.name}.
              </li>
            </ol>
            <div className="mt-4 rounded-2xl border border-[#E6E1D6] bg-white p-5 text-sm">
              <p className="font-semibold text-[#15283F]">Security reminder</p>
              <p className="mt-1 text-slate-700">
                Please <strong>do not</strong> include Facebook passwords, access tokens, app secrets, payment details, or other authentication credentials in your email. We may ask for reasonable information to verify your identity and account ownership before processing a request.
              </p>
            </div>
          </section>

          <section id="process" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              5. What Happens After a Request
            </h2>
            <p>Once we receive your deletion request, our team follows these steps:</p>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>Verify the request and confirm ownership or authorisation for the relevant agency account.</li>
              <li>Identify the associated Facebook or Instagram integration and eligible Meta-derived records.</li>
              <li>Delete or anonymise eligible Meta-derived data in line with applicable obligations and technical capabilities.</li>
              <li>Revoke or remove stored Meta connection credentials where applicable.</li>
              <li>Notify you when the request has been processed, including whether any limited records must be retained for legitimate legal, security, accounting, or audit obligations.</li>
            </ul>
            <p className="mt-3">
              Processing is handled manually after verification. We do not promise instant automated deletion, and copies may remain in historical provider backups until rotated in the ordinary course.
            </p>
          </section>

          <section
            id="crm-distinction"
            className="scroll-mt-24 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6"
          >
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              6. Important CRM Distinction
            </h2>
            <p>
              <strong>
                Disconnecting Facebook or Instagram does not automatically delete all customer, enquiry, booking, payment, or accounting records independently maintained by an agency inside {BRAND.name}.
              </strong>
            </p>
            <p className="mt-3">
              If a travel agency has converted a lead into an ongoing customer profile, trip, quotation, booking, invoice, or payment record—or otherwise maintains business records independently in its CRM—requests concerning those records may need to be directed to the relevant agency, subject to applicable law and legitimate recordkeeping requirements.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              7. Contact Information
            </h2>
            <p>
              For Meta data deletion requests or questions regarding these instructions, please contact:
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
            <p className="mt-4 text-xs sm:text-sm text-slate-600">
              See also our{' '}
              <Link href="/privacy" className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]">
                Terms of Service
              </Link>
              .
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
