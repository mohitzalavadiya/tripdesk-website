import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ParallaxLayer } from '@/components/ui/ParallaxLayer';
import { ArrowRight } from 'lucide-react';

export function TravelRealitySection() {
  return (
    <section className="bg-[#F7F5F0] py-16 sm:py-24 lg:py-32 border-b border-[#E6E1D6]">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">
              Why Travel-Tech Matters
            </span>
            <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#15283F] leading-[1.12]">
              Craft the journey. Stop chasing spreadsheets.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Your travelers expect thoughtful itineraries, clear proposals, and effortless coordination. Yet behind the scenes, most growing agencies lose momentum juggling chat threads, Word documents, seasonal rate PDFs, and manual payment diaries.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Your Travel Desk replaces that scattered stack with one calm, travel-specific platform built around how agencies actually sell, plan, and deliver trips.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#15283F] border-b-2 border-[#4F46E5] pb-0.5 hover:text-[#4F46E5] transition-colors"
              >
                <span>See how the workflow connects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Asymmetric Layered Destination Photography */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <Reveal variant="clip" delayMs={80} className="col-span-7">
              <ParallaxLayer speed={-0.06}>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg shadow-[#15283F]/10 border border-white">
                  <Image
                    src="/images/intro-resort.jpg"
                    alt="Boutique resort courtyard and infinity pool at golden hour"
                    fill
                    quality={60}
                    sizes="(max-width: 640px) 52vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </ParallaxLayer>
            </Reveal>

            <Reveal variant="clip" delayMs={180} className="col-span-5 space-y-4 sm:space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg shadow-[#15283F]/10 border border-white">
                <Image
                  src="/images/intro-road.jpg"
                  alt="Scenic winding Himalayan mountain road at sunrise"
                  fill
                  quality={60}
                  sizes="(max-width: 640px) 38vw, (max-width: 1024px) 36vw, 24vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="rounded-2xl bg-white border border-[#E6E1D6] p-4 sm:p-5 shadow-2xs">
                <p className="font-editorial text-base sm:text-lg font-medium text-[#15283F] leading-snug">
                  “One connected desk from first enquiry to final departure.”
                </p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                  CRM • Trips • Quotes • Bookings • Finance
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
