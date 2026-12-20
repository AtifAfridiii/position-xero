"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { CALCULATOR_BOUNDS, type RevenueInputs } from "@/lib/calculator";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  LIGHT_END,
  LIGHT_START,
  getActiveChapter,
  type ChapterId,
} from "@/lib/sceneProgress";
import { Header } from "./navigation/Header";
import { ChapterRail } from "./navigation/ChapterRail";
import { ExperienceLoader } from "./experience/ExperienceLoader";
import { ExperienceActs } from "./sections/ExperienceActs";
import { EditorialBand } from "./sections/EditorialBand";

const ExperienceCanvas = dynamic(
  () =>
    import("./experience/ExperienceCanvas").then((mod) => mod.ExperienceCanvas),
  { ssr: false },
);

export function ExperienceShell() {
  const [light, setLight] = useState(false);
  const [activeChapter, setActiveChapter] = useState<ChapterId>("demand");
  const [loadPercent, setLoadPercent] = useState(12);
  const [loadLabel, setLoadLabel] = useState("Initializing 3D studio...");
  const [showLoader, setShowLoader] = useState(true);
  const [inRunway, setInRunway] = useState(true);

  const [calcInputs, setCalcInputs] = useState<RevenueInputs>({
    customerValue: CALCULATOR_BOUNDS.customerValue.defaultValue,
    monthlyLeads: CALCULATOR_BOUNDS.monthlyLeads.defaultValue,
    closeRatePercent: CALCULATOR_BOUNDS.closeRatePercent.defaultValue,
  });

  // Honor ?autostart=1 to dismiss loader immediately for testing & quick access
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Safety net only: the loader normally closes on the scene's onReady.
    const delay = params.get("autostart") === "1" ? 0 : 10000;
    const timer = window.setTimeout(() => setShowLoader(false), delay);
    return () => window.clearTimeout(timer);
  }, []);

  // Copy entrances, scrubbed to scroll like the reference; skipped for reduced motion.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 40,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el.closest("section, article") ?? el,
            start: "top 75%",
            end: "top 25%",
            scrub: 0.6,
          },
        });
      });
    });
    // Works layer: the beat in the middle of the viewport picks the caption.
    const works = gsap.utils.toArray<HTMLElement>("[data-work]");
    const beats = gsap.utils
      .toArray<HTMLElement>("[data-work-beat]")
      .map((beat, i) =>
        ScrollTrigger.create({
          trigger: beat,
          start: "top center",
          end: "bottom center",
          toggleClass: { targets: works[i], className: "is-active" },
        }),
      );
    return () => {
      beats.forEach((b) => b.kill());
      mm.revert();
    };
  }, []);

  const handleScrollProgress = useCallback((p: number) => {
    setLight(p >= LIGHT_START && p < LIGHT_END);
    setActiveChapter(getActiveChapter(p).id);
    // Rail is hidden on the key visual, as in the reference.
    setInRunway(p > 0.02 && p < 0.995);
  }, []);

  const handleLoadProgress = useCallback((percent: number, label: string) => {
    setLoadPercent(percent);
    setLoadLabel(label);
  }, []);

  const handleReady = useCallback(() => {
    window.setTimeout(() => setShowLoader(false), 320);
  }, []);

  return (
    <div
      className="relative min-h-screen bg-[#05070A] text-[#F2F5F7]"
      data-chapter={activeChapter}
      data-tone={light ? "light" : "dark"}
    >
      <ExperienceLoader
        visible={showLoader}
        progress={loadPercent}
        label={loadLabel}
        onDismiss={() => setShowLoader(false)}
      />

      <ExperienceCanvas
        runwaySelector="#experience-runway"
        onScrollProgress={handleScrollProgress}
        onLoadProgress={handleLoadProgress}
        onReady={handleReady}
      />

      <Header />

      <main id="main-content">
        <ExperienceActs calcInputs={calcInputs} onCalcChange={setCalcInputs} />
        <EditorialBand />
      </main>

      <ChapterRail activeChapter={activeChapter} visible={inRunway} />
    </div>
  );
}
