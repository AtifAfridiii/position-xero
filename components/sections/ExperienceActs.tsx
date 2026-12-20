'use client';

import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  CORE_SERVICES,
  METHOD_STEPS,
  NEWS_ITEMS,
  POSITION_ZERO_STATEMENTS,
  PROJECTS,
} from '@/lib/constants';
import type { RevenueInputs } from '@/lib/calculator';
import { RevenueCalculator } from './RevenueCalculator';

interface ExperienceActsProps {
  calcInputs: RevenueInputs;
  onCalcChange: (next: RevenueInputs) => void;
}

export function ExperienceActs({ calcInputs, onCalcChange }: ExperienceActsProps) {
  return (
    <div id="experience-runway" className="relative z-[10]">
      {/* ── ACT 1: DEMAND (Hero + 16 km statement + Specialists) ── */}
      <section
        id="act-demand"
        aria-label="Introduction"
        className="relative flex min-h-screen flex-col justify-between px-6 pt-28 pb-24 md:px-14 md:pt-36 md:pb-24 bg-[linear-gradient(180deg,rgba(5,7,10,0.82)_0%,rgba(5,7,10,0.72)_58%,rgba(5,7,10,0.34)_100%)] lg:bg-[linear-gradient(90deg,rgba(5,7,10,0.86)_0%,rgba(5,7,10,0.52)_50%,rgba(5,7,10,0.06)_100%)]"
      >
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 bg-[#05070A]/62 p-5 sm:p-6 lg:bg-transparent lg:p-0">
            <h1 className="font-display text-[36px] font-bold leading-[1.03] tracking-[-0.025em] text-[#F2F5F7] sm:text-[52px] lg:text-[64px] text-balance">
              Web design and SEO for South African businesses
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.6] text-[#D6DDE3] md:text-[17px]">
              For South African service businesses: websites that turn visitors into
              enquiries, and SEO that gets you found on Google and in AI answers. Ads
              for leads sooner.
            </p>

            <ul
              aria-label="Core disciplines"
              className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] tracking-[0.14em] text-[#2EE6FF]"
            >
              <li>WEB DEVELOPMENT</li>
              <li aria-hidden="true" className="text-[#4E5A65]">
                ·
              </li>
              <li>SEARCH &amp; AI VISIBILITY</li>
              <li aria-hidden="true" className="text-[#4E5A65]">
                ·
              </li>
              <li>LEAD SYSTEMS</li>
            </ul>

            <p className="mt-6 max-w-lg text-[14px] leading-relaxed text-[#A3AEB8]">
              Position zero is the answer above the answers: the snippet Google reads
              out, the source ChatGPT names.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#final-cta"
                className="inline-flex items-center gap-2 bg-[#F2F5F7] px-5 py-3 text-sm font-semibold text-[#05070A] transition-colors hover:bg-[#2EE6FF]"
              >
                Your website built free: see the packages
              </a>
              <a
                href="#act-proof"
                className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] text-[#A3AEB8] transition-colors hover:text-[#F2F5F7]"
              >
                Scroll to explore
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right-column Latest News rail echoing the reference hero */}
          <aside
            aria-label="Latest news"
            className="lg:col-span-4 lg:col-start-9 border border-[rgba(242,245,247,0.12)] bg-[#05070A]/84 p-5"
          >
            <p className="font-mono-tech border-b border-[rgba(242,245,247,0.1)] pb-2.5 text-[11px] uppercase tracking-[0.16em] text-[#A3AEB8]">
              News
            </p>
            <ul className="divide-y divide-[rgba(242,245,247,0.08)]">
              {NEWS_ITEMS.map((item) => (
                <li key={item.title} className="py-3">
                  <p className="font-mono-tech text-[10px] tabular-nums tracking-[0.08em] text-[#74818C]">
                    {item.date}
                  </p>
                  <a
                    href={item.href}
                    className="mt-1 block text-[13px] leading-snug text-[#D6DDE3] transition-colors hover:text-[#2EE6FF]"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 16 km local search statement */}
      <section className="flex min-h-[78vh] items-center px-6 py-24 md:px-14">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="max-w-3xl bg-[#05070A]/76 p-6 md:p-10 border-t border-b border-[rgba(242,245,247,0.12)]">
            <p className="font-display text-2xl font-semibold leading-[1.28] tracking-[-0.015em] text-[#F2F5F7] sm:text-4xl text-balance">
              Right now, someone within 16 km of you is searching for exactly what you
              do. They’ll call whoever looks like the answer. Today that’s an ad, a map
              pin, and increasingly a sentence an AI wrote about your competitor.
            </p>
            <p className="font-mono-tech mt-8 text-[12px] tracking-[0.16em] text-[#FF6A1F]">
              POSITION ZERO IS WHERE THAT DECISION GETS MADE
            </p>
          </div>
        </div>
      </section>

      {/* Specialists introduction */}
      <section className="flex min-h-[64vh] items-center px-6 py-20 md:px-14">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="max-w-xl bg-[#05070A]/72 p-6 md:p-8">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A3AEB8]">
              Specialists in
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-[#F2F5F7] sm:text-5xl">
              Web design and SEO.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D6DDE3]">
              Websites that bring in enquiries, and search work that gets you found.
            </p>
            <a
              href="#final-cta"
              className="mt-6 inline-flex items-center gap-2 border border-[rgba(242,245,247,0.28)] px-5 py-2.5 text-sm font-medium text-[#F2F5F7] transition-colors hover:border-[#2EE6FF] hover:text-[#2EE6FF]"
            >
              See the packages
            </a>
          </div>
        </div>
      </section>

      {/* ── ACT 2: PROOF (7 Featured Projects along the 3D Z-corridor) ── */}
      <section id="act-proof" aria-label="Selected work showcase" className="py-12">
        <div className="mx-auto mb-10 max-w-[1440px] px-6 md:px-14">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#2EE6FF]">
            SELECTED WORK · 01 — 07
          </p>
        </div>

        <div className="space-y-24 md:space-y-36">
          {PROJECTS.map((project) => {
            const alignRight = project.side === 'right';
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="flex min-h-[68vh] items-center px-6 md:px-14"
              >
                <div className="mx-auto flex w-full max-w-[1440px]">
                  <div
                    className={`w-full max-w-[520px] px-6 py-7 md:px-8 md:py-8 ${
                      alignRight ? 'ml-auto px-scrim-right' : 'mr-auto px-scrim-left'
                    }`}
                  >
                    <p className="font-mono-tech flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.08em] text-[#A3AEB8]">
                      <span
                        className="font-medium tabular-nums"
                        style={{ color: project.accent }}
                      >
                        {project.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="text-[#F2F5F7]">{project.categoryLead}</span>
                      <span aria-hidden="true">—</span>
                      <span>{project.categorySpec}</span>
                    </p>

                    <h2 className="font-display mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F2F5F7] md:text-[42px]">
                      <a
                        href={project.href}
                        target={project.href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          project.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="inline-flex items-center gap-2 transition-colors hover:text-[#2EE6FF]"
                      >
                        <span>{project.name}</span>
                        {project.href.startsWith('http') && (
                          <ArrowUpRight className="h-5 w-5 text-[#74818C]" aria-hidden="true" />
                        )}
                      </a>
                    </h2>

                    <p className="mt-4 text-[15px] leading-[1.6] text-[#D6DDE3]">
                      {project.description}
                    </p>

                    <ul className="font-mono-tech mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#74818C]">
                      {project.tags.map((tag, i) => (
                        <li key={tag} className="inline-flex items-center gap-3">
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span>{tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── ACT 3: POSITION ZERO ── */}
      <section
        id="act-position-zero"
        aria-label="Position zero"
        className="flex min-h-[115vh] items-center px-6 py-28 md:px-14"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="max-w-3xl bg-[#05070A]/78 p-7 md:p-12 border-t border-b border-[rgba(242,245,247,0.14)]">
            <h2 className="font-display text-4xl font-bold tracking-[-0.025em] text-[#F2F5F7] sm:text-6xl">
              POSITION ZERO
            </h2>
            <div className="mt-10 space-y-6">
              {POSITION_ZERO_STATEMENTS.map((item) => (
                <div
                  key={item.num}
                  className="flex items-baseline gap-6 border-b border-[rgba(242,245,247,0.1)] pb-5"
                >
                  <span className="font-mono-tech text-sm tabular-nums text-[#2EE6FF]">
                    {item.num}
                  </span>
                  <p className="font-display text-2xl font-semibold tracking-tight text-[#F2F5F7] sm:text-3xl">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-[#D6DDE3]">
              Position zero is the answer above the answers. That’s where we put service
              businesses.
            </p>
          </div>
        </div>
      </section>

      {/* ── ACT 4: REVENUE CALCULATOR ── */}
      <section
        id="act-calculator"
        aria-label="Revenue calculator"
        className="flex min-h-[105vh] scroll-mt-12 items-center px-6 pt-28 pb-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-center lg:justify-start">
          <RevenueCalculator inputs={calcInputs} onChange={onCalcChange} />
        </div>
      </section>

      {/* ── ACT 5: METHOD (The First 90 Days) ── */}
      <section
        id="act-method"
        aria-label="The first 90 days"
        className="flex min-h-[115vh] items-center px-6 py-28 md:px-14"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="max-w-4xl bg-[#05070A]/80 p-7 md:p-12 border border-[rgba(242,245,247,0.12)]">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F2F5F7] sm:text-5xl">
              THE FIRST 90 DAYS
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {METHOD_STEPS.map((step) => (
                <div
                  key={step.kicker}
                  className="border-t border-[rgba(242,245,247,0.2)] pt-5"
                >
                  <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#FF6A1F]">
                    {step.kicker}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#D6DDE3]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 font-mono-tech text-[12px] tracking-[0.06em] text-[#A3AEB8]">
              Written down before you sign. No twelve-month lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* ── ACT 6: SERVICES & COGNEXA ── */}
      <section
        id="act-services"
        aria-label="Core services"
        className="px-6 py-24 md:px-14 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] space-y-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CORE_SERVICES.map((svc) => (
              <article
                key={svc.kicker}
                className="border border-[rgba(242,245,247,0.14)] bg-[#05070A]/84 p-8 md:p-11"
              >
                <p
                  className="font-mono-tech text-[11px] tracking-[0.15em]"
                  style={{ color: svc.accent }}
                >
                  {svc.kicker}
                </p>
                <h2 className="font-display mt-3 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#F2F5F7] md:text-[42px]">
                  {svc.title}
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-[#D6DDE3]">
                  {svc.body}
                </p>
                <p className="mt-6 border-t border-[rgba(242,245,247,0.1)] pt-5 text-sm font-medium text-[#F2F5F7]">
                  {svc.closing}
                </p>
              </article>
            ))}
          </div>

          <div
            id="cognexa"
            className="border border-[rgba(46,230,255,0.28)] bg-[#05070A]/88 p-8 md:p-12"
          >
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#2EE6FF]">
              Where our AI search work comes from
            </h2>
            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <a
                  href="https://www.cognexa.co.za"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display inline-flex items-center gap-2 text-4xl font-bold tracking-tight text-[#F2F5F7] transition-colors hover:text-[#2EE6FF] sm:text-5xl"
                >
                  Cognexa
                  <ArrowUpRight className="h-7 w-7 text-[#2EE6FF]" aria-hidden="true" />
                </a>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#D6DDE3]">
                  We build AI systems for a living. That’s our second company,{' '}
                  <a
                    href="https://www.cognexa.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#2EE6FF]/60 underline-offset-4 transition-colors hover:text-[#2EE6FF]"
                  >
                    cognexa.co.za
                  </a>
                  . It’s why optimising for AI search (ChatGPT, Perplexity, Google AI
                  Overviews) ships with every engagement here instead of appearing as a
                  line item.
                </p>
              </div>
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#A3AEB8]">
                AUTOMATION · AI SEARCH OPTIMISATION · CUSTOM AI BUILDS
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
