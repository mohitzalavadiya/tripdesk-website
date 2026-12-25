'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown, ChevronRight } from 'lucide-react';
import {
  PRODUCT_NAV_ITEMS,
  SOLUTIONS_NAV_ITEMS,
  RESOURCES_NAV_ITEMS,
  APP_LOGIN_URL,
  APP_SIGNUP_URL,
  BRAND,
} from '@/lib/constants';
import { Container } from '@/components/layout/Container';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { MobileNav } from '@/components/layout/MobileNav';

type DropdownKey = 'product' | 'solutions' | 'resources' | null;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 w-full border-b border-[#DCE4EE] bg-white/95 backdrop-blur-md transition-all"
      >
        <Container size="default">
          <div className="flex h-16 sm:h-[76px] items-center justify-between gap-4">
            {/* Logo & Primary Navigation */}
            <div className="flex items-center gap-6 xl:gap-8">
              <BrandLogo />

              <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
                {/* Product Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('product')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openDropdown === 'product'}
                    aria-haspopup="true"
                    onClick={() => toggleDropdown('product')}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      pathname.startsWith('/features') || openDropdown === 'product'
                        ? 'text-[#4F46E5] bg-[#EEF2FF]/70'
                        : 'text-[#15283F] hover:text-[#4F46E5] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <span>Product</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        openDropdown === 'product' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === 'product' && (
                    <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                      <div className="rounded-2xl border border-[#DCE4EE] bg-white p-4 shadow-xl shadow-[#15283F]/10 grid grid-cols-2 gap-1.5">
                        {PRODUCT_NAV_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="rounded-xl p-2.5 hover:bg-[#F4F7FA] transition-colors group"
                          >
                            <div className="text-sm font-bold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                              {item.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Solutions Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('solutions')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openDropdown === 'solutions'}
                    aria-haspopup="true"
                    onClick={() => toggleDropdown('solutions')}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      openDropdown === 'solutions'
                        ? 'text-[#4F46E5] bg-[#EEF2FF]/70'
                        : 'text-[#15283F] hover:text-[#4F46E5] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        openDropdown === 'solutions' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === 'solutions' && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="rounded-2xl border border-[#DCE4EE] bg-white p-3 shadow-xl shadow-[#15283F]/10 space-y-1">
                        {SOLUTIONS_NAV_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-xl p-2.5 hover:bg-[#F4F7FA] transition-colors group"
                          >
                            <div className="text-sm font-bold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                              {item.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Resources Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('resources')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openDropdown === 'resources'}
                    aria-haspopup="true"
                    onClick={() => toggleDropdown('resources')}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      pathname === '/how-it-works' ||
                      pathname === '/faq' ||
                      openDropdown === 'resources'
                        ? 'text-[#4F46E5] bg-[#EEF2FF]/70'
                        : 'text-[#15283F] hover:text-[#4F46E5] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    <span>Resources</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        openDropdown === 'resources' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === 'resources' && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="rounded-2xl border border-[#DCE4EE] bg-white p-3 shadow-xl shadow-[#15283F]/10 space-y-1">
                        {RESOURCES_NAV_ITEMS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-xl p-2.5 hover:bg-[#F4F7FA] transition-colors group"
                          >
                            <div className="text-sm font-bold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                              {item.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    pathname === '/about'
                      ? 'text-[#4F46E5] bg-[#EEF2FF]/70'
                      : 'text-[#15283F] hover:text-[#4F46E5] hover:bg-[#F4F7FA]'
                  }`}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    pathname === '/contact'
                      ? 'text-[#4F46E5] bg-[#EEF2FF]/70'
                      : 'text-[#15283F] hover:text-[#4F46E5] hover:bg-[#F4F7FA]'
                  }`}
                >
                  Contact
                </Link>
              </nav>
            </div>

            {/* Desktop Actions */}
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-xs sm:text-sm font-semibold text-[#15283F] hover:text-[#4F46E5] rounded-lg hover:bg-[#F4F7FA] transition-colors"
              >
                Log In
              </a>
              <Link
                href="/request-demo"
                className="hidden md:inline-flex items-center px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white hover:bg-[#F4F7FA] text-[#15283F] border border-[#DCE4EE] rounded-xl transition-colors"
              >
                {BRAND.secondaryCta}
              </Link>
              <a
                href={APP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm font-bold bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.98] text-white rounded-xl transition-all shadow-sm shadow-[#4F46E5]/20"
              >
                <span>{BRAND.primaryCta}</span>
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 text-[#15283F] hover:text-[#4F46E5] rounded-lg hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-[#4F46E5]"
                aria-expanded={mobileMenuOpen}
                aria-label="Open mobile navigation menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
