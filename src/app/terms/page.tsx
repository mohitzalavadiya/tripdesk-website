import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Terms of Service — Your Travel Desk',
  description:
    'Terms of Service for Your Travel Desk. Outlines acceptable use, platform access, data responsibilities, and service availability.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="py-10 sm:py-20 lg:py-32 bg-white">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Terms & Conditions"
          title="Terms of Service"
          description="Guidelines and terms governing your use of Your Travel Desk."
          titleAs="h1"
        />

        <div className="mt-6 mb-6 pb-3 border-b border-slate-200 text-xs sm:text-sm text-slate-500">
          Last updated: 13 October 2026
        </div>

        <div className="space-y-6 sm:space-y-8 text-xs sm:text-base text-slate-600 leading-relaxed">
          <p className="font-medium text-slate-700">
            Your Travel Desk provides travel agency management software to help travel businesses manage trips, quotations, bookings, and related operations.
          </p>
          <p>
            By using the service, you agree to these Terms of Service.
          </p>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">1. Using the Service</h2>
            <p>
              You may use Your Travel Desk for legitimate business purposes. You are responsible for providing accurate account information, protecting your login credentials, and ensuring that you have the necessary permissions to use the information you enter into the service.
            </p>
            <p className="mt-2">
              You must not misuse the service, attempt unauthorized access, interfere with its operation, or use it for unlawful purposes.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">2. Platform Access</h2>
            <p>
              Your Travel Desk is currently available free of charge. You can access the platform and manage your travel agency operations without a subscription fee.
            </p>
            <p className="mt-2">
              Service availability, features, and access terms may be updated as the platform evolves, with appropriate notice provided where required.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">3. Your Business Data</h2>
            <p>
              You remain responsible for the information you enter into Your Travel Desk, including customer details, travel arrangements, quotations, supplier information, and business records.
            </p>
            <p className="mt-2">
              You should ensure that you have the necessary rights and permissions to use this information.
            </p>
            <p className="mt-2">
              Please check the accuracy of quotations, invoices, booking details, and other generated documents before sharing them with customers or suppliers.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">4. Data Retention and Account Support</h2>
            <p>
              The service does not currently offer a self-service account-deletion feature or a one-click export of all workspace data.
            </p>
            <p className="mt-2">
              If you need help with your account or data, contact support to discuss the available options. Any deletion request is subject to review, applicable requirements, and the actual technical capabilities of the service.
            </p>
            <p className="mt-2">
              You should maintain appropriate copies of important business records.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">5. Service Availability</h2>
            <p>
              We aim to provide a useful and reliable service, but uninterrupted or error-free operation cannot be guaranteed at all times. Maintenance, technical issues, or third-party service disruptions may affect availability.
            </p>
            <p className="mt-2">
              Features may change as the service develops.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">6. Responsibility and Applicable Law</h2>
            <p>
              You are responsible for how you use the service and for verifying business information before relying on it.
            </p>
            <p className="mt-2">
              Nothing in these terms excludes or limits liability where such exclusion or limitation is not permitted by applicable law.
            </p>
            <p className="mt-2">
              These terms are subject to applicable law. Any more specific governing-law or dispute-resolution provisions will be added if appropriate.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">7. Changes to These Terms</h2>
            <p>
              We may update these terms as the service develops. The latest version will be published on this page with its revised date, with notice provided where required.
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-xl font-black text-slate-900 mb-2 sm:mb-3">8. Contact Us</h2>
            <p>For questions about Your Travel Desk or these Terms of Service:</p>
            <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-1">
              <p className="font-bold text-slate-900">Your Travel Desk</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:supportyourtraveldesk@gmail.com"
                  className="text-indigo-600 font-semibold underline hover:text-indigo-700"
                >
                  supportyourtraveldesk@gmail.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
