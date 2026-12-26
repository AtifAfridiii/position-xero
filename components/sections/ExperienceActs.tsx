"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CORE_SERVICES,
  METHOD_STEPS,
  NEWS_ITEMS,
  POSITION_ZERO_STATEMENTS,
  PROJECTS,
} from "@/lib/constants";
import type { RevenueInputs } from "@/lib/calculator";
import { layerOpacity, type LayerId } from "@/lib/sceneProgress";
import { RevenueCalculator } from "./RevenueCalculator";

interface ExperienceActsProps {
  calcInputs: RevenueInputs;
  onCalcChange: (next: RevenueInputs) => void;
}

const mono = "font-mono-tech uppercase";

/** One screen-high copy layer of the pinned stage. ExperienceShell drives --o from the scroll clock. */
function Layer({ id, label, className = "", children }: { id: LayerId; label: string; className?: string; children: ReactNode }) {
  return (
    <section
      data-layer={id}
      aria-label={label}
      className={`px-layer ${className}`}
      style={{ "--o": layerOpacity(id, -1) } as CSSProperties}
    >
      {children}
    </section>
  );
}

/** Caption text split into characters for the change glitch; screen readers get the plain text. */
function GlitchText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").flatMap((word, w) => [
          w ? " " : null,
          <span key={w} className="inline-block whitespace-nowrap">
            {[...word].map((c, i) => (
              <span key={i} data-char className="inline-block">
                {c}
              </span>
            ))}
          </span>,
        ])}
      </span>
    </>
  );
}

/** Light-act title: one line of type that spans the column, drawn as an outline, then filled. */
function DrawnTitle({ text }: { text: string }) {
  return (
    <h2>
      <span className="sr-only">{text}</span>
      <svg aria-hidden="true" viewBox="0 0 1296 78" className="px-drawn block w-full overflow-visible">
        <text x="0" y="63.5">
          {text}
        </text>
      </svg>
    </h2>
  );
}

