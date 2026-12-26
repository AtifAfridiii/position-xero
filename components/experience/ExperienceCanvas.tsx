'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { Experience } from '@/three/Experience';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ExperienceCanvasProps {
  /** Filled with the running scene so the page's scroll clock can drive it. */
  sceneRef: RefObject<Experience | null>;
  /** Current scroll clock, for the first frame. */
  vRef: RefObject<number>;
  /** Whether the opening may run as soon as the scene is ready. */
  openedRef: RefObject<boolean>;
  onReady: () => void;
}

export function ExperienceCanvas({ sceneRef, vRef, openedRef, onReady }: ExperienceCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Test WebGL availability gracefully before initializing Three.js
    if (!document.createElement('canvas').getContext('webgl2')) {
      queueMicrotask(() => {
        setWebglFailed(true);
        onReady();
      });
      return;
    }

    const exp = new Experience({
      container,
      v: vRef.current,
      reducedMotion,
      onReady,
      onContextLost: () => setWebglFailed(true),
    });
    sceneRef.current = exp;
    if (openedRef.current) exp.start();
    void exp.init();
    return () => {
      sceneRef.current = null;
      exp.dispose();
    };
  }, [sceneRef, vRef, openedRef, reducedMotion, onReady]);

  if (webglFailed) {
    return <div data-testid="experience-fallback" aria-hidden="true" className="px-fallback absolute inset-0" />;
  }

  return <div ref={mountRef} data-testid="experience-canvas" aria-hidden="true" className="absolute inset-0" />;
}
