import * as THREE from 'three';
import { sampleCameraState } from '@/lib/sceneProgress';
import { AssetManager, type TexturePack } from './AssetManager';
import { setupStudioLighting, type LightingRig } from './Lighting';
import { buildEnvironment, type EnvironmentRig } from './objects/Environment';
import { buildProjectGallery, type ProjectGalleryRig } from './objects/ProjectGallery';

export interface ExperienceOptions {
  container: HTMLElement;
  reducedMotion?: boolean;
  onProgress?: (percent: number, label: string) => void;
  onReady?: () => void;
  onContextLost?: () => void;
}

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const rendererName = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
}

// Reusable scratch math objects (zero allocations per frame)
const _lookTarget = new THREE.Vector3();

export class Experience {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly isSoftwareGl: boolean;
  private readonly assets: AssetManager;
  private readonly lighting: LightingRig;
  private readonly reducedMotion: boolean;

  private textures: TexturePack | null = null;
  private env: EnvironmentRig | null = null;
  private gallery: ProjectGalleryRig | null = null;

  private targetScroll = 0;
  private currentScroll = 0;
  private pointerX = 0;
  private pointerY = 0;
  private revenueFactor = 1.0;

  private frameId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private disposed = false;
  private renderBusy = false;
  private renderDirty = false;
  private resizeObserver: ResizeObserver | null = null;

  constructor(private readonly options: ExperienceOptions) {
    this.container = options.container;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.isSoftwareGl = detectSoftwareGl();

    this.scene = new THREE.Scene();

    const width = Math.max(1, this.container.clientWidth || window.innerWidth);
    const height = Math.max(1, this.container.clientHeight || window.innerHeight);

    const initCam = sampleCameraState(0, width);
    this.camera = new THREE.PerspectiveCamera(initCam.fov, width / height, 0.1, 240);
    this.camera.position.set(initCam.pos.x, initCam.pos.y, initCam.pos.z);
    this.camera.lookAt(initCam.target.x, initCam.target.y, initCam.target.z);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(width, height, false);

    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    this.container.appendChild(this.renderer.domElement);

    this.renderer.domElement.addEventListener(
      'webglcontextlost',
      this.handleContextLost,
      false,
    );

    this.lighting = setupStudioLighting(this.scene, this.renderer, this.isSoftwareGl);
    this.assets = new AssetManager(this.renderer, options.onProgress);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
  }

  async init(): Promise<void> {
    try {
      const [textures, models] = await Promise.all([
        this.assets.loadTexturePack(),
        this.assets.loadAllModels(this.isSoftwareGl),
      ]);
      if (this.disposed) {
        textures.dispose();
        return;
      }
      this.textures = textures;
      this.env = buildEnvironment(textures, models);
      this.scene.add(this.env.group);
      this.applyCameraImmediate(this.targetScroll);
      this.renderer.render(this.scene, this.camera);

      this.gallery = await buildProjectGallery(this.assets, textures);
      if (this.disposed) return;
      this.scene.add(this.gallery.group);

      if (!this.isSoftwareGl) {
        this.renderer.compile(this.scene, this.camera);
      }

      this.applyCameraImmediate(this.targetScroll);
      this.container.setAttribute('data-experience-ready', 'true');
      this.options.onProgress?.(100, 'Ready');
      this.options.onReady?.();

      this.lastTime = performance.now();
      if (this.isSoftwareGl) {
        this.requestRender();
      } else {
        this.tick();
      }
    } catch (err) {
      console.error('Experience init error:', err);
      this.container.setAttribute('data-experience-ready', 'true');
      this.options.onReady?.();
    }
  }

  private readonly handleContextLost = (e: Event) => {
    e.preventDefault();
    this.options.onContextLost?.();
  };

  private readonly handlePointerMove = (e: PointerEvent) => {
    if (this.reducedMotion || window.innerWidth < 1024) return;
    this.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    this.pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    if (this.isSoftwareGl) {
      this.requestRender();
    }
  };

  setScrollProgress(progress: number): void {
    this.targetScroll = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
    if (this.reducedMotion) {
      this.currentScroll = this.targetScroll;
    }
    if (this.isSoftwareGl) {
      this.currentScroll = this.targetScroll;
      this.requestRender();
    }
  }

