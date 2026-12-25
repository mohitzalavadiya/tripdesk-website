import React from 'react';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { CapabilitiesStrip } from '@/components/home/CapabilitiesStrip';
import { CrmSection } from '@/components/home/CrmSection';
import { ProductOverviewSection } from '@/components/home/ProductOverviewSection';
import { ProblemSection } from '@/components/home/ProblemSection';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { WhyTripDeskSection } from '@/components/home/WhyTripDeskSection';
import { SecurityAndTrustSection } from '@/components/home/SecurityAndTrustSection';
import { FreeAccessSection } from '@/components/home/FreeAccessSection';
import { FaqPreviewSection } from '@/components/home/FaqPreviewSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1-2. Hero & Dashboard Proof */}
      <HeroSection />

      {/* 3. Real Application Preview Tabs */}
      <CapabilitiesStrip />

      {/* 4. CRM Introduction */}
      <CrmSection />

      {/* 5. Travel Agency Operations */}
      <ProductOverviewSection />

      {/* 6. Problem and Solution */}
      <ProblemSection />

      {/* 7. Complete Workflow */}
      <HowItWorksSection />

      {/* 8-9. Who Uses Your Travel Desk & Team Benefits */}
      <WhyTripDeskSection />

      {/* 10-11. Security, Support & Product-Focused Trust */}
      <SecurityAndTrustSection />

      {/* 12. Free Access CTA */}
      <FreeAccessSection />

      {/* 13. FAQ Preview & Final CTA */}
      <FaqPreviewSection />
      <FinalCtaSection />
    </div>
  );
}
