import * as THREE from 'three';
import { clamp01, LIGHT, projectIndex, SERVICES, WORKS } from '@/lib/sceneProgress';
import { BACKDROP, BURST, FULLSCREEN_VERT, GLASS, GLASS_VERT, GRID, LED, LED_CONTENT, LED_WALL, LIGHT_GROUND, OPENING, PANEL, SCREEN, TITLE, WORLD_VERT } from '../glsl';
import { lampsTexture, lettersTexture, servicesTexture, TITLE_ART, titleTexture, wordsTexture } from '../textures';

/**
 * The experience, rebuilt from measurements of the rendered reference (docs/final-3d-fidelity.md).
 * Units: 1 = wall radius at 1440x900. The X hangs at the origin, the camera looks down -z.
 *  - a half cylinder of LED screens behind a hairline grid
 *  - a glass X that shows the wall through itself
 *  - the XERO title behind the glass, the project screens on a helix in front of it
 *  - a flat, paper-white act that wipes in along a diagonal, with the scroll
 *  - after a flash, services panels sliding along a bent track; the last one, Cognexa, fills the screen
 */
const { damp, degToRad: rad, lerp } = THREE.MathUtils;

/** Reference fit per window shape: wall radius, and half the visible height at the X. */
const FIT = {
  aspect: [0.462, 0.75, 1.6, 1.7786],
  wall: [1.1, 0.827, 1, 1.106],
  kv: [0.992, 0.7456, 0.555, 0.538],
  stage: [1.1497, 0.8604, 0.648, 0.64],
};
/** One over the camera distance: near for the key visual, almost flat for the wipe. */
const INV = { kv: 1 / 1.42, stage: 1 / 1.565, flat: 1 / 50, services: 1 / 1.35 };
const FLAT_HALF = 0.6017;

const X = { w: 0.806, h: 0.703, depth: 0.18, bevel: 0.0108, y: -0.0243 };
const SCREEN_SIZE = { w: 0.5013, h: 0.282, bow: 0.0146 };
/** How far the pointer carries the camera round the X, in radians, and how much of that the screens and the title follow. */
const LOOK = { orbit: 0.05, ring: [0.031, 0.0423], ringShift: [0.0214, 0.0105], title: [0.0386, 0.0365] };
const RING = { r: 0.9165, grow: 0.0165, step: rad(41.2), yaw: rad(32), rise: 0.08, x: -0.012, y: 0.0042, drift: 0.385, wait: 0.57 };
/** Services panels, 16:9, in panel heights: they bend along a fixed track seen from above (x, and depth from the camera). */
const PANEL_H = 0.45, PANEL_COLS = 32;
const SLOT = { first: -0.127, w: 1.613, step: 3.379 };
const TRACK = {
  t: [-2.94, -0.94, -0.868, -0.792, -0.715, -0.633, -0.548, -0.458, -0.363, -0.258, -0.147, -0.025, 0.11, 0.259, 0.425, 0.609, 0.813, 1.035, 1.27, 1.498, 1.716, 1.94, 2.153, 2.328, 2.458, 4.458],
  x: [-2.981, -1.061, -0.991, -0.919, -0.845, -0.767, -0.686, -0.601, -0.511, -0.413, -0.308, -0.194, -0.068, 0.072, 0.227, 0.4, 0.592, 0.802, 1.026, 1.247, 1.461, 1.681, 1.892, 2.07, 2.162, 4.12],
  depth: [0.669, 1.509, 1.543, 1.582, 1.625, 1.673, 1.727, 1.787, 1.856, 1.932, 2.014, 2.111, 2.221, 2.343, 2.475, 2.618, 2.766, 2.916, 3.05, 3.137, 3.187, 3.235, 3.258, 3.225, 3.139, 1.819],
};

function table(xs: number[], ys: number[], x: number) {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1]));
  return ys[ys.length - 1];
}
const ease = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };

