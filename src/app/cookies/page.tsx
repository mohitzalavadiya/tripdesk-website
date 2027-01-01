import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CookiePreferencesButton } from '@/components/analytics/CookiePreferencesButton';
import { BRAND } from '@/lib/constants';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description:
    'Learn which browser storage, essential technologies, and optional consent-based analytics cookies Your Travel Desk uses, plus future advertising cookie disclosures.',
  path: '/cookies',
});

export default function CookiePolicyPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Privacy & Transparency"
          title="Cookie Policy"
          description={`A clear breakdown of browser storage and cookies used on ${BRAND.name}'s public marketing website (yourtraveldesk.in).`}
          titleAs="h1"
        />

        <div className="mb-8 pb-4 border-b border-[#E6E1D6] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
          <span>Last updated: 25 December 2026</span>
          <Link href="/privacy" className="text-[#4F46E5] font-semibold hover:underline">
            View Privacy Policy →
          </Link>
        </div>

        <div className="space-y-9 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              1. Strictly Necessary Technologies
            </h2>
            <p>
              These technologies are required for basic website operation and to honor your privacy choices. They cannot be turned off through the analytics banner:
            </p>
            <div className="mt-4 rounded-2xl border border-[#E6E1D6] bg-white overflow-hidden">
              <table className="block sm:table w-full text-left text-xs sm:text-sm">
                <thead className="hidden sm:table-header-group border-b border-[#E6E1D6] bg-[#F7F5F0]/70 text-[#15283F]">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-bold">Key / Mechanism</th>
                    <th scope="col" className="py-3 px-4 font-bold">Purpose</th>
                    <th scope="col" className="py-3 px-4 font-bold">Duration</th>
                  </tr>
                </thead>
                <tbody className="block sm:table-row-group divide-y divide-[#E6E1D6]">
                  <tr className="block sm:table-row p-4 sm:p-0 space-y-3 sm:space-y-0">
                    <td className="block sm:table-cell sm:py-3 sm:px-4 font-semibold text-[#15283F] break-words">
                      <span className="block sm:hidden text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5" aria-hidden="true">
                        Key / Mechanism
                      </span>
                      ytd_analytics_consent_v1 (localStorage)
                    </td>
                    <td className="block sm:table-cell sm:py-3 sm:px-4">
                      <span className="block sm:hidden text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5" aria-hidden="true">
                        Purpose
                      </span>
                      Remembers whether you accepted or rejected optional Google Analytics 4.
                    </td>
                    <td className="block sm:table-cell sm:py-3 sm:px-4">
                      <span className="block sm:hidden text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5" aria-hidden="true">
                        Duration
                      </span>
                      Until cleared in browser or updated via Cookie Preferences.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              2. Optional Analytics Technologies (Google Analytics 4)
            </h2>
            <p>
              Google Analytics 4 is <strong>never loaded or initialized</strong> unless you explicitly click <strong>Accept analytics</strong> on the consent banner. When accepted, GA4 may set first-party cookies to measure aggregate traffic and page engagement without sending personal contact-form details:
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-[#E6E1D6] bg-[#F7F5F0]/70 text-[#15283F]">
                  <tr>
                    <th className="py-3 px-4 font-bold">Cookie</th>
                    <th className="py-3 px-4 font-bold">Provider / Purpose</th>
                    <th className="py-3 px-4 font-bold">Typical Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E1D6]">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#15283F]">_ga</td>
                    <td className="py-3 px-4">Google Analytics 4 — distinguishes returning browser sessions for aggregate reporting.</td>
                    <td className="py-3 px-4">Up to 2 years (or deleted on revocation).</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#15283F]">_ga_*</td>
                    <td className="py-3 px-4">Google Analytics 4 — persists session state for our configured GA4 property.</td>
                    <td className="py-3 px-4">Up to 2 years (or deleted on revocation).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6">
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              3. Advertising Technologies
            </h2>
            <p>
              <strong>The Google AdSense publisher script is loaded on public marketing pages to support site verification.</strong> No display ad units or Auto ads are currently active on this website, and authenticated SaaS workspaces remain free from advertising. Any technologies read or processed when that script is requested are governed by Google&apos;s own privacy and advertising policies.
            </p>
            <p className="mt-3">
              If Google AdSense is enabled in the future on public informational pages, this section will be updated to list applicable advertising cookies and partner disclosures, and a Google-certified Consent Management Platform integrated with the IAB Transparency and Consent Framework (TCF) will be configured for EEA, UK, and Swiss visitors as required by Google&apos;s publisher policies. Authenticated SaaS workspaces and private customer portals will remain free from advertising.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              4. Third-Party Services &amp; Managing Preferences
            </h2>
            <p>
              External links (such as Google privacy resources) and the SaaS application (<code>app.yourtraveldesk.in</code>, which uses strictly necessary authentication session cookies managed by Supabase) operate under their own cookie handling.
            </p>
            <p className="mt-3">
              You can revisit, change, or withdraw your optional analytics consent on this marketing site at any time using the button below or the <strong>Cookie Preferences</strong> link in the footer. You can also manage or clear cookies through your browser settings.
            </p>
            <div className="mt-5">
              <CookiePreferencesButton className="inline-flex items-center rounded-xl bg-[#15283F] hover:bg-[#1E3756] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer transition-colors">
                Open Cookie Preferences
              </CookiePreferencesButton>
            </div>
          </section>

          <section>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-3">
              5. Contact
            </h2>
            <p>
              {BRAND.name} is operated by <strong>Mohit Zalavadiya</strong> (Surat, Gujarat, India). Questions about this Cookie Policy may be sent to{' '}
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="text-[#4F46E5] font-semibold underline hover:text-[#4338CA]"
              >
                {BRAND.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
