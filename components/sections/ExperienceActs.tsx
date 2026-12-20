"use client";

import { ArrowUpRight } from "lucide-react";
import {
  CORE_SERVICES,
  METHOD_STEPS,
  NEWS_ITEMS,
  POSITION_ZERO_STATEMENTS,
  PROJECTS,
} from "@/lib/constants";
import type { RevenueInputs } from "@/lib/calculator";
import { RevenueCalculator } from "./RevenueCalculator";

interface ExperienceActsProps {
  calcInputs: RevenueInputs;
  onCalcChange: (next: RevenueInputs) => void;
}

// Runway lengths follow the reference (25,030px at a 900px viewport ≈ 27.8 screens),
// so the copy lines up with the scroll-driven 3D beats in lib/sceneProgress.ts.
const pin = "sticky top-0 flex h-[100svh] w-full";
const wrap = "mx-auto w-full max-w-[1440px] px-6 md:px-[72px]";
const mono = "font-mono-tech uppercase";
// Tall blocks (calculator, method) only pin where they fit the viewport.
const pinMd = "top-0 flex min-h-[100svh] w-full md:sticky md:h-[100svh]";

export function ExperienceActs({
  calcInputs,
  onCalcChange,
}: ExperienceActsProps) {
  return (
    <div id="experience-runway" className="relative z-[10]">
      {/* ── DEMAND · key visual: XERO title, Specialists + News ── */}
      <section
        id="act-demand"
        aria-label="Introduction"
        className="relative h-[111vh]"
      >
        <div className={`${pin} items-end pb-14 md:pb-[50px]`}>
          <div
            className={`${wrap} flex flex-col gap-8 md:flex-row md:items-end md:justify-between`}
          >
            <div className="max-w-md">
              <span
                aria-hidden="true"
                className="mb-3 block h-px w-[130px] bg-[#FF6A1F]"
              />
              <p
                className={`${mono} text-[11px] tracking-[0.22em] text-[#D6DDE3]`}
              >
                Specialists in
              </p>
              <p className="font-display mt-3 text-[40px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[48px]">
                Web design{" "}
                <span className="block text-[#2EE6FF]">and SEO.</span>
              </p>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#D6DDE3]">
                Websites that bring in enquiries, and search work that gets you
                found.
              </p>
              <a
                href="#final-cta"
                className="font-mono-tech mt-6 inline-flex rounded-full bg-[#FF6A1F] px-6 py-3 text-[12px] tracking-[0.1em] text-[#05070A] md:hidden"
              >
                See the packages
              </a>
            </div>
            <p
              className={`${mono} hidden self-end pb-16 text-[11px] tracking-[0.3em] text-[#D6DDE3] lg:block`}
            >
              Scroll to explore
            </p>
            <aside
              aria-label="Latest news"
              className="hidden w-full max-w-[360px] bg-[#05070A]/80 p-4 md:block"
            >
              <p
                className={`${mono} text-[13px] font-medium tracking-[0.2em] text-[#2EE6FF]`}
              >
                News
              </p>
              <ul className="divide-y divide-[rgba(242,245,247,0.12)]">
                {NEWS_ITEMS.map((item) => (
                  <li key={item.title} className="py-2.5">
                    <p className="font-mono-tech text-[11px] tabular-nums tracking-[0.08em] text-[#A3AEB8]">
                      {item.date}
                    </p>
                    <a
                      href={item.href}
                      className="mt-1 block text-[13px] leading-snug text-[#F2F5F7] hover:text-[#2EE6FF]"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Hero copy, then the 16 km statement while WORKS drifts on the wall ── */}
      <section aria-label="What we do" className="relative h-[130vh]">
        <div className={`${pin} items-center`}>
          <div className={wrap}>
            <div data-reveal className="max-w-[520px]">
              <h1 className="font-display text-[34px] font-bold leading-[1.02] tracking-[-0.02em] text-[#F2F5F7] md:text-[63px]">
                Web design and SEO{" "}
                <span className="block text-[#2EE6FF]">
                  for South African businesses
                </span>
              </h1>
              <p className="mt-6 text-[15px] leading-[1.7] text-[#D6DDE3]">
                For South African service businesses: websites that turn
                visitors into enquiries, and SEO that gets you found on Google
                and in AI answers. Ads for leads sooner.
              </p>
              <ul
                aria-label="Core disciplines"
                className={`${mono} mt-6 flex flex-wrap gap-6 text-[10px] tracking-[0.2em] text-[#D6DDE3]`}
              >
                {[
                  ["Web development", "#FF6A1F"],
                  ["Search & AI visibility", "#2EE6FF"],
                  ["Lead systems", "#74818C"],
                ].map(([label, color]) => (
                  <li
                    key={label}
                    className="border-t pt-2.5"
                    style={{ borderColor: color }}
                  >
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] leading-[1.7] text-[#A3AEB8]">
                Position zero is the answer above the answers: the snippet
                Google reads out, the source ChatGPT names.
              </p>
              <a
                href="#final-cta"
                className="font-mono-tech mt-6 inline-flex rounded-full bg-[#FF6A1F] px-6 py-3 text-[12px] tracking-[0.14em] text-[#05070A] transition-colors hover:bg-[#F2F5F7]"
              >
                Your website built free: see the packages
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Local search" className="relative h-[130vh]">
        <div className={`${pin} items-center`}>
          <div className={wrap}>
            <div data-reveal className="max-w-[560px] bg-[#05070A]/70 py-6">
              <p className="font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.01em] md:text-[28px]">
                Right now, someone within 16 km of you is searching for exactly
                what you do. They’ll call whoever looks like the answer. Today
                that’s an ad, a map pin, and increasingly a sentence an AI wrote
                about your competitor.
              </p>
              <p
                className={`${mono} mt-6 text-[11px] tracking-[0.2em] text-[#FF6A1F]`}
              >
                Position zero is where that decision gets made
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROOF · the X mark turns once per project; one caption shows at a time ── */}
      <section id="act-proof" aria-label="Selected work" className="relative">
        <div className="sticky top-0 h-[100svh]">
          <div className={`${wrap} relative pt-[150px]`}>
            <a
              href="#act-proof"
              className={`${mono} inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#D6DDE3]`}
            >
              Selected work{" "}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                data-work
                className="px-work absolute top-[180px] max-w-[540px] bg-[#05070A]/55 py-3"
              >
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    aria-hidden="true"
                    className="h-8 w-[3px] self-center bg-[#FF6A1F]"
                  />
                  <span className="font-display text-[26px] font-semibold tracking-[-0.01em] md:text-[34px]">
                    {project.categoryLead}
                  </span>
                  <span
                    className={`${mono} text-[10px] tracking-[0.22em] text-[#A3AEB8]`}
                  >
                    {project.categorySpec}
                  </span>
                </p>
                <h2 className="font-display mt-3 text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] md:text-[40px]">
                  {project.href.startsWith("http") ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#2EE6FF]"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#D6DDE3]">
                  {project.description}
                </p>
                <ul className="font-mono-tech mt-4 flex flex-wrap gap-2 text-[12px] text-[#D6DDE3]">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-[3px] border border-[rgba(242,245,247,0.35)] px-2.5 py-1"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        {/* Scroll length: one beat per project (spacers drive the active caption) */}
        {PROJECTS.map((project) => (
          <div key={project.id} data-work-beat className="h-[90vh]" />
        ))}
        <div aria-hidden="true" className="h-[40vh]" />
      </section>

      {/* ── POSITION ZERO · light grid ── */}
      <section
        id="act-position-zero"
        aria-label="Position zero"
        className="relative h-[310vh] text-[#10161C]"
      >
        <div className={`${pin} items-start pt-[130px]`}>
          <div className={wrap} data-reveal>
            <h2 className="font-display text-[44px] font-bold leading-none tracking-[-0.03em] md:text-[72px]">
              POSITION ZERO
            </h2>
            <ol className="mt-16 max-w-[470px]">
              {POSITION_ZERO_STATEMENTS.map((item) => (
                <li key={item.num} className="flex items-baseline gap-5">
                  <span className="font-mono-tech w-4 text-[11px] tracking-[0.1em] text-[#FF6A1F]">
                    {item.num}
                  </span>
                  <p className="font-display flex-1 border-t border-[rgba(16,22,28,0.2)] py-4 text-[22px] font-semibold tracking-[-0.01em] md:text-[28px]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-[380px] text-[14px] leading-[1.6] text-[#1A2129]">
              Position zero is the answer above the answers. That’s where we put
              service businesses.
            </p>
          </div>
        </div>
      </section>

      {/* ── CALCULATOR ── */}
      <section
        id="act-calculator"
        aria-label="Revenue calculator"
        className="relative h-[260vh] text-[#10161C]"
      >
        <div
          className={`${pinMd} items-center justify-center pt-28 pb-24`}
        >
          <RevenueCalculator inputs={calcInputs} onChange={onCalcChange} />
        </div>
      </section>

      {/* ── METHOD · the first 90 days ── */}
      <section
        id="act-method"
        aria-label="The first 90 days"
        className="relative h-[330vh] text-[#10161C]"
      >
        <div className={`${pinMd} items-start pt-[130px]`}>
          <div className={wrap} data-reveal>
            <h2 className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] md:text-[72px]">
              THE FIRST 90 DAYS
            </h2>
            <div className="mt-16 grid max-w-[1100px] grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {METHOD_STEPS.map((step) => (
                <div key={step.kicker}>
                  <p className="font-mono-tech border-b border-[rgba(16,22,28,0.25)] pb-3 text-[11px] font-medium tracking-[0.2em] text-[#FF6A1F]">
                    {step.kicker}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.75]">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-14 text-[14px]">
              Written down before you sign. No twelve-month lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="act-services"
        aria-label="Core services"
        className="relative"
      >
        <div aria-hidden="true" className="h-[100vh]" />
        {CORE_SERVICES.map((svc) => (
          <article key={svc.kicker} className="h-[225vh]">
            <div className={`${pin} items-end pb-36`}>
              <div className={wrap}>
                <div data-reveal className="max-w-[640px]">
                  <p
                    className={`${mono} border-l-2 pl-3 text-[11px] tracking-[0.22em] text-[#A3AEB8]`}
                    style={{ borderColor: svc.accent }}
                  >
                    {svc.kicker}
                  </p>
                  <h2 className="font-display mt-5 text-[34px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[43px]">
                    {svc.title}
                  </h2>
                  <p className="mt-6 text-[15px] leading-[1.75] text-[#D6DDE3]">
                    {svc.body}
                  </p>
                  <p className="font-mono-tech mt-6 max-w-[330px] text-[11px] leading-[1.8] tracking-[0.2em] text-[#74818C]">
                    {svc.closing}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Cognexa */}
        <div id="cognexa" className="h-[190vh]">
          <div className={`${pin} items-center`}>
            <div className={wrap} data-reveal>
              <h2
                className={`${mono} text-[11px] tracking-[0.24em] text-[#2EE6FF]`}
              >
                Where our AI search work comes from
              </h2>
              <a
                href="https://www.cognexa.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display mt-4 inline-flex items-center gap-2 text-[48px] font-bold tracking-[-0.02em] text-[#2EE6FF] md:text-[72px]"
              >
                Cognexa
              </a>
              <p className="mt-5 max-w-[620px] text-[16px] leading-[1.7] text-[#D6DDE3]">
                We build AI systems for a living. That’s our second company,{" "}
                <a
                  href="https://www.cognexa.co.za"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#2EE6FF]"
                >
                  cognexa.co.za
                </a>
                . It’s why optimising for AI search (ChatGPT, Perplexity, Google
                AI Overviews) ships with every engagement here instead of
                appearing as a line item.
              </p>
              <ul
                className={`${mono} mt-6 flex flex-wrap gap-6 text-[11px] tracking-[0.2em] text-[#A3AEB8]`}
              >
                <li>Automation</li>
                <li>AI search optimisation</li>
                <li>Custom AI builds</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
