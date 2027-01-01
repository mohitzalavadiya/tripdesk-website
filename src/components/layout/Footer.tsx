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
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Your Travel Desk on Instagram"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E1D6] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#15283F] transition-colors hover:border-[#4F46E5]/40 hover:text-[#4F46E5]"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Your Travel Desk on LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E1D6] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#15283F] transition-colors hover:border-[#4F46E5]/40 hover:text-[#4F46E5]"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Your Travel Desk on Facebook"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E1D6] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#15283F] transition-colors hover:border-[#4F46E5]/40 hover:text-[#4F46E5]"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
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
