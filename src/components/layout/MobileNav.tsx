'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import {
  PRODUCT_NAV_ITEMS,
  SOLUTIONS_NAV_ITEMS,
  RESOURCES_NAV_ITEMS,
  APP_SIGNUP_URL,
  APP_LOGIN_URL,
  BRAND,
} from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalTouchAction = document.body.style.touchAction;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.touchAction = originalTouchAction;
    };
  }, [isOpen]);

  if (!isOpen || !isClient) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 lg:hidden overscroll-none select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#15283F]/60 backdrop-blur-xs transition-opacity touch-none overscroll-none"
        onClick={onClose}
        onTouchMove={(e) => {
          e.preventDefault();
        }}
        aria-hidden="true"
      />

      {/* Slide-over menu */}
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-[300px] sm:max-w-xs bg-[#F7F5F0] p-4 sm:p-6 shadow-2xl flex flex-col justify-between overflow-y-auto overscroll-contain select-auto border-l border-[#E6E1D6]"
        style={{ touchAction: 'pan-y' }}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#E6E1D6]">
            <div onClick={onClose}>
              <BrandLogo />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-[#15283F] rounded-lg hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-[#4F46E5]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-4 space-y-5" aria-label="Mobile Navigation Links">
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Product
              </p>
              <div className="space-y-0.5">
                {PRODUCT_NAV_ITEMS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                          : 'text-[#15283F] hover:bg-[#F4F7FA]'
                      }`}
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Solutions
              </p>
              <div className="space-y-0.5">
                {SOLUTIONS_NAV_ITEMS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                          : 'text-[#15283F] hover:bg-[#F4F7FA]'
                      }`}
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Resources &amp; Company
              </p>
              <div className="space-y-0.5">
                {RESOURCES_NAV_ITEMS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                          : 'text-[#15283F] hover:bg-[#F4F7FA]'
                      }`}
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/about"
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === '/about'
                      ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                      : 'text-[#15283F] hover:bg-[#F4F7FA]'
                  }`}
                  onClick={onClose}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === '/contact'
                      ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                      : 'text-[#15283F] hover:bg-[#F4F7FA]'
                  }`}
                  onClick={onClose}
                >
                  Contact
                </Link>
              </div>
            </div>
          </nav>
        </div>

        <div className="pt-5 mt-5 border-t border-[#E6E1D6] flex flex-col gap-2.5">
          <Button
            href={APP_LOGIN_URL}
            variant="outline"
            className="w-full justify-center text-xs sm:text-sm py-2.5"
            isExternal
          >
            Log In
          </Button>
          <Button
            href={APP_SIGNUP_URL}
            variant="primary"
            className="w-full justify-center text-xs sm:text-sm py-2.5"
            isExternal
          >
            {BRAND.primaryCta}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}