  setRevenueFactor(annualRevenue: number): void {
    // Normalize smoothly relative to default R135,000/yr
    const norm = Math.max(0.35, Math.min(2.6, annualRevenue / 135000));
    this.revenueFactor = norm;
    if (this.isSoftwareGl) {
      this.requestRender();
    }
  }

  private applyCameraImmediate(progress: number): void {
    const w = this.container.clientWidth || window.innerWidth;
    const state = sampleCameraState(progress, w);
    if (Math.abs(this.camera.fov - state.fov) > 0.1) {
      this.camera.fov = state.fov;
      this.camera.updateProjectionMatrix();
    }
    const px = this.reducedMotion ? 0 : this.pointerX * 0.45;
    const py = this.reducedMotion ? 0 : -this.pointerY * 0.25;
    this.camera.position.set(state.pos.x + px, state.pos.y + py, state.pos.z);
    _lookTarget.set(state.target.x, state.target.y, state.target.z);
    this.camera.lookAt(_lookTarget);
  }

  private updateSceneObjects(dt: number): void {
    if (!this.env) return;
    if (!this.reducedMotion) {
      this.elapsed += dt;
    }
    const t = this.elapsed;

    // Gentle ambient rotation & scroll response
    this.env.radarRings.rotation.y = t * 0.08 + this.currentScroll * Math.PI;
    this.env.heroMonolith.rotation.y = t * 0.18 + this.currentScroll * 2.2;
    this.env.positionZeroRings.rotation.y = t * 0.28 + this.currentScroll * 3.5;
    this.env.positionZeroRings.rotation.z = Math.sin(t * 0.4) * 0.08;

    // CC0 models gently rotating on their pedestals
    this.env.cameraPedestalTurntable.rotation.y = t * 0.35 + this.currentScroll * 2.5;
    this.env.multimeterTurntable.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.3;
    this.env.laptopTurntable.rotation.y = 0.45 + Math.sin(t * 0.4) * 0.28;
    this.env.circuitTurntable.rotation.y = -0.4 + t * 0.25;

    // Warm rim light follows the camera depth smoothly
    this.lighting.rimWarm.position.z = this.camera.position.z - 8;

    // Dynamic revenue bars respond live to calculator input
    for (let i = 0; i < this.env.revenueBars.length; i++) {
      const bar = this.env.revenueBars[i];
      const base = 0.85 + i * 0.45;
      const targetScale = base * (0.45 + 0.55 * this.revenueFactor);
      bar.scale.y = THREE.MathUtils.damp(bar.scale.y, targetScale, 6, dt || 0.016);
    }

    // Subtle floating motion on project showcase frames
    if (this.gallery && !this.reducedMotion) {
      for (let i = 0; i < this.gallery.frames.length; i++) {
        const frame = this.gallery.frames[i];
        frame.position.y = Math.sin(t * 0.7 + i * 0.9) * 0.06;
      }
    }
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private requestRender(): void {
    if (this.disposed) return;
    if (this.renderBusy) {
      this.renderDirty = true;
      return;
    }
    this.renderBusy = true;
    this.frameId = requestAnimationFrame(() => {
      if (this.disposed) return;
      this.renderDirty = false;
      this.applyCameraImmediate(this.currentScroll);
      this.updateSceneObjects(0.016);
      this.renderer.render(this.scene, this.camera);
      const done = () => {
        this.renderBusy = false;
        if (this.renderDirty) this.requestRender();
      };
      if (this.isSoftwareGl) {
        this.afterDraw(done);
      } else {
        done();
      }
    });
  }

  private readonly tick = () => {
    if (this.disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    this.currentScroll = this.reducedMotion
      ? this.targetScroll
      : THREE.MathUtils.damp(this.currentScroll, this.targetScroll, 7.5, dt);

    this.applyCameraImmediate(this.currentScroll);
    this.updateSceneObjects(dt);
    this.renderer.render(this.scene, this.camera);

    this.frameId = requestAnimationFrame(this.tick);
  };

  private handleResize(): void {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    const camState = sampleCameraState(this.currentScroll, w);
    this.camera.fov = camState.fov;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (this.isSoftwareGl) {
      this.requestRender();
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    window.removeEventListener('pointermove', this.handlePointerMove);
    this.resizeObserver?.disconnect();
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);

    this.gallery?.dispose();
    this.env?.dispose();
    this.textures?.dispose();
    this.assets.dispose();
    this.lighting.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
