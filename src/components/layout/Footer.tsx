import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { BRAND } from '@/lib/constants';
import { CookiePreferencesButton } from '@/components/analytics/CookiePreferencesButton';

const PLATFORM_LINKS = [
  { label: 'Product', href: '/product' },
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Resources', href: '/resources' },
];

const COMPANY_LEGAL_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Data Deletion', href: '/data-deletion' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E6E1D6] bg-[#F7F5F0] text-[#15283F]">
      <Container size="default" className="py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 items-start">
          {/* Left: Brand */}
          <div className="sm:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-3 text-sm text-slate-600 max-w-xs leading-relaxed">
              A simpler way to manage your travel business.
            </p>
          </div>

          {/* Middle: Platform */}
          <div className="sm:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-600">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm" role="list">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#15283F] hover:text-[#4F46E5] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Company & Legal */}
          <div className="sm:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-600">
              Company &amp; Legal
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm" role="list">
              {COMPANY_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#15283F] hover:text-[#4F46E5] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookiePreferencesButton className="text-[#15283F] hover:text-[#4F46E5] transition-colors cursor-pointer text-sm text-left">
                  Cookie Preferences
                </CookiePreferencesButton>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-6 border-t border-[#E6E1D6] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <a
            href={`mailto:${BRAND.contactEmail}`}
            className="hover:text-[#15283F] transition-colors"
          >
            {BRAND.contactEmail}
          </a>
        </div>
      </Container>
    </footer>
  );
}