/** The X outline: a block with a notch in the middle of each side. */
function markShape() {
  const w = X.w / 2, h = X.h / 2;
  const top = { half: 0.302 * w, tip: 0.707 * h }, side = { half: 0.272 * h, tip: 0.696 * w };
  return new THREE.Shape([
    // The top left corner is worn: slightly in and down, as on the reference.
    [-w + 0.005, h - 0.0065], [-top.half, h], [0, top.tip], [top.half, h], [w, h], [w, side.half], [side.tip, 0], [w, -side.half],
    [w, -h], [top.half, -h], [0, -top.tip], [-top.half, -h], [-w, -h], [-w, -side.half], [-side.tip, 0], [-w, side.half],
  ].map(([x, y]) => new THREE.Vector2(x, y)));
}

type Board = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

export class XeroScene {
  private readonly trash: { dispose(): void }[] = [];
  private readonly world = new THREE.Scene();
  private readonly content = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(45, 1.6, 0.05, 6);
  private readonly flatCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  /** What the wall plays, and the scene as seen through a lens (the glass X, the burst). */
  private readonly led: THREE.WebGLRenderTarget;
  private readonly behind: THREE.WebGLRenderTarget;
  /** The whole picture, bent by the wave of the opening. */
  private readonly picture: THREE.WebGLRenderTarget;
  private readonly bent = new THREE.Scene();
  private readonly wave: THREE.ShaderMaterial;
  private opening = false;

  private readonly wall = new THREE.Group();
  private readonly mark = new THREE.Group();
  private readonly ring = new THREE.Group();
  private readonly title: Board;
  private readonly ground: Board;
  private readonly screens: Board[];
  private readonly panels: Board[];
  private readonly leds: Board;
  private readonly backdrop: Board;
  private readonly burst: Board;
  private readonly contentMat: THREE.ShaderMaterial;
  private readonly lamps: THREE.Texture[];
  private readonly wallMat: THREE.ShaderMaterial;
  private readonly gridMat: THREE.ShaderMaterial;
  private readonly glassMat: THREE.ShaderMaterial;

  private aspect = 1.6;
  private px = 1;
  private act: 'kv' | 'stage' | 'flat' | 'services' = 'kv';
  private time = 0;
  private epoch = 0;
  private epochAt = 0;
  /** The scroll clock as the services act sees it: a fifth of a second behind. */
  private late = 0;
  private slide = 0;
  private arrived = 0;
  /** True once the Cognexa page has gone dark: nothing left to draw. */
  black = false;
  private half = 0.555;
  private inv = INV.kv;
  private yaw = 0;
  private spin = 0;
  private slot = 0;
  private shown = 0;
  private words = 0;
  private works = 0;
  /** Where the mouse is, -1 to 1 from the middle of the window, and the eased version the camera follows. */
  readonly pointer = new THREE.Vector2();
  private readonly look = new THREE.Vector2();

