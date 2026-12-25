import React from 'react';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { TravelRealitySection } from '@/components/home/TravelRealitySection';
import { CapabilitiesStrip } from '@/components/home/CapabilitiesStrip';
import { CrmSection } from '@/components/home/CrmSection';
import { PortalsShowcaseSection } from '@/components/home/PortalsShowcaseSection';
import { ProductOverviewSection } from '@/components/home/ProductOverviewSection';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { WhyTripDeskSection } from '@/components/home/WhyTripDeskSection';
import { SecurityAndTrustSection } from '@/components/home/SecurityAndTrustSection';
import { ResourcesPreviewSection } from '@/components/home/ResourcesPreviewSection';
import { FaqPreviewSection } from '@/components/home/FaqPreviewSection';
import { FreeAccessSection } from '@/components/home/FreeAccessSection';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Approved Benchmark: Cinematic Hero & Crisp Unblurred Dashboard */}
      <HeroSection />

      {/* 2. Approved Benchmark: Editorial Travel-Tech Reality */}
      <TravelRealitySection />

      {/* 3. Interactive Real Application Walkthrough */}
      <CapabilitiesStrip />

      {/* 4. Built-in Travel Agency CRM */}
      <CrmSection />

      {/* 5. Approved Benchmark: Client-Facing Portals */}
      <PortalsShowcaseSection />

      {/* 6. Complete Agency Operations Index */}
      <ProductOverviewSection />

      {/* 7. Connected 6-Step Workflow */}
      <HowItWorksSection />

      {/* 8. Who Uses Your Travel Desk & Team Roles */}
      <WhyTripDeskSection />

      {/* 9. Governance, Permissions & Support */}
      <SecurityAndTrustSection />

      {/* 10. Editorial Travel Resources & Blog Preview */}
      <ResourcesPreviewSection />

      {/* 11. Frequently Asked Questions */}
      <FaqPreviewSection />

      {/* 12. Twilight Closing Free-Access CTA */}
      <FreeAccessSection />
    </div>
  );
}
