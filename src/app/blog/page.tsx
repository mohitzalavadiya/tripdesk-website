import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BLOG_ARTICLES } from '@/lib/blogData';
import { buildPageMetadata } from '@/lib/metadata';
import { ArrowRight, Clock } from 'lucide-react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog — Travel Agency Operations, CRM & Guides',
  description:
    'Original editorial articles for travel agency owners and operators on CRM follow-ups, multi-day itinerary design, quotations, and payment tracking.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <div className="bg-[#F7F5F0] py-14 sm:py-20 lg:py-28 min-h-[70vh]">
      <Container size="default">
        <SectionHeading
          eyebrow="Editorial Journal"
          title="Insights for Modern Travel Agencies"
          description="Practical, grounded guides on managing enquiries, planning clearer itineraries, coordinating suppliers, and keeping agency finances organized."
          titleAs="h1"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E6E1D6] hover:border-[#4F46E5]/40 hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15283F]">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6 bg-gradient-to-br from-[#15283F] to-[#1E3756] text-white">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#A5B4FC]">
                      Playbook • {article.category}
                    </span>
                    <span className="font-editorial text-2xl font-medium leading-tight text-white/95">
                      {article.coverAccent || article.category}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                  <span>{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-slate-500 font-medium normal-case tracking-normal shrink-0">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-editorial text-xl font-semibold text-[#15283F] leading-snug group-hover:text-[#4F46E5] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#15283F] group-hover:text-[#4F46E5]">
                  <span>{article.author}</span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
