import React from 'react';
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/contact/ContactForm';
import { BRAND } from '@/lib/constants';
import { Mail, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Support — Free Travel Agency Software Help',
  description:
    'Contact Your Travel Desk for free travel agency management software support, CRM onboarding guidance, product questions, or a personalized demo walkthrough.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://yourtraveldesk.in/contact',
    title: 'Contact Support — Free Travel Agency Software Help | Your Travel Desk',
    description:
      'Contact Your Travel Desk for free travel agency management software support, CRM onboarding guidance, product questions, or a personalized demo walkthrough.',
  },
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Direct Communication"
          title="Contact Our Team"
          description={`Have questions about ${BRAND.name}, CRM workflows, or onboarding your agency team? Reach out directly using the form below or via our support email.`}
          titleAs="h1"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-6 sm:mb-10">
          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-5 shadow-2xs flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] shrink-0 mt-0.5">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm sm:text-base font-bold text-[#15283F] leading-snug">Email Support</h2>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-normal">
                General inquiries &amp; operational help:
              </p>
              <a
                href={`mailto:${BRAND.contactEmail}`}
                className="mt-1.5 inline-block text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA] hover:underline break-all"
              >
                {BRAND.contactEmail}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-5 shadow-2xs flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] shrink-0 mt-0.5">
              <Calendar className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm sm:text-base font-bold text-[#15283F] leading-snug">Looking for a Demo?</h2>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-normal">
                Personalized guided walkthrough:
              </p>
              <Link
                href="/request-demo"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA] hover:underline"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <ContactForm />
      </Container>
    </div>
  );
}
