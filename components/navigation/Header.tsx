'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_URL } from '@/lib/constants';

interface HeaderProps {
  /** Slid out of view (scrolling down past the experience). */
  hidden: boolean;
  /** Slim bar with a solid background, used below the experience. */
  compact: boolean;
}

export function Header({ hidden, compact }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 -top-14 z-[10001] bg-[#F2F5F7] px-4 py-2 text-xs font-medium text-[#05070A] transition-transform focus:translate-y-18 focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`px-enter fixed inset-x-0 top-0 z-[99] border-b text-[var(--ui-fg)] transition-[transform,background-color,border-color] duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${
          hidden ? '-translate-y-full' : ''
        } ${compact ? 'border-[rgba(242,245,247,0.1)] bg-[#05070A]' : 'border-transparent'}`}
      >
        <div
          className={`flex items-center justify-between gap-8 px-[16px] wide:px-[50px] ${
            compact ? 'h-[64px] wide:h-[75px] flat:h-[56px]' : 'h-[92px] wide:h-[120px] flat:h-[60px]'
          }`}
        >
          <a
            href="#act-demand"
            aria-label="Position Xero home"
            className="font-display flex shrink-0 items-center gap-[10px] whitespace-nowrap text-[17px] font-bold leading-none tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2EE6FF]"
          >
            <svg aria-hidden="true" viewBox="0 0 22 20" className="h-[20px] w-[22px] fill-current">
              <path d="M0 0h7.2L11 6l3.8-6H22l-7 10 7 10h-7.2L11 14l-3.8 6H0l7-10z" />
            </svg>
            POSITION XERO
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-[28px] wide:flex">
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

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp us"
            className="group font-mono-tech hidden h-[40px] shrink-0 overflow-hidden rounded-full bg-[#FF6A1F] px-[21px] text-[11px] leading-[40px] tracking-[0.1em] text-[#05070A] wide:block"
          >
            {/* The label rolls up to a second copy on hover. */}
            <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-1/2 motion-reduce:transition-none">
              <span className="block">WhatsApp us</span>
              <span aria-hidden="true" className="block">
                WhatsApp us
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="-mr-[9px] flex h-[44px] w-[44px] items-center justify-center wide:hidden"
          >
            <span aria-hidden="true" className="relative block h-[8px] w-[26px]">
              <span className="absolute left-0 top-0 h-[2px] w-[22px] bg-current" />
              <span className="absolute bottom-0 right-0 h-px w-[13px] bg-current" />
            </span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}
          className="fixed inset-0 z-[110] flex flex-col justify-between gap-6 overflow-y-auto bg-[#05070A] px-6 py-8 wide:hidden flat:gap-4 flat:py-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F2F5F7]">
              POSITION XERO
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[rgba(242,245,247,0.22)] text-[#F2F5F7]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-col gap-5 flat:grid flat:grid-cols-2 flat:gap-x-8 flat:gap-y-3">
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
