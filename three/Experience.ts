import * as THREE from 'three';
import { PROJECTS, SERVICE_PANELS } from '@/lib/constants';
import { AssetManager } from './AssetManager';
import { XeroScene } from './objects/XeroScene';

export interface ExperienceOptions {
  container: HTMLElement;
  /** Scroll clock at start-up. */
  v: number;
  reducedMotion?: boolean;
  onReady?: () => void;
  onContextLost?: () => void;
}

function detectSoftwareGl(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(name);
}

/** Owns the renderer, the frame loop and the lifecycle; XeroScene owns everything that is drawn. */
export class Experience {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly assets: AssetManager;
  private readonly lite: boolean;
  private readonly still: boolean;
  private readonly observer: ResizeObserver;
  private scene: XeroScene | null = null;

  private v: number;
  private dirty = true;
  private frameId = 0;
  private last = 0;
  private intro = 0;
  private opened = false;
  private ratio: number;
  private slow = 0;
  private black = false;
  private disposed = false;

  constructor(private readonly options: ExperienceOptions) {
    this.container = options.container;
    this.v = options.v;
    this.lite = detectSoftwareGl();
    // Software rendering cannot animate: it draws a still frame whenever the scroll position changes.
    this.still = this.lite || Boolean(options.reducedMotion);
    this.ratio = this.lite ? 0.5 : Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({ antialias: !this.lite, powerPreference: 'high-performance' });
    // Shaders write display values directly.
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const canvas = this.renderer.domElement;
    canvas.style.cssText = 'display:block;width:100%;height:100%';
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    this.container.appendChild(canvas);

    this.assets = new AssetManager(this.renderer);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(this.container);
    if (!this.still) window.addEventListener('pointermove', this.onPointer, { passive: true });
  }

  async init(): Promise<void> {
    try {
      // Canvas-drawn lettering needs the display faces loaded first.
      await document.fonts.ready;
      const [faces, panels] = await Promise.all([PROJECTS, SERVICE_PANELS].map((set) => Promise.all(
        set.map((p) => this.assets.loadShowcaseImage(p.image).catch(() =>
          this.assets.createProceduralPlateTexture(p.index, p.name, p.categorySpec, p.accent))),
      )));
      if (this.disposed) return;
      this.scene = new XeroScene(faces, panels, this.lite);
      this.resize();
      this.last = performance.now();
      this.frame(this.last);
    } catch (err) {
      console.error('Experience init error:', err);
    }
    this.container.setAttribute('data-experience-ready', 'true');
    this.options.onReady?.();
  }

  /** Runs the opening. Until then the scene holds its first frame, with everything loaded and compiled. */
  start(): void {
    this.opened = true;
  }

  /** Scroll clock from the page (lib/sceneProgress.ts). */
  setV(v: number): void {
    if (Number.isFinite(v) && v !== this.v) {
      this.v = v;
      this.dirty = true;
    }
  }

  private readonly onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') this.scene?.pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
  };

  private readonly onContextLost = (e: Event) => {
    e.preventDefault();
    this.options.onContextLost?.();
  };

  private readonly frame = (now: number) => {
    if (this.disposed || !this.scene) return;
    this.frameId = requestAnimationFrame(this.frame);
    // Nothing to draw once the stage has scrolled away.
    if (this.v > 27.2) {
      this.last = now;
      return;
    }
    if (this.still) {
      if (!this.dirty) return;
      this.dirty = false;
      this.scene.update(this.v, 0, 10, true);
      this.scene.render(this.renderer);
      return;
    }
    if (this.intro && !this.opened) {
      this.last = now;
      return;
    }
    // The first frame jumps straight to the current scroll position.
    const dt = this.intro ? Math.min(0.1, Math.max(0.001, (now - this.last) / 1000)) : 0;
    this.last = now;
    this.intro += dt || 0.001;
    this.scene.update(this.v, dt, this.intro, false);
    // Under the Cognexa copy the scene is black: one such frame is enough.
    if (!(this.black && this.scene.black)) this.scene.render(this.renderer);
    this.black = this.scene.black;
    this.keepUp(dt);
  };

  /** ponytail: one-way quality drop. If frames stay slow, render fewer pixels; a reload starts fresh. */
  private keepUp(dt: number) {
    if (this.intro < 2) return;
    this.slow = dt > 0.028 ? this.slow + 1 : Math.max(0, this.slow - 2);
    if (this.slow > 45 && this.ratio > 0.7) {
      this.ratio = Math.max(0.7, this.ratio * 0.8);
      this.slow = 0;
      this.resize();
    }
  }

  private resize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h, false);
    this.scene?.resize(w, h, this.ratio);
    this.dirty = true;
    this.black = false;
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    this.observer.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLost);
    this.scene?.dispose();
    this.assets.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
