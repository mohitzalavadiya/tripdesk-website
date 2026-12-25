import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { BrandLogo } from '@/components/ui/BrandLogo';
import {
  BRAND,
  FOOTER_PRODUCT_LINKS,
  FOOTER_COMPANY_LINKS,
  FOOTER_RESOURCE_LINKS,
  FOOTER_LEGAL_LINKS,
} from '@/lib/constants';
import { CookiePreferencesButton } from '@/components/analytics/CookiePreferencesButton';

export function Footer() {
  return (
    <footer className="border-t border-[#1E3756] bg-[#15283F] text-slate-300">
      <Container size="default" className="py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <BrandLogo variant="dark" showSubtitle />
            <p className="mt-4 text-sm font-medium text-white max-w-sm leading-relaxed">
              {BRAND.tagline}
            </p>
            <p className="mt-2 text-xs text-slate-300/80 max-w-sm leading-relaxed">
              Travel agency management software with built-in CRM for customer enquiries, follow-ups, trip planning, quotations, bookings, invoices, and payments. Currently free to use.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm" role="list">
              {FOOTER_PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#A5B4FC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm" role="list">
              {FOOTER_RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  {'isExternal' in link && link.isExternal ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A5B4FC] font-semibold hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      {link.label} →
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-[#A5B4FC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm" role="list">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  {'isExternal' in link && link.isExternal ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-[#A5B4FC] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-[#A5B4FC] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm" role="list">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#A5B4FC] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookiePreferencesButton className="text-slate-300 hover:text-[#A5B4FC] transition-colors cursor-pointer text-sm text-left">
                  Cookie Preferences
                </CookiePreferencesButton>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-[#233E5F] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={`mailto:${BRAND.contactEmail}`}
              className="hover:text-white transition-colors"
            >
              {BRAND.contactEmail}
            </a>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>Currently Free to Use</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
