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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1 px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-[1.5px] after:bg-[#4F46E5] after:transition-transform after:duration-200 after:origin-left ${
      active
        ? 'text-[#4F46E5] after:scale-x-100'
        : 'text-[#15283F] hover:text-[#4F46E5] after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F7F5F0]/95 border-[#D8D1C2] backdrop-blur-md shadow-xs shadow-[#15283F]/5'
            : 'bg-[#F7F5F0] border-[#E6E1D6]'
        }`}
      >
        <Container size="default">
          <div className="flex h-16 sm:h-[74px] items-center justify-between gap-4">
            {/* Left: Official Logo */}
            <div className="flex items-center shrink-0">
              <BrandLogo variant="light" />
            </div>

            {/* Center: Editorial Navigation Group */}
            <nav
              className="hidden lg:flex items-center gap-2 xl:gap-3"
              aria-label="Main Navigation"
            >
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
                  className={navLinkClass(
                    pathname.startsWith('/features') ||
                      pathname === '/product' ||
                      openDropdown === 'product'
                  )}
                >
                  <span>Product</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-600 transition-transform duration-150 ${
                      openDropdown === 'product' ? 'rotate-180 text-[#4F46E5]' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'product' && (
                  <div className="absolute left-0 top-full pt-2.5 w-[640px] z-50">
                    <div className="rounded-xl border border-[#DED8CB] bg-white p-4 shadow-xl shadow-[#15283F]/10 grid grid-cols-3 gap-1.5">
                      {PRODUCT_NAV_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="rounded-lg p-2.5 hover:bg-[#F7F5F0] transition-colors group"
                        >
                          <div className="text-sm font-semibold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                            {item.label}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5 leading-snug">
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
                  className={navLinkClass(
                    pathname === '/solutions' || openDropdown === 'solutions'
                  )}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-600 transition-transform duration-150 ${
                      openDropdown === 'solutions' ? 'rotate-180 text-[#4F46E5]' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'solutions' && (
                  <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                    <div className="rounded-xl border border-[#DED8CB] bg-white p-2.5 shadow-xl shadow-[#15283F]/10 space-y-1">
                      {SOLUTIONS_NAV_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg p-2.5 hover:bg-[#F7F5F0] transition-colors group"
                        >
                          <div className="text-sm font-semibold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                            {item.label}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5 leading-snug">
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
                  className={navLinkClass(
                    pathname === '/resources' ||
                      pathname.startsWith('/blog') ||
                      pathname === '/how-it-works' ||
                      pathname === '/faq' ||
                      openDropdown === 'resources'
                  )}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-600 transition-transform duration-150 ${
                      openDropdown === 'resources' ? 'rotate-180 text-[#4F46E5]' : ''
                    }`}
                  />
                </button>

                {openDropdown === 'resources' && (
                  <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                    <div className="rounded-xl border border-[#DED8CB] bg-white p-2.5 shadow-xl shadow-[#15283F]/10 space-y-1">
                      {RESOURCES_NAV_ITEMS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg p-2.5 hover:bg-[#F7F5F0] transition-colors group"
                        >
                          <div className="text-sm font-semibold text-[#15283F] group-hover:text-[#4F46E5] transition-colors">
                            {item.label}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5 leading-snug">
                            {item.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <span className="h-4 w-px bg-[#D8D1C2] mx-1" aria-hidden="true" />

              <Link href="/about" className={navLinkClass(pathname === '/about')}>
                About
              </Link>
              <Link href="/contact" className={navLinkClass(pathname === '/contact')}>
                Contact
              </Link>
            </nav>

            {/* Right: Actions */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#15283F] hover:text-[#4F46E5] transition-colors px-1.5 py-2"
              >
                Log In
              </a>
              <Link
                href="/request-demo"
                className="hidden md:inline-flex items-center px-3.5 py-2 text-sm font-medium text-[#15283F] border border-[#CBC3B2] hover:border-[#15283F] hover:bg-white rounded-lg transition-colors"
              >
                {BRAND.secondaryCta}
              </Link>
              <a
                href={APP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.98] text-white rounded-lg transition-all shadow-sm shadow-[#4F46E5]/20"
              >
                <span>{BRAND.primaryCta}</span>
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 text-[#15283F] hover:text-[#4F46E5] rounded-lg hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-[#4F46E5] cursor-pointer"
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