  constructor(
    private readonly projects: THREE.Texture[],
    services: THREE.Texture[],
    private readonly lite: boolean,
  ) {
    const mat = (vertexShader: string, fragmentShader: string, uniforms: Record<string, unknown>, extra: THREE.ShaderMaterialParameters = {}) =>
      this.keep(new THREE.ShaderMaterial({
        vertexShader, fragmentShader,
        uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, { value }])),
        ...extra,
      }));
    const target = (w: number, h: number) => this.keep(new THREE.WebGLRenderTarget(w, h, { depthBuffer: false }));
    const board = (geo: THREE.BufferGeometry, m: THREE.ShaderMaterial, order: number): Board => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.renderOrder = order;
      return mesh;
    };
    this.led = target(LED.cols, LED.rows);
    this.behind = target(2, 2);
    this.picture = this.keep(new THREE.WebGLRenderTarget(2, 2));
    const blend = { transparent: true, depthWrite: false };
    const full = this.keep(new THREE.PlaneGeometry(2, 2));

    // What the LEDs show
    this.contentMat = mat(FULLSCREEN_VERT, LED_CONTENT, {
      uEpoch: 0, uPhase: 1, uWords: 0, uWorks: 0, uSwap: 1,
      tLetters: this.keep(lettersTexture()), tWords: this.keep(wordsTexture()), tBefore: projects[0], tProject: projects[0],
    }, { depthTest: false, depthWrite: false });
    const programme = board(full, this.contentMat, 0);
    programme.frustumCulled = false;
    this.content.add(programme);
    this.wave = mat(FULLSCREEN_VERT, OPENING, { tScene: this.picture.texture, uWave: new THREE.Vector4(), uAspect: 1 }, { depthTest: false, depthWrite: false });
    const drop = board(full, this.wave, 0);
    drop.frustumCulled = false;
    this.bent.add(drop);

    // Wall: LEDs just behind the grid. Built at radius 1; the group is scaled to the window.
    const cylinder = (r: number) =>
      this.keep(new THREE.CylinderGeometry(r, r, 3.2, 128, 1, true, rad(180 - 91.43), rad(182.86)));
    this.wallMat = mat(WORLD_VERT, LED_WALL, { tLed: this.led.texture, uDots: 1 }, { side: THREE.BackSide, depthWrite: false });
    this.gridMat = mat(WORLD_VERT, GRID, {
      uTime: 0, uLine: 0, uMark: 0, uArm: 5, uCut: 91.5, uPx: 1, uCell: new THREE.Vector4(), uStep: new THREE.Vector4(),
    }, { side: THREE.BackSide, ...blend });
    const near = cylinder(1), grid = board(near, this.gridMat, 1);
    this.leds = board(cylinder(1.03), this.wallMat, 0);
    this.lamps = services.map((_, i) => this.keep(lampsTexture(i, LED.halfH)));
    this.backdrop = board(near, mat(WORLD_VERT, BACKDROP, {
      tLamps: this.lamps[0], tWord: this.keep(servicesTexture()), uGrow: 0, uWord: 0, uSlide: 0, uTaper: 0,
    }, { side: THREE.BackSide, depthWrite: false }), 0);
    this.wall.add(this.leds, this.backdrop, grid);

    this.title = board(
      this.keep(new THREE.PlaneGeometry(1, 1)),
      mat(WORLD_VERT, TITLE, {
        tMap: this.keep(titleTexture()), uOpacity: 0, uAspect: 1, uRect: new THREE.Vector4(),
      }, blend), 2,
    );

    // Glass X
    const geo = this.keep(new THREE.ExtrudeGeometry(markShape(), {
      depth: X.depth - X.bevel * 2, bevelEnabled: true, bevelThickness: X.bevel, bevelSize: X.bevel, bevelOffset: -X.bevel, bevelSegments: 2, curveSegments: 1,
    }));
    geo.center();
    this.glassMat = mat(GLASS_VERT, GLASS, { tBg: this.behind.texture, uRes: new THREE.Vector2(1, 1), uCam: this.camera.position, uRow: 3, uClear: 0, uFrost: 0.5 }, {
      defines: { SAMPLES: lite ? 4 : 10 },
    });
    this.mark.add(board(geo, this.glassMat, 3));
    this.mark.position.y = X.y;

    // Project screens: 16:9, bowed slightly away at the sides
    const sheet = this.keep(new THREE.PlaneGeometry(SCREEN_SIZE.w, SCREEN_SIZE.h, 24, 1));
    const pos = sheet.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, -SCREEN_SIZE.bow * (pos.getX(i) / (SCREEN_SIZE.w / 2)) ** 2);
    this.screens = projects.map((tMap) =>
      board(sheet, mat(WORLD_VERT, SCREEN, { tMap, uOpacity: 0, uTurn: 0, uAspect: SCREEN_SIZE.w / SCREEN_SIZE.h }, blend), 5));

    // Services panels: update() bends them, so each has its own sheet.
    this.panels = services.map((tMap) => {
      const m = board(this.keep(new THREE.PlaneGeometry(1, 1, PANEL_COLS, 1)), mat(WORLD_VERT, PANEL, { tMap, uOpacity: 1, uFlat: 0, uFade: 1 }, blend), 5);
      m.frustumCulled = false;
      return m;
    });

    this.ground = board(full, mat(FULLSCREEN_VERT, LIGHT_GROUND, {
      uRes: new THREE.Vector2(1, 1), uPx: 1, uEdge: 1.1, uDrift: 0, uTime: 0, uZoom: 1, uWhite: 0, uSmear: 0,
    }, { ...blend, depthTest: false }), 9);
    this.ground.frustumCulled = false;

    // The lens folds the view over its own edges.
    this.behind.texture.wrapS = this.behind.texture.wrapT = THREE.MirroredRepeatWrapping;
    this.burst = board(full, mat(FULLSCREEN_VERT, BURST, {
      tBg: this.behind.texture, uRes: this.glassMat.uniforms.uRes.value, uFold: 0, uGain: 0, uHaze: 0, uTint: 0,
    }, { ...blend, depthTest: false, blending: THREE.AdditiveBlending }), 9);
    this.burst.frustumCulled = false;

    this.world.background = new THREE.Color(0x000000);
    this.ring.add(...this.screens);
    this.world.add(this.wall, this.title, this.mark, this.ring, ...this.panels, this.ground, this.burst);
    // Layer 1 is what can be seen through a lens.
    for (const m of [this.leds, this.backdrop, grid, this.title, ...this.panels]) m.layers.enable(1);
  }

  private keep<T extends { dispose(): void }>(x: T): T {
    this.trash.push(x);
    return x;
  }

  resize(w: number, h: number, ratio: number) {
    this.aspect = this.camera.aspect = w / h;
    this.px = ratio;
    this.wall.scale.setScalar(this.aspect > 1.7786 ? 0.622 * this.aspect : table(FIT.aspect, FIT.wall, this.aspect));
    const W = Math.floor(w * ratio), H = Math.floor(h * ratio), k = this.lite ? 0.25 : 0.5;
    this.behind.setSize(Math.max(2, Math.round(W * k)), Math.max(2, Math.round(H * k)));
    this.picture.setSize(W, H);
    this.wave.uniforms.uAspect.value = this.aspect;
    this.glassMat.uniforms.uRes.value.set(W, H);
    this.ground.material.uniforms.uRes.value.set(W, H);
    this.ground.material.uniforms.uPx.value = ratio;
  }

  /** v = scroll clock, dt = seconds (0 = jump straight to rest), intro = seconds since start, still = reduced motion. */
  update(v: number, dt: number, intro: number, still: boolean) {
    const s = this.late = still || dt === 0 ? v : damp(this.late, v, 4.5, dt);
    const act = s >= LIGHT.off - 0.05 ? 'services' : s >= LIGHT.on ? 'flat' : v >= 0 ? 'stage' : 'kv';
    // The change into and out of the services act is a hard cut.
    const cut = still || dt === 0 || (act === 'services') !== (this.act === 'services');
    this.act = act;
    if (!still) this.time += dt;
    const t = this.time;
    const go = (from: number, to: number, speed: number) => (cut ? to : damp(from, to, speed, dt));
    const step = (x: number, on: boolean, secs: number) => (cut ? Number(on) : clamp01(x + (on ? dt : -dt) / secs));

    // Camera. On the way to the light act it backs off with the scroll while the lens narrows, until the view is flat.
    const deep = act === 'services', stageHalf = table(FIT.aspect, FIT.stage, this.aspect);
    this.half = go(this.half, act === 'kv' ? table(FIT.aspect, FIT.kv, this.aspect) : deep ? stageHalf * 0.955 : stageHalf, 5);
    this.inv = go(this.inv, act === 'kv' ? INV.kv : deep ? INV.services : INV.stage, 5);
    const flat = deep ? 0 : clamp01((s - 9.74) / 0.59) ** 1.6;
    const D = 1 / lerp(this.inv, INV.flat, flat), cam = this.camera;
    // The opening starts a little closer; its wave is done once the corners of the window have settled.
    const zoom = still ? 1 : 1 + 0.33 * Math.exp(-((intro / 1.25) ** 2)), ran = 0.015 + 0.7 * intro;
    const running = !still && ran < 0.5 * Math.hypot(this.aspect, 1) + 0.4;
    if (this.opening && !running) this.picture.dispose();
    this.opening = running;
    this.wave.uniforms.uWave.value.set(ran, lerp(0.12, 0.17, clamp01((intro - 0.33) / 0.12)), 0.15 * (1 - Math.exp(-intro / 0.08)), 1.25 * intro);
    const tan = lerp(this.half, FLAT_HALF, flat) / D / zoom;
    // The camera leans round the X after the mouse; not in the services act.
    if (deep || still) this.look.set(0, 0);
    else this.look.set(damp(this.look.x, this.pointer.x, 2.4, dt), damp(this.look.y, this.pointer.y, 2.4, dt));
    const { x: lx, y: ly } = this.look;
    cam.rotation.set(-LOOK.orbit * ly, LOOK.orbit * lx, 0, 'YXZ');
    cam.position.set(0, 0, D).applyEuler(cam.rotation);
    this.ring.rotation.set(-LOOK.ring[1] * ly, LOOK.ring[0] * lx, 0, 'YXZ');
    this.ring.position.set(LOOK.ringShift[0] * lx, LOOK.ringShift[1] * ly, 0);
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(tan));
    cam.near = Math.max(0.05, D - 1.5);
    cam.far = D + 2.5;
    cam.updateProjectionMatrix();

    // Light act: the edge of the page rises from the bottom left corner to the top right one.
    const paper = act === 'flat' && s > LIGHT.full;
    const g = this.ground.material.uniforms;
    this.ground.visible = act === 'flat';
    g.uEdge.value = 1 - 1.283 * (s - LIGHT.on);
    g.uDrift.value = 0.1183 + 0.0205 * (v - 11.3);
    g.uTime.value = t;
    g.uZoom.value = 1 + 2.95 * Math.max(0, s - 17.8);
    g.uWhite.value = ease((s - 18.75) / 0.15);
    g.uSmear.value = still ? 0 : (s - 18.79) / 0.25;
    this.wall.visible = !paper;

    // LED programme
    if (t - this.epochAt > 1.8) {
      this.epochAt = t;
      this.epoch++;
    }
    this.words = go(this.words, v >= 0.46 && v < 2.8 ? 1 : 0, 6);
    this.works = go(this.works, v >= WORKS.in && v < WORKS.out ? 1 : 0, 5);
    const n = this.screens.length, index = projectIndex(v, n);
    const c = this.contentMat.uniforms;
    c.uEpoch.value = this.epoch;
    c.uPhase.value = still ? 0.3 : clamp01((t - this.epochAt) / 1.8);
    c.uWords.value = this.words < 0.01 ? 0 : this.words;
    c.uWorks.value = this.works < 0.01 ? 0 : this.works;
    this.glassMat.uniforms.uClear.value = go(this.glassMat.uniforms.uClear.value, act === 'kv' ? 0 : 1, 6);
    if (c.tProject.value !== this.projects[index]) {
      c.tBefore.value = c.tProject.value;
      c.tProject.value = this.projects[index];
      c.uSwap.value = 0;
    }
    c.uSwap.value = step(c.uSwap.value, true, 0.6);
    const grid = this.gridMat.uniforms;
    grid.uTime.value = t;
    grid.uLine.value = deep ? 0.14 : 0.095;
    grid.uMark.value = deep ? 0.42 : 0.36;
    grid.uArm.value = deep ? 4.5 : 5;
    grid.uCut.value = deep ? 88.2 : 91.5;
    if (deep) {
      grid.uCell.value.set(2.35, 0.05933, 0.5, -(0.0103 + 0.009 * (s - 21.3)) / 0.05933);
      grid.uStep.value.set(19.35, 0.328, 0, 0.073);
    } else {
      grid.uCell.value.set(2.857143, 0.0481, 0, 0);
      grid.uStep.value.set(20, 0.3367, 0, 0);
    }
    this.leds.visible = !deep;
    this.backdrop.visible = deep;
    this.glassMat.uniforms.uFrost.value = still ? 0.5 : 0.55 + 0.45 * Math.cos((2 * Math.PI * t) / 13);
    // LED pitch on screen at the middle of the wall, in device pixels.
    const R = this.wall.scale.y * 1.03;
    this.glassMat.uniforms.uRow.value = ((2 * LED.halfH * this.wall.scale.y) / LED.rows) * (this.glassMat.uniforms.uRes.value.y / (2 * tan * (D + R)));
    this.wall.position.y = deep ? 0 : -0.0034 * Math.max(0, v);

    // Title, only over the key visual
    const title = this.title.material.uniforms;
    title.uOpacity.value = go(title.uOpacity.value, act === 'kv' ? 1 : 0, 16);
    this.title.visible = title.uOpacity.value > 0.01;
    const back = 0.35, tall = 2 * (D + back) * tan;
    this.title.position.set(LOOK.title[0] * lx, LOOK.title[1] * ly, -back);
    this.title.scale.set(tall * this.aspect, tall, 1);
    const across = (0.3325 * this.aspect * zoom) / (TITLE_ART.letters / TITLE_ART.w);
    title.uAspect.value = this.aspect;
    title.uRect.value.set(0, 0.0734 / (2 * (D + back) * tan), across, (across * TITLE_ART.h) / TITLE_ART.w);

    // X: turns by itself from the hero to the last project, otherwise swings round to face the camera.
    const home = Math.round(this.yaw / (2 * Math.PI)) * 2 * Math.PI;
    this.spin = damp(this.spin, act === 'stage' ? rad(-30) : (home - this.yaw) * (act === 'kv' ? 3 : 1.1), 5, dt);
    this.yaw = still ? (act === 'stage' ? rad(-28) : 0) : cut ? home : this.yaw + this.spin * dt;
    this.mark.rotation.y = this.yaw;
    this.mark.visible = !deep && !paper;

    // Project screens ride a helix around the X. Each creeps along during its beat, then the ring moves on by one.
    // The first one waits faintly at the right, the last one leaves to the left.
    const near = projectIndex(s, n), away = s < WORKS.in ? -1 : s >= WORKS.out ? 1 : 0;
    this.slot = go(this.slot, near + RING.wait * away + RING.drift * (s - WORKS.in - (near + 0.55) * WORKS.beat), 4.5);
    this.shown = go(this.shown, away < 0 ? 1.05 * clamp01(s - WORKS.in + 0.25) : 1 - away, away > 0 ? 5 : 8);
    this.screens.forEach((m, i) => {
      const o = i - this.slot, r = RING.r + RING.grow * Math.abs(o);
      m.visible = this.shown > 0.01 && Math.abs(o) < 1.9;
      m.position.set(RING.x + r * Math.sin(RING.step * o), RING.y - RING.rise * o, r * Math.cos(RING.step * o));
      m.rotation.y = RING.yaw * o;
      m.material.uniforms.uOpacity.value = this.shown * clamp01(2.4 - Math.abs(o));
      m.material.uniforms.uTurn.value = o;
    });

    this.updateServices(s, t, tan, cut, still, dt);
  }

  /** Everything after the flash. s = scroll clock with its lag, tan = half the view height at distance 1. */
  private updateServices(s: number, t: number, tan: number, cut: boolean, still: boolean, dt: number) {
    const on = this.act === 'services';
    this.black = on && s > SERVICES.dark;
    this.burst.visible = on && !still && s < 19.45;
    this.panels.forEach((m) => { m.visible = on && !this.black; });
    if (!on) {
      this.arrived = t;
      return;
    }

    // Arrival: white falls through yellow and green while the lens relaxes, and SERVICES slides past.
    const b = this.burst.material.uniforms;
    b.uFold.value = 2.7 * Math.exp(-((Math.max(0, s - 19.247) / 0.075) ** 2));
    b.uGain.value = 4.1 * Math.exp(-17 * (s - 19.263)) * ease((19.45 - s) / 0.07);
    b.uHaze.value = 3.2 * clamp01((19.257 - s) / 0.07) ** 1.4;
    b.uTint.value = clamp01((19.332 - s) / 0.085);
    const w = this.backdrop.material.uniforms;
    w.uWord.value = still ? 0 : 0.522 * THREE.MathUtils.clamp(19.812 - s, 0, 0.62);
    w.uSlide.value = 20 + 5 * (t - this.arrived);
    w.uTaper.value = 0.0113 * THREE.MathUtils.clamp(s - 19.41, 0, 0.4);

    // The lights on the wall change with the panel, at once, together with the copy (which does not trail the scroll).
    const at = s >= SERVICES.page - 0.05 ? 2 : s >= SERVICES.second - 0.05 ? 1 : 0;
    w.tLamps.value = this.lamps[at];
    w.uGrow.value = 0.42 * Math.max(0, s - SERVICES.page);

    // Panels creep along the track with the scroll and move on one slot per beat.
    const slot = SLOT.step * at + 0.85 * Math.max(0, s - [20.289, 21.859, 23.45][at]);
    this.slide = cut ? slot : damp(this.slide, slot, 4.8, dt);
    // The first one swings in from the side, the last one flattens until it covers the screen.
    const swing = 3.5 * Math.max(0, 19.827 - s), pivot = Math.min(1.02, 0.56 + 1.5 * (s - 19.347));
    const fill = 1 - (1 - clamp01((s - SERVICES.page) / 1.3)) ** 2.2, close = Math.min(1, 1.7778 / this.aspect) / (2 * tan);
    this.panels.forEach((m, i) => {
      const left = SLOT.first + SLOT.step * i - this.slide, flat = i === 2 ? fill : 0;
      m.visible &&= left > -2.9 && left < 3.4;
      if (!m.visible) return;
      const pos = m.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let j = 0; j <= PANEL_COLS; j++) {
        const k = j / PANEL_COLS, x = lerp(table(TRACK.t, TRACK.x, left + SLOT.w * k), (k - 0.5) * 1.7778, flat);
        const depth = lerp(table(TRACK.x, TRACK.depth, x), close, flat) + (i ? 0 : swing * (pivot - k));
        for (const row of [0, 1]) pos.setXYZ(row * (PANEL_COLS + 1) + j, x * PANEL_H, (0.5 - row) * PANEL_H, 1 / this.inv - depth * PANEL_H);
      }
      pos.needsUpdate = true;
      const p = m.material.uniforms;
      p.uOpacity.value = i || still ? 1 : clamp01(1 - (19.637 - s) * 1.63);
      p.uFlat.value = flat;
      p.uFade.value = 1 - clamp01((s - 25) / (SERVICES.dark - 25));
    });
  }

  render(renderer: THREE.WebGLRenderer) {
    if (this.black) {
      renderer.setRenderTarget(null);
      renderer.clear();
      return;
    }
    if (this.wall.visible) {
      if (this.leds.visible) {
        renderer.setRenderTarget(this.led);
        renderer.render(this.content, this.flatCam);
      }
      if (this.mark.visible || this.burst.visible) {
        this.wallMat.uniforms.uDots.value = 0;
        // The gain of the glass would make the grid lines and markers behind it too strong.
        const glass = this.mark.visible, { uLine, uMark } = this.gridMat.uniforms, line = uLine.value, mark = uMark.value;
        this.gridMat.uniforms.uPx.value = this.lite ? 0.8 : 1;
        if (glass) { uLine.value *= 0.6; uMark.value *= 0.2; }
        // The glass magnifies the wall by 3%, not the letters right behind it.
        this.title.scale.multiplyScalar(1 / 1.03);
        this.camera.layers.set(1);
        renderer.setRenderTarget(this.behind);
        renderer.render(this.world, this.camera);
        this.camera.layers.set(0);
        uLine.value = line;
        uMark.value = mark;
        this.title.scale.multiplyScalar(1.03);
      }
      this.wallMat.uniforms.uDots.value = 1;
      this.gridMat.uniforms.uPx.value = Math.max(1, this.px);
    }
    renderer.setRenderTarget(this.opening ? this.picture : null);
    renderer.render(this.world, this.camera);
    if (!this.opening) return;
    renderer.setRenderTarget(null);
    renderer.render(this.bent, this.flatCam);
  }

  dispose() {
    for (const x of this.trash) x.dispose();
  }
}
