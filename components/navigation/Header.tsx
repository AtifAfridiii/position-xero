'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_URL } from '@/lib/constants';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 -top-14 z-[10001] bg-[#F2F5F7] px-4 py-2 text-xs font-medium text-[#05070A] transition-transform focus:translate-y-18 focus:outline-none"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-[99] text-[var(--ui-fg)] transition-colors duration-300">
        <div className="mx-auto flex h-[110px] max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[120px] md:px-[50px]">
          <a
            href="#act-demand"
            aria-label="Position Xero home"
            className="font-display flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[17px] font-bold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2EE6FF]"
          >
            <span aria-hidden="true" className="text-[26px] leading-none">X</span>
            POSITION XERO
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono-tech shrink-0 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[var(--ui-muted)] transition-colors hover:text-[var(--ui-fg)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech hidden shrink-0 items-center whitespace-nowrap rounded-full bg-[#FF6A1F] px-[21px] py-[13px] text-[11px] tracking-[0.1em] text-[#05070A] transition-colors hover:bg-[#F2F5F7] sm:inline-flex"
            >
              WhatsApp us
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center md:hidden"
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
            className="font-mono-tech inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#FF6A1F] px-6 text-[12px] tracking-[0.1em] text-[#05070A]"
          >
            WhatsApp us
          </a>
        </div>
      )}
    </>
  );
}
