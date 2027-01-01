import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BLOG_ARTICLES } from '@/lib/blogData';
import { buildPageMetadata } from '@/lib/metadata';
import { ArrowRight, BookOpen, HelpCircle, Workflow } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Travel Resources & Agency Guides',
  description:
    'Practical guides, workflow walkthroughs, and FAQs for travel agencies, holiday planners, and tour operators organizing CRM, itineraries, bookings, and payments.',
  path: '/resources',
});

export default function ResourcesPage() {
  return (
    <div className="bg-[#F7F5F0] py-14 sm:py-20 lg:py-28">
      <Container size="default">
        <SectionHeading
          eyebrow="Resource Library"
          title="Guides & Playbooks for Travel Agencies"
          description="Original operational resources covering travel enquiry follow-ups, itinerary structuring, booking workflows, and payment tracking."
          titleAs="h1"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <Link
            href="/blog"
            className="rounded-2xl border border-[#E6E1D6] bg-white p-6 hover:border-[#4F46E5]/40 hover:shadow-md transition-all"
          >
            <BookOpen className="h-6 w-6 text-[#4F46E5] mb-3" />
            <h2 className="text-lg font-bold text-[#15283F]">Editorial Blog</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              In-depth articles on CRM workflows, itinerary design, and agency cash-flow clarity.
            </p>
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-2xl border border-[#E6E1D6] bg-white p-6 hover:border-[#4F46E5]/40 hover:shadow-md transition-all"
          >
            <Workflow className="h-6 w-6 text-[#4F46E5] mb-3" />
            <h2 className="text-lg font-bold text-[#15283F]">6-Step Workflow Guide</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              Visual walkthrough from incoming customer enquiry to booking confirmation and payments.
            </p>
          </Link>
          <Link
            href="/faq"
            className="rounded-2xl border border-[#E6E1D6] bg-white p-6 hover:border-[#4F46E5]/40 hover:shadow-md transition-all"
          >
            <HelpCircle className="h-6 w-6 text-[#4F46E5] mb-3" />
            <h2 className="text-lg font-bold text-[#15283F]">Knowledge Base FAQ</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              Straightforward answers on CRM, quotations, supplier records, and free platform access.
            </p>
          </Link>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#15283F] mb-6">
          Featured Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col rounded-2xl border border-[#E6E1D6] bg-white overflow-hidden hover:border-[#4F46E5]/40 hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15283F]">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6 bg-gradient-to-br from-[#15283F] to-[#1E3756] text-white">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC]">
                      Playbook
                    </span>
                    <span className="font-editorial text-2xl font-medium leading-tight text-white/95">
                      {article.coverAccent || article.category}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                  {article.category}
                </span>
                <h3 className="mt-2 font-editorial text-lg font-semibold text-[#15283F] leading-snug group-hover:text-[#4F46E5]">
                  {article.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 flex-1">{article.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#15283F]">
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
