import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ReadingProgressBar } from '@/components/ui/ReadingProgressBar';
import { BLOG_ARTICLES, BLOG_SLUGS } from '@/lib/blogData';
import { APP_SIGNUP_URL, BRAND, CANONICAL_SITE_URL } from '@/lib/constants';
import { ArrowRight, ChevronRight, Clock, Calendar } from 'lucide-react';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url: `${CANONICAL_SITE_URL}/blog/${article.slug}`,
      images: [
        {
          url: `${CANONICAL_SITE_URL}${article.image || '/images/product/product-dashboard-showcase.webp'}`,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

const RELATED_FEATURE_MAP: Record<string, { label: string; href: string }> = {
  'travel-enquiry-follow-up-workflow': {
    label: 'Explore CRM & Enquiry Management',
    href: '/features/crm',
  },
  'structuring-multi-day-travel-itineraries': {
    label: 'Explore Trip & Itinerary Management',
    href: '/features/trips',
  },
  'tracking-partial-payments-and-supplier-payables': {
    label: 'Explore Finance & Payment Tracking',
    href: '/features/finance',
  },
  'preparing-accurate-travel-quotations': {
    label: 'Explore Quotations & Proposals',
    href: '/features/quotations',
  },
  'booking-confirmation-to-departure-checklist': {
    label: 'Explore Bookings & Operations',
    href: '/features/bookings',
  },
  'organizing-hotel-vehicle-rate-sheets': {
    label: 'Explore Suppliers & Rate Sheets',
    href: '/features/suppliers',
  },
};

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  const relatedFeature = RELATED_FEATURE_MAP[article.slug];

  const related = article.relatedSlugs
    .map((s) => BLOG_ARTICLES.find((a) => a.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${CANONICAL_SITE_URL}${article.image || '/images/product/product-dashboard-showcase.webp'}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${CANONICAL_SITE_URL}/blog/${article.slug}`,
    },
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: BRAND.name, url: CANONICAL_SITE_URL },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${CANONICAL_SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: article.title, item: `${CANONICAL_SITE_URL}/blog/${article.slug}` },
    ],
  };

  return (
    <article className="bg-[#F7F5F0] py-12 sm:py-16 lg:py-24">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Container size="narrow">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#4F46E5]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/blog" className="hover:text-[#4F46E5]">Blog</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-[#15283F] truncate">{article.category}</span>
        </nav>

        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4F46E5] mb-3">
          {article.category}
        </span>

        <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#15283F] leading-[1.12] tracking-tight">
          {article.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 pb-6 border-b border-[#E6E1D6]">
          <span className="font-semibold text-[#15283F]">{article.author}</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {article.updatedAt ? `Updated ${article.updatedAt}` : article.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        {article.image && (
          <div className="my-8 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        )}

        <div className="space-y-8 max-w-[68ch]">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] mb-3">
                {section.heading}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#E6E1D6] bg-[#F7F5F0]/80 text-[#15283F]">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} className="py-3 px-4 font-semibold whitespace-nowrap">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E1D6] text-slate-700">
                      {section.table.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`py-3 px-4 align-top ${cellIdx === 0 ? 'font-medium text-[#15283F]' : ''}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {section.table.caption && (
                    <p className="border-t border-[#E6E1D6] bg-[#F7F5F0]/50 px-4 py-2.5 text-xs text-slate-600">
                      {section.table.caption}
                    </p>
                  )}
                </div>
              )}
              {section.callout && (
                <div className="mt-5 rounded-2xl border border-[#E6E1D6] bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] mb-1.5">
                    {section.callout.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {section.callout.body}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#15283F] p-7 sm:p-10 text-white text-center">
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
            Put this workflow into practice.
          </h3>
          <p className="mt-2.5 text-sm text-slate-300 max-w-md mx-auto">
            {BRAND.name} is currently free to use for managing enquiries, follow-ups, trips, quotations, bookings, and payment ledgers.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <Button href={APP_SIGNUP_URL} variant="primary" size="md" isExternal>
              <span>{BRAND.primaryCta}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
            {relatedFeature ? (
              <Button href={relatedFeature.href} variant="outlineDark" size="md">
                <span>{relatedFeature.label}</span>
              </Button>
            ) : (
              <Button href="/request-demo" variant="outlineDark" size="md">
                <span>{BRAND.secondaryCta}</span>
              </Button>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#DCE4EE]">
            <h2 className="font-editorial text-2xl font-semibold text-[#15283F] mb-6">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="rounded-2xl border border-[#E6E1D6] bg-white p-5 hover:border-[#4F46E5]/40 transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                    {rel.category}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#15283F]">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}
