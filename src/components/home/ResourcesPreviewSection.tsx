import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { BLOG_ARTICLES } from '@/lib/blogData';
import { ArrowRight, Clock } from 'lucide-react';

export function ResourcesPreviewSection() {
  return (
    <section className="bg-[#15283F] text-white py-16 sm:py-24 lg:py-28">
      <Container size="default">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5B4FC]">
              Editorial &amp; Resources
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Practical guides for modern travel agencies.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link
              href="/resources"
              className="text-sm font-semibold text-slate-200 hover:text-[#A5B4FC] transition-colors"
            >
              Resource library
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white border-b-2 border-[#A5B4FC] pb-0.5 hover:text-[#A5B4FC] transition-colors"
            >
              <span>Browse all articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {BLOG_ARTICLES.slice(0, 3).map((article, idx) => (
            <Reveal key={article.slug} delayMs={idx * 80}>
              <Link
                href={`/blog/${article.slug}`}
                className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-white/10 hover:shadow-xl hover:shadow-black/25 transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1C2E]">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0E1C2E] p-6 text-center">
                      <span className="font-editorial text-xl text-white/90">{article.category}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                    <span>{article.category}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium normal-case tracking-normal">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-[#15283F] leading-snug group-hover:text-[#4F46E5] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#15283F] group-hover:text-[#4F46E5]">
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
