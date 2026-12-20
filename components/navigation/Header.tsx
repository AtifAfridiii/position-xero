'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_URL } from '@/lib/constants';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 -top-14 z-[10001] bg-[#F2F5F7] px-4 py-2 text-xs font-medium text-[#05070A] transition-transform focus:translate-y-18 focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[99] transition-colors duration-200 ${
          scrolled
            ? 'bg-[#05070A]/94 border-b border-[rgba(242,245,247,0.12)]'
            : 'bg-gradient-to-b from-[#05070A]/86 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-24 md:px-14">
          <a
            href="#act-demand"
            className="font-display whitespace-nowrap shrink-0 text-sm font-bold tracking-[0.16em] text-[#F2F5F7] transition-colors hover:text-[#2EE6FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2EE6FF]"
            aria-label="Position Xero home"
          >
            POSITION XERO
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.02em] text-[#D6DDE3] transition-colors hover:text-[#F2F5F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2EE6FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center border border-[rgba(242,245,247,0.28)] bg-[#05070A]/75 px-4 py-2 text-[12px] font-medium tracking-[0.04em] text-[#F2F5F7] transition-colors hover:border-[#2EE6FF] hover:text-[#2EE6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6FF]"
            >
              WhatsApp us
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(242,245,247,0.22)] bg-[#05070A]/80 text-[#F2F5F7] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#05070A] px-6 py-8 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F2F5F7]">
              POSITION XERO
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(242,245,247,0.22)] text-[#F2F5F7]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display border-b border-[rgba(242,245,247,0.12)] pb-3 text-2xl font-semibold tracking-tight text-[#F2F5F7] transition-colors hover:text-[#2EE6FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[48px] items-center justify-center bg-[#2EE6FF] px-6 text-sm font-semibold text-[#05070A]"
          >
            WhatsApp us
          </a>
        </div>
      )}
    </>
  );
}
