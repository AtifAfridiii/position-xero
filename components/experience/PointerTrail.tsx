'use client';

import { useEffect, useRef } from 'react';

/** Pixels of mouse travel per column, pixels between digits, digits written per second, seconds a digit lives. */
const TRAVEL = 17, PITCH = 13, WRITE = 38, LIFE = 1.1;
const INK = { dark: ['#F2F5F7', '#2EE6FF', '#FF6A1F'], light: ['#10161C', '#0A748A', '#BD4812'] };

interface Column { x: number; y: number; age: number; accent: boolean; digits: string[] }
const digit = () => (Math.random() < 0.5 ? '0' : '1');

/** Columns of 0 and 1 that drop where the mouse has passed and fade within a second. Decoration only: mouse, full motion. */
export function PointerTrail() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = canvas.closest<HTMLElement>('[data-tone]');
    const face = `600 12px ${getComputedStyle(canvas).fontFamily}`;
    let columns: Column[] = [], from: { x: number; y: number } | null = null, travel = 0, frame = 0, last = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000), ratio = window.devicePixelRatio || 1;
      last = now;
      const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ctx.font = face;
      ctx.textAlign = 'center';
      const [head, body, accent] = INK[root?.dataset.tone === 'light' ? 'light' : 'dark'];
      columns = columns.filter((c) => (c.age += dt) < LIFE + c.digits.length / WRITE);
      for (const c of columns) {
        c.digits.forEach((d, i) => {
          const age = c.age - i / WRITE, alpha = Math.min(1, (age * WRITE) / 2) * (1 - age / LIFE);
          if (alpha <= 0) return;
          if (Math.random() < 3 * dt) c.digits[i] = digit();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = i ? (c.accent ? accent : body) : head;
          ctx.fillText(d, c.x, c.y + i * PITCH + 9 * c.age);
        });
      }
      frame = columns.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect(), to = { x: e.clientX - box.left, y: e.clientY - box.top };
      const dx = to.x - (from?.x ?? to.x), dy = to.y - (from?.y ?? to.y), length = Math.hypot(dx, dy);
      from = to;
      travel += length;
      // A fast flick only marks its last stretch.
      for (let i = 0, n = Math.min(5, Math.floor(travel / TRAVEL)); i < n; i++) {
        const back = Math.min(1, ((i + Math.random()) * TRAVEL) / (length || 1));
        columns.push({
          x: Math.round(to.x - dx * back), y: Math.round(to.y - dy * back - 6 + Math.random() * 45), age: 0, accent: Math.random() < 0.15,
          digits: Array.from({ length: 5 + Math.floor(Math.random() * 6) }, digit),
        });
      }
      travel %= TRAVEL;
      if (columns.length && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full font-mono-tech" />;
}
