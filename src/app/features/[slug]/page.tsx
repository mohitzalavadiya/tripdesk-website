import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ScreenshotFrame } from '@/components/ui/ScreenshotFrame';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { APP_SIGNUP_URL, BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { FEATURE_DETAILS, FEATURE_SLUGS } from '@/lib/featuresData';
import { buildPageMetadata } from '@/lib/metadata';
import { ArrowRight, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';

interface FeatureDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FEATURE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FeatureDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = FEATURE_DETAILS[slug];
  if (!feature) {
    return { title: 'Feature Not Found' };
  }

  return buildPageMetadata({
    title: feature.eyebrow,
    description: feature.subtitle,
    path: `/features/${feature.slug}`,
    image: feature.screenshot ?? undefined,
    imageAlt: feature.screenshot ? feature.screenshotAlt : undefined,
  });
}

export default async function FeatureDetailPage({ params }: FeatureDetailPageProps) {
  const { slug } = await params;
  const feature = FEATURE_DETAILS[slug];

  if (!feature) {
    notFound();
  }

  const relatedModules = feature.relatedSlugs
    .map((s) => FEATURE_DETAILS[s])
    .filter(Boolean);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Features', item: `${CANONICAL_SITE_URL}/features` },
      { '@type': 'ListItem', position: 3, name: feature.eyebrow, item: `${CANONICAL_SITE_URL}/features/${feature.slug}` },
    ],
  };

  return (
    <div className="bg-[#F7F5F0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {/* Breadcrumb & Feature Hero */}
      <section className="bg-[#F7F5F0] py-12 sm:py-16 lg:py-20 border-b border-[#E6E1D6]">
        <Container size="default">
          {/* 1. Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-[#4F46E5] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link href="/features" className="hover:text-[#4F46E5] transition-colors">
              Features
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#15283F]">{feature.eyebrow}</span>
          </nav>

          {/* 2. Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className={feature.screenshot ? 'lg:col-span-5' : 'lg:col-span-8 lg:col-start-3 text-center'}>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4F46E5]/20 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] mb-4">
                <span>{feature.eyebrow}</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[#15283F] tracking-tight leading-[1.12]">
                {feature.title}
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-slate-600 leading-relaxed">
                {feature.subtitle}
              </p>
              <div className={`mt-6 flex flex-col sm:flex-row gap-3 ${feature.screenshot ? '' : 'justify-center'}`}>
                <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal>
                  <span>{BRAND.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/request-demo" variant="outline" size="lg">
                  <span>{BRAND.secondaryCta}</span>
                </Button>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#4F46E5]">
                Currently Free to Use • No Subscription Fee
              </p>
            </div>

            {/* 3. Genuine Application Screenshot (only when available) */}
            {feature.screenshot && (
              <div className="lg:col-span-7">
                <ScreenshotFrame
                  imageSrc={feature.screenshot}
                  imageAlt={feature.screenshotAlt}
                  title={feature.eyebrow}
                  badge="Verified Screen"
                  aspectRatio="video"
                />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 4. Problem the Feature Solves */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              Operational Challenge
            </span>
            <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] tracking-tight">
              {feature.problemTitle}
            </h2>
          </div>
          <div
            className={`grid grid-cols-1 gap-4 sm:gap-5 ${
              feature.problems.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {feature.problems.map((problem) => (
              <div
                key={problem}
                className="flex items-start gap-3 rounded-2xl border border-[#E6E1D6] bg-white p-5"
              >
                <AlertCircle className="h-5 w-5 text-[#15283F] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {problem}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. How the Feature Works */}
      <section className="py-12 sm:py-16 bg-[#15283F] text-white">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A5B4FC]">
              Workflow
            </span>
            <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              {feature.howItWorksTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {feature.howItWorksSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-6"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-xs font-bold tabular-nums text-white mb-4">
                  0{i + 1}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Important Capabilities */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              Verified Capabilities
            </span>
            <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] tracking-tight">
              What is included in {feature.eyebrow}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {feature.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-[#4F46E5] font-bold text-sm sm:text-base">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <h3 className="text-[#15283F]">{cap.title}</h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          {/* 7. Related Workflow */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {feature.relatedWorkflowLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4F46E5] hover:text-[#4338CA]"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Related Modules & 9. Module FAQs */}
      <section className="py-12 sm:py-16 bg-[#F7F5F0] border-b border-[#E6E1D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-4">
                Related Modules
              </h2>
              <div className="space-y-3">
                {relatedModules.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/features/${rel.slug}`}
                    className="block rounded-2xl border border-[#DCE4EE] bg-white p-4 hover:border-[#4F46E5]/50 transition-colors"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                      {rel.eyebrow}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#15283F] flex items-center justify-between">
                      <span>{rel.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#15283F] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="rounded-2xl border border-[#DCE4EE] bg-white p-4 sm:p-6">
                <FaqAccordion items={feature.faqs} allowMultiple />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. Get Started Free CTA */}
      <section className="py-14 sm:py-20 bg-[#15283F] text-white text-center">
        <Container size="narrow">
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-tight">
            Ready to use {feature.eyebrow} in your agency?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            {BRAND.name} is currently free to use. Access the full platform without a subscription fee.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={APP_SIGNUP_URL} variant="primary" size="lg" isExternal className="w-full sm:w-auto">
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            <Button href="/features" variant="outlineDark" size="lg" className="w-full sm:w-auto">
              <span>All Features</span>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
