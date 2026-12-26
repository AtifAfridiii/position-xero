"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CALCULATOR_BOUNDS, type RevenueInputs } from "@/lib/calculator";
import {
  CHAPTERS,
  getChapter,
  LAYER_HOLD,
  layerOpacity,
  LAYERS,
  LIGHT,
  projectHold,
  projectIndex,
  SERVICES,
  snapV,
  toScroll,
  toV,
  V_END,
  WORKS,
  written,
  type ChapterId,
  type LayerId,
} from "@/lib/sceneProgress";
import type { Experience } from "@/three/Experience";
import { Header } from "./navigation/Header";
import { ChapterRail } from "./navigation/ChapterRail";
import { ExperienceLoader } from "./experience/ExperienceLoader";
import { PointerTrail } from "./experience/PointerTrail";
import { ExperienceActs } from "./sections/ExperienceActs";
import { EditorialBand } from "./sections/EditorialBand";

const ExperienceCanvas = dynamic(
  () =>
    import("./experience/ExperienceCanvas").then((mod) => mod.ExperienceCanvas),
  { ssr: false },
);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Caption change glitch (reference: letters jitter for a moment as a project caption swaps in).
 * Brief and restrained: small x offsets, skew and opacity flicker per character, then every
 * character is reset. Glyphs are never substituted, so no scrambled text can be left behind.
 */
function glitchCaption(card: HTMLElement | undefined) {
  if (!card || prefersReducedMotion()) return;
  const chars = card.querySelectorAll<HTMLElement>("[data-char]");
  gsap.killTweensOf(chars);
  gsap.set(chars, { clearProps: "transform,opacity" });
  gsap.fromTo(
    chars,
    { x: () => gsap.utils.random(-6, 6), skewX: () => gsap.utils.random(-14, 14), opacity: () => gsap.utils.random(0.2, 1) },
    {
      x: 0, skewX: 0, opacity: 1, duration: 0.32, ease: "steps(4)",
      stagger: { each: 0.012, from: "random" },
      onComplete: () => gsap.set(chars, { clearProps: "transform,opacity" }),
    },
  );
}

