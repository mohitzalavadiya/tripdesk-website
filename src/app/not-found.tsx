import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Compass, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center py-16 sm:py-24 bg-[#F7F5F0]">
      <Container size="narrow">
        <div className="rounded-3xl border border-[#DCE4EE] bg-white p-8 sm:p-14 text-center shadow-lg shadow-[#15283F]/5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] mb-6">
            <Compass className="h-8 w-8" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            404 — Page Not Found
          </span>

          <h1 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#15283F] tracking-tight">
            Off the Map
          </h1>

          <p className="mt-4 text-base text-slate-600 max-w-md mx-auto leading-relaxed">
            The page you are looking for has been moved, renamed, or does not exist. Let’s get you back on course.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button href="/" variant="primary" size="lg" className="w-full sm:w-auto">
              <Home className="h-4 w-4 mr-1.5" />
              <span>Back to Homepage</span>
            </Button>
            <Button href="/features" variant="outline" size="lg" className="w-full sm:w-auto">
              <span>Explore Features</span>
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-center gap-6 text-xs text-slate-500">
            <Link href="/faq" className="hover:text-[#4F46E5] transition-colors">
              FAQ
            </Link>
            <Link href="/how-it-works" className="hover:text-[#4F46E5] transition-colors">
              How It Works
            </Link>
            <Link href="/request-demo" className="hover:text-[#4F46E5] transition-colors">
              Request Demo
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
