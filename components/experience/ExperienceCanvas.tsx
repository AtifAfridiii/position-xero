'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Experience } from '@/three/Experience';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceCanvasProps {
  runwaySelector: string;
  revenueAnnual: number;
  onScrollProgress: (progress: number) => void;
  onLoadProgress: (percent: number, label: string) => void;
  onReady: () => void;
}

export function ExperienceCanvas({
  runwaySelector,
  revenueAnnual,
  onScrollProgress,
  onLoadProgress,
  onReady,
}: ExperienceCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const experienceRef = useRef<Experience | null>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  const callbacksRef = useRef({ onScrollProgress, onLoadProgress, onReady });
  useEffect(() => {
    callbacksRef.current = { onScrollProgress, onLoadProgress, onReady };
  }, [onScrollProgress, onLoadProgress, onReady]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Test WebGL availability gracefully before initializing Three.js
    const testCanvas = document.createElement('canvas');
    const hasGl = Boolean(
      testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'),
    );
    if (!hasGl) {
      queueMicrotask(() => {
        setWebglFailed(true);
        callbacksRef.current.onLoadProgress(100, 'Static fallback ready');
        callbacksRef.current.onReady();
      });
      return;
    }

    const exp = new Experience({
      container,
      reducedMotion,
      onProgress: (pct, label) => callbacksRef.current.onLoadProgress(pct, label),
      onReady: () => callbacksRef.current.onReady(),
      onContextLost: () => setWebglFailed(true),
    });
    experienceRef.current = exp;
    void exp.init();

    // Bind GSAP ScrollTrigger to the runway element
    const ctx = gsap.context(() => {
      const triggerEl = document.querySelector(runwaySelector);
      if (!triggerEl) return;

      ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          exp.setScrollProgress(self.progress);
          callbacksRef.current.onScrollProgress(self.progress);
        },
      });
    });

    // Ensure ScrollTrigger recalculates once fonts & images stabilize
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      exp.dispose();
      experienceRef.current = null;
    };
  }, [runwaySelector, reducedMotion]);

  // Keep 3D Revenue bars synchronized with calculator slider changes without re-mounting WebGL
  useEffect(() => {
    experienceRef.current?.setRevenueFactor(revenueAnnual);
  }, [revenueAnnual]);

  if (webglFailed) {
    return (
      <div
        data-testid="experience-fallback"
        aria-hidden="true"
        className="fixed inset-0 z-[1] bg-[#05070A]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 68% 36%, rgba(46, 230, 255, 0.14), transparent 42%), radial-gradient(circle at 26% 74%, rgba(255, 106, 31, 0.08), transparent 44%)',
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="experience-canvas"
      className="fixed inset-0 z-[1] h-full w-full pointer-events-none"
    />
  );
}