export function ExperienceShell() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<Experience | null>(null);
  const vRef = useRef(-1);
  const [chapter, setChapter] = useState<ChapterId>("demand");
  const [light, setLight] = useState(false);
  const [railOn, setRailOn] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [headerCompact, setHeaderCompact] = useState(false);
  // load: the plan is drawn; open: it clears while the scene opens and the copy fades in; done: the page as usual.
  const [phase, setPhase] = useState<"load" | "open" | "done">("load");
  const openedRef = useRef(false);

  const [calcInputs, setCalcInputs] = useState<RevenueInputs>({
    customerValue: CALCULATOR_BOUNDS.customerValue.defaultValue,
    monthlyLeads: CALCULATOR_BOUNDS.monthlyLeads.defaultValue,
    closeRatePercent: CALCULATOR_BOUNDS.closeRatePercent.defaultValue,
  });

  const openScene = useCallback(() => {
    openedRef.current = true;
    sceneRef.current?.start();
  }, []);
  const open = useCallback(() => setPhase((p) => (p === "load" ? "open" : p)), []);

  useEffect(() => {
    // ?autostart=1 skips the loading screen (testing, quick access).
    if (new URLSearchParams(window.location.search).get("autostart") === "1") {
      openScene();
      setPhase("done");
    }
    // Safety net only: the page normally opens on the scene's onReady.
    const timer = window.setTimeout(open, 10000);
    return () => window.clearTimeout(timer);
  }, [open, openScene]);

  useEffect(() => {
    if (phase !== "open") return;
    const timers = [window.setTimeout(openScene, 150), window.setTimeout(() => setPhase("done"), 1500)];
    return () => timers.forEach(clearTimeout);
  }, [phase, openScene]);

  // One scroll clock drives the copy layers, the chrome and the 3D scene. It lives here, not in the
  // canvas, so the page still works when WebGL is unavailable.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const runway = root?.querySelector<HTMLElement>("#experience-runway");
    const stage = root?.querySelector<HTMLElement>("#experience-stage");
    if (!root || !runway || !stage) return;
    const layers = [...root.querySelectorAll<HTMLElement>("[data-layer]")];
    const cards = [...root.querySelectorAll<HTMLElement>("[data-work]")];
    let vh = stage.offsetHeight;
    let caption = -1;
    let goingUp = false;

    const apply = (y: number, direction: number) => {
      const v = toV(y, vh);
      vRef.current = v;
      sceneRef.current?.setV(v);
      for (const el of layers) {
        const id = el.dataset.layer as LayerId, o = layerOpacity(id, v);
        el.style.setProperty("--o", String(Math.round(o * 1000) / 1000));
        el.toggleAttribute("data-on", o > 0.5);
        if (id === "zero" || id === "method") el.style.setProperty("--d", written(id, v).toFixed(3));
      }
      const next = v >= WORKS.in && v < LAYERS.works[2] ? projectIndex(v, cards.length) : -1;
      if (next !== caption) {
        cards[caption]?.classList.remove("is-active");
        cards[next]?.classList.add("is-active");
        caption = next;
        glitchCaption(cards[next]);
      }
      const now = getChapter(v);
      root.style.setProperty("--chapter-p", now.progress.toFixed(3));
      setChapter(now.id);
      setLight(v >= LIGHT.on && v < LIGHT.off);
      setRailOn(v >= 0 && v < SERVICES.bare);
      if (direction) goingUp = direction < 0;
      setHeaderHidden(v >= SERVICES.bare && !goingUp);
      setHeaderCompact(v > V_END);
    };

    const page = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => apply(self.scroll(), self.direction),
      onRefresh: (self) => {
        vh = stage.offsetHeight;
        apply(self.scroll(), 0);
      },
    });
    // The page settles on the current beat shortly after scrolling stops, like the reference.
    const snap = prefersReducedMotion()
      ? null
      : ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          snap: {
            snapTo: (p, self) => {
              const span = self ? self.end - self.start : 1;
              return toScroll(snapV(toV(p * span, vh)), vh) / span;
            },
            delay: 0.12,
            duration: { min: 0.6, max: 0.9 },
            ease: "power2.out",
            inertia: false,
          },
        });

    const jump = (v: number, behavior: ScrollBehavior) =>
      window.scrollTo({ top: Math.max(0, toScroll(v, vh)), behavior });

    // Keyboard focus inside a layer that is not on screen brings its beat on screen.
    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      const layer = el.closest<HTMLElement>("[data-layer]");
      if (!layer || el === layer) return;
      const card = cards.indexOf(el.closest<HTMLElement>("[data-work]") as HTMLElement);
      if (card >= 0) {
        if (card !== caption) jump(projectHold(card), "instant");
      } else if (!layer.hasAttribute("data-on")) {
        jump(LAYER_HOLD[layer.dataset.layer as LayerId], "instant");
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && link.hash !== "#main-content" && document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", link.hash);
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
    };
    stage.addEventListener("focusin", onFocusIn);
    root.addEventListener("click", onClick);

    return () => {
      stage.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("click", onClick);
      snap?.kill();
      page.kill();
      gsap.killTweensOf("[data-char]");
    };
  }, []);

  // However fast the scene was, the X is inked first and stands for a moment.
  const handleReady = useCallback(async () => {
    const mark = rootRef.current?.querySelector("[data-mark]");
    await Promise.allSettled(mark?.getAnimations().map((a) => a.finished) ?? []);
    window.setTimeout(open, 250);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#05070A] text-[#F2F5F7]"
      data-chapter={chapter}
      data-tone={light ? "light" : "dark"}
      data-phase={phase}
    >
      {phase !== "done" && <ExperienceLoader opening={phase === "open"} onDismiss={open} />}

      <Header hidden={headerHidden} compact={headerCompact} />

      <main id="main-content">
        <div id="experience-runway">
          {/* Link targets: native anchors land on each chapter's resting point. */}
          {[...CHAPTERS, { anchorId: "cognexa", at: LAYER_HOLD.cognexa }].map(({ anchorId, at }) => (
            <span
              key={anchorId}
              id={anchorId}
              aria-hidden="true"
              className="absolute left-0"
              style={{ top: anchorId === "act-demand" ? 0 : `calc(${at * 100}vh + 100px)` }}
            />
          ))}
          <div id="experience-stage">
            <ExperienceCanvas
              sceneRef={sceneRef}
              vRef={vRef}
              openedRef={openedRef}
              onReady={handleReady}
            />
            <PointerTrail />
            <div className="px-enter">
              <ExperienceActs calcInputs={calcInputs} onCalcChange={setCalcInputs} />
            </div>
          </div>
        </div>
        <EditorialBand />
      </main>

      <ChapterRail activeChapter={chapter} visible={railOn} />
    </div>
  );
}