/** DOM order is the reading order of the reference; position comes from the layers. */
export function ExperienceActs({ calcInputs, onCalcChange }: ExperienceActsProps) {
  return (
    <>
      <Layer id="hero" label="What we do">
        <div className="px-shade absolute bottom-[14%] left-[6vw] right-[6vw] [--sb:-40px] [--st:-48px] wide:bottom-[22%] wide:left-[5vw] wide:right-auto wide:w-[580px] short:bottom-[12%] low:bottom-[11%] flat:bottom-[20px]">
          <h1 className="font-display text-[34px] font-bold leading-[1.02] tracking-[-0.02em] text-[#F2F5F7] wide:text-[min(4.4vw,68px)] low:text-[30px] tiny:text-[26px] flat:text-[26px]">
            Web design and SEO{" "}
            <span className="block text-[#2EE6FF]">for South African businesses</span>
          </h1>
          <p className="mt-[22px] max-w-[460px] text-[15px] leading-[25.5px] text-[#D6DDE3] low:mt-[14px] low:text-[14px] low:leading-[22.4px] flat:mt-[12px] flat:text-[14px] flat:leading-[21px]">
            For South African service businesses: websites that turn visitors
            into enquiries, and SEO that gets you found on Google and in AI
            answers. Ads for leads sooner.
          </p>
          <ul
            aria-label="Core disciplines"
            className={`${mono} mt-[26px] flex flex-wrap gap-x-[14px] gap-y-[10px] text-[13px] leading-[normal] tracking-[0.06em] text-[#D6DDE3] wide:gap-x-[26px] wide:text-[10px] wide:tracking-[0.22em] low:mt-[16px] flat:mt-[14px]`}
          >
            {[
              ["Web development", "#FF6A1F"],
              ["Search & AI visibility", "#2EE6FF"],
              ["Lead systems", "#4E5A65"],
            ].map(([label, color]) => (
              <li key={label} className="border-t pt-[10px]" style={{ borderColor: color }}>
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-[26px] max-w-[450px] text-[15px] leading-[25.5px] text-[#A3AEB8] wide:max-w-[350px] wide:text-[13px] wide:leading-[22.1px] low:mt-[16px] low:leading-[24px] tiny:hidden flat:hidden">
            Position zero is the answer above the answers: the snippet Google
            reads out, the source ChatGPT names.
          </p>
          <a
            href="#final-cta"
            className="font-mono-tech mt-[28px] inline-flex rounded-full bg-[#FF6A1F] px-[26px] py-[14px] text-[14px] leading-[normal] tracking-[0.08em] text-[#05070A] transition-colors hover:bg-[#F2F5F7] wide:text-[12px] wide:tracking-[0.16em] low:mt-[16px] flat:mt-[14px]"
          >
            Your website built free: see the packages
          </a>
        </div>
      </Layer>

      <Layer id="statement" label="Local search">
        <div className="px-shade absolute left-[6vw] right-[6vw] top-[26%] [--sb:-40px] [--st:-44px] wide:left-[5vw] wide:right-auto wide:top-[30%] wide:w-[340px] flat:bottom-[20px] flat:right-[6vw] flat:top-auto flat:w-auto">
          <div className="font-display space-y-[18px] text-[21px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#F2F5F7] wide:text-[min(2.1vw,33px)] flat:space-y-[10px] flat:text-[18px]">
            <p>
              Right now, someone within 16&nbsp;km of you is searching for
              exactly what you do.
            </p>
            <p className="text-[#D6DDE3]">They’ll call whoever looks like the answer.</p>
            <p className="text-[#D6DDE3]">
              Today that’s an ad, a map pin, and increasingly a sentence an AI
              wrote about your competitor.
            </p>
          </div>
          <p
            className={`${mono} mt-[34px] border-t border-[#2EE6FF] pt-[14px] text-[13px] leading-[1.5] tracking-[0.14em] text-[#2EE6FF] wide:text-[10px] wide:leading-[normal] wide:tracking-[0.22em] flat:mt-[18px] flat:pt-[10px]`}
          >
            Position zero is where that decision gets made
          </p>
        </div>
      </Layer>

      <Layer id="cues" label="Latest news" className="px-switch hidden wide:block flat:hidden">
        <div className="absolute bottom-[31px] right-[4vw] w-[360px] bg-[#05070A]/88 px-[16px] pb-[13px] pl-[17px] pt-[16px]">
          <p className="mb-[2px] text-[14px] font-bold uppercase leading-[normal] tracking-[0.22em] text-[#2EE6FF]">
            News
          </p>
          <ul className="divide-y divide-[rgba(242,245,247,0.12)]">
            {NEWS_ITEMS.map((item) => (
              <li key={item.title} className="py-[10px]">
                <p className="font-mono-tech text-[11px] leading-[normal] text-[#A3AEB8]">
                  {item.date}
                </p>
                <a
                  href={item.href}
                  className="mt-[4px] block text-[13px] font-medium leading-[18.2px] text-[#F2F5F7] hover:text-[#2EE6FF]"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Layer>

      <Layer id="kv" label="Introduction">
        <div className="px-shade absolute bottom-[100px] left-[6vw] max-w-[340px] [--sb:-46px] wide:bottom-[46px] wide:left-[4vw] flat:bottom-[22px] flat:left-[6vw]">
          <p
            className={`${mono} w-max border-t border-[#FF6A1F] pt-[10px] text-[13px] leading-[normal] tracking-[0.18em] text-[#D6DDE3] wide:text-[11px] wide:tracking-[0.22em]`}
          >
            Specialists in
          </p>
          <p className="font-display mt-[15.4px] whitespace-nowrap text-[36px] font-bold leading-none tracking-[-0.02em] text-[#F2F5F7] wide:text-[min(3.7vw,60px)] flat:mt-[10px] flat:text-[30px]">
            Web design <span className="block text-[#2EE6FF]">and SEO.</span>
          </p>
          <p className="mt-[16px] text-[14px] leading-[22.4px] text-[#D6DDE3] wide:text-[15px] wide:leading-[24px] flat:mt-[10px] flat:text-[14px] flat:leading-[21px]">
            Websites that bring in enquiries, and search work that gets you
            found.
          </p>
          <a
            href="#final-cta"
            className="font-mono-tech mt-[20px] inline-flex rounded-full bg-[#FF6A1F] px-[22px] py-[12.5px] text-[14px] leading-[1.3] tracking-[0.06em] text-[#05070A] wide:hidden flat:mt-[14px] flat:inline-flex"
          >
            See the packages
          </a>
        </div>
      </Layer>

      <Layer id="cues" label="Scroll cue" className="px-switch">
        <p
          className={`${mono} absolute bottom-[79px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] leading-none tracking-[0.18em] text-[#D6DDE3] wide:text-[11px] wide:tracking-[0.22em] flat:left-auto flat:right-[6vw] flat:translate-x-0`}
        >
          Scroll to explore
        </p>
        <span aria-hidden="true" className="absolute bottom-[22px] left-1/2 h-[44px] w-px bg-[#A3AEB8]/50 flat:left-auto flat:right-[calc(6vw+88px)]" />
      </Layer>

      {/* PROOF: captions share one spot, one at a time, on the same clock as the 3D screens */}
      <Layer id="works" label="Selected work" className="px-switch">
        <a
          href="#act-proof"
          className={`${mono} absolute left-[6vw] top-[calc(16%-27px)] z-10 inline-flex items-center gap-2 text-[13px] leading-none tracking-[0.16em] text-[#A3AEB8] wide:left-[5vw] wide:top-[calc(20%-28px)] wide:text-[10px] wide:tracking-[0.22em] flat:left-[6vw] flat:top-[62px]`}
        >
          Selected work{" "}
          <svg aria-hidden="true" viewBox="0 0 11 11" className="h-[11px] w-[11px] fill-none stroke-current stroke-[1.3]">
            <path d="M.8 10.2 10.2.8M2.6.8h7.6v7.6" />
          </svg>
        </a>
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            data-work
            className="px-work px-shade absolute left-[6vw] right-[6vw] top-[16%] [--sb:-36px] [--st:-40px] wide:left-[5vw] wide:right-auto wide:top-[20%] wide:w-[520px] flat:left-[6vw] flat:right-auto flat:top-[86px] flat:w-[max(300px,42vw)]"
          >
            <p className="border-l-2 border-[#FF6A1F] pl-[14px] wide:flex wide:items-baseline wide:gap-[10px] wide:whitespace-nowrap flat:block">
              <span className="font-display block text-[26px] font-bold leading-none text-[#F2F5F7] wide:text-[34px] flat:text-[20px]">
                <GlitchText text={project.categoryLead} />
              </span>
              <span
                className={`${mono} mt-[4px] block text-[13px] tracking-[0.14em] text-[#A3AEB8] wide:mt-0 wide:text-[10px] wide:tracking-[0.22em] flat:mt-[4px] flat:text-[11px] flat:tracking-[0.12em]`}
              >
                {project.categorySpec}
              </span>
            </p>
            <h2 className="font-display mt-[18px] text-[30px] font-semibold leading-none tracking-[-0.015em] text-[#F2F5F7] wide:mt-[18px] wide:text-[40px] flat:mt-[12px] flat:text-[24px]">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2EE6FF]"
              >
                <GlitchText text={project.name} />
              </a>
            </h2>
            <p className="mt-[10px] text-[14px] leading-[22.4px] tracking-[0.005em] text-[#D6DDE3] flat:mt-[8px] flat:text-[13px] flat:leading-[19px]">
              {project.description}
            </p>
            <ul className="font-mono-tech mt-[13.4px] flex flex-wrap gap-[8px] text-[13px] leading-[1.4] tracking-[0.04em] text-[#F2F5F7] wide:text-[12px] flat:mt-[10px] flat:gap-[6px] flat:text-[12px]">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-[3px] border border-[rgba(214,221,227,0.4)] px-[9.6px] py-[3px]">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Layer>

      {/* POSITION ZERO: written with the scroll while the white wipe passes */}
      <Layer id="zero" label="Position zero" className="px-blur text-[#10161C] [--blur:10px]">
        <div className="absolute left-[5vw] right-[5vw] top-[15%] flat:top-[68px]">
          <DrawnTitle text="POSITION ZERO" />
          <ol className="mt-[73.2px] flat:mt-[14px]">
            {POSITION_ZERO_STATEMENTS.map((item, i) => (
              <li
                key={item.num}
                style={{ "--at": i * 0.27 } as CSSProperties}
                className="px-row flex items-baseline [&+&]:mt-[5.5px] wide:[&+&]:mt-[calc(2.2svh-4.6px)] flat:[&+&]:mt-[4px]"
              >
                <span className="font-mono-tech w-[40px] text-[13px] font-bold leading-[1.5] tracking-[0.22em] text-[#FF6A1F] wide:w-[36.8px] wide:text-[11px]">
                  {item.num}
                </span>
                <p className="font-display border-t border-[rgba(16,22,28,0.22)] pt-[10px] text-[15px] font-bold leading-[1.5] tracking-[-0.01em] text-[#05070A] wide:text-[3.2svh] flat:pt-[7px] flat:text-[15px]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          <p
            className="px-written mt-[41px] max-w-[380px] text-[14px] leading-[1.6] tracking-[0.005em] text-[#3A454F] wide:mt-[46px] wide:text-[max(12px,1.5svh)] short:max-w-[360px] flat:mt-[14px] flat:max-w-none flat:text-[13px]"
          >
            Position zero is the answer above the answers. That’s where we put
            service businesses.
          </p>
        </div>
      </Layer>

      <Layer id="calculator" label="Revenue calculator" className="px-blur text-[#10161C]">
        <RevenueCalculator inputs={calcInputs} onChange={onCalcChange} />
      </Layer>

      <Layer id="method" label="The first 90 days" className="px-blur text-[#10161C] [--blur:10px]">
        <div className="absolute left-[5vw] right-[5vw] top-[15%] flat:top-[68px]">
          <DrawnTitle text="THE FIRST 90 DAYS" />
          <ol className="mt-[72px] grid gap-[25px] wide:grid-cols-[repeat(3,minmax(0,340px))] wide:gap-x-[40px] low:mt-[40px] low:gap-[20px] tiny:mt-[22px] tiny:gap-[13px] flat:mt-[14px] flat:grid-cols-3 flat:gap-x-[24px]">
            {METHOD_STEPS.map((step) => (
              <li key={step.kicker}>
                <h3 className="font-mono-tech border-b border-[rgba(16,22,28,0.2)] pb-[10px] text-[13px] font-semibold leading-[normal] tracking-[0.16em] text-[#FF6A1F] wide:text-[10px] wide:tracking-[0.22em] tiny:pb-[6px] flat:pb-[6px] flat:text-[12px] flat:tracking-[0.12em]">
                  {step.kicker}
                </h3>
                <p className="mt-[14px] text-[15px] leading-[26.25px] tracking-[0.005em] text-[#05070A] tiny:mt-[8px] tiny:text-[14px] tiny:leading-[21px] flat:mt-[8px] flat:text-[13px] flat:leading-[19px]">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="px-written mt-[39.6px] text-[14px] leading-[1.6] tracking-[0.005em] text-[#3A454F] wide:text-[max(12px,1.5svh)] low:mt-[28px] tiny:mt-[14px] tiny:text-[13px] flat:mt-[14px] flat:text-[13px]">
            Written down before you sign. No twelve-month lock-in.
          </p>
        </div>
      </Layer>

      {CORE_SERVICES.map((svc, i) => (
        <Layer key={svc.kicker} id={i ? "service-2" : "service-1"} label={svc.title} className="px-slide">
          <div className="px-shade absolute bottom-[12%] left-[6vw] right-[6vw] wide:bottom-[16%] wide:left-[5vw] wide:right-auto wide:w-[700px] flat:bottom-[22px] flat:left-[6vw] flat:w-[min(88vw,560px)]">
            <p
              className={`${mono} border-l-2 py-[2px] pl-[12px] text-[13px] tracking-[0.14em] text-[#D6DDE3] wide:text-[10px] wide:leading-[15px] wide:tracking-[0.22em]`}
              style={{ borderColor: svc.accent }}
            >
              {svc.kicker}
            </p>
            <h2 className="font-display mt-[22px] text-[max(40px,3vw)] font-bold leading-[1.05] tracking-[-0.02em] text-[#F2F5F7] flat:mt-[12px] flat:text-[30px]">
              {svc.title}
            </h2>
            <p className="mt-[calc(1.35vw+0.8px)] max-w-[640px] text-[max(15px,0.911vw)] leading-[1.75] tracking-[0.005em] text-[#D6DDE3] flat:mt-[8px] flat:text-[14px] flat:leading-[1.5]">
              {svc.body}
            </p>
            <p className="font-mono-tech mt-[26px] max-w-[352px] text-[13px] leading-[1.7] tracking-[0.08em] text-[#74818C] wide:text-[10px] wide:leading-[1.9] wide:tracking-[0.22em] flat:mt-[12px] flat:max-w-none flat:text-[12px] flat:leading-[1.5] flat:tracking-[0.08em]">
              {svc.closing}
            </p>
          </div>
        </Layer>
      ))}

      <Layer id="cognexa" label="Cognexa" className="px-cognexa">
        <div aria-hidden="true" className="px-frame" />
        <div className="absolute inset-x-[20px] top-1/2 -translate-y-1/2 wide:left-[calc(4vw+46px)] wide:right-[90px] flat:inset-x-[max(44px,6vw)]">
          <h2 className={`${mono} text-[13px] font-bold leading-[normal] tracking-[0.14em] text-[#2EE6FF] wide:text-[10px] wide:tracking-[0.22em]`}>
            Where our AI search work comes from
          </h2>
          <a
            href="https://www.cognexa.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display mt-[21.2px] flex w-max items-center text-[min(14vw,72px)] font-bold leading-[0.9] tracking-[-0.02em] text-[#F2F5F7] transition-colors hover:text-[#2EE6FF] wide:text-[10vw] flat:mt-[12px] flat:text-[52px]"
          >
            Cognexa
            <svg aria-hidden="true" viewBox="0 0 67 50" className="ml-[0.168em] h-[0.347em] w-[0.465em] fill-none stroke-[#2EE6FF] stroke-2">
              <path d="M11 1C4 3.5 1.2 8 1.2 15v20C1.2 42 4 46.5 11 49M56 1c7 2.5 9.8 7 9.8 14v20c0 7-2.8 11.5-9.8 14M25 37.5l18.7-20M28.7 17.5h15V32" />
            </svg>
          </a>
          <p className="mt-[22px] max-w-[40em] text-[max(14px,0.95vw)] leading-[1.75] tracking-[0.005em] text-[#D6DDE3] flat:mt-[14px] flat:max-w-[56%] flat:leading-[1.55]">
            We build AI systems for a living. That’s our second company,{" "}
            <a
              href="https://www.cognexa.co.za"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2EE6FF] underline underline-offset-[3px]"
            >
              cognexa.co.za
            </a>
            . It’s why optimising for AI search (ChatGPT, Perplexity, Google AI
            Overviews) ships with every engagement here instead of appearing as
            a line item.
          </p>
          <ul
            className={`${mono} absolute left-[64px] top-full mt-[31px] w-max text-[13px] leading-[1.9] tracking-[0.12em] text-[#74818C] wide:left-auto wide:right-0 wide:text-[10px] wide:tracking-[0.22em] flat:bottom-0 flat:left-auto flat:right-0 flat:top-auto flat:text-[11px]`}
          >
            <li>Automation</li>
            <li>AI search optimisation</li>
            <li>Custom AI builds</li>
          </ul>
        </div>
      </Layer>
    </>
  );
}
