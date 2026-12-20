import * as THREE from 'three';
import {
  LIGHT_END,
  LIGHT_START,
  WORKS_END,
  WORKS_START,
  clamp01,
} from '@/lib/sceneProgress';

/**
 * Reference scene (positionxero.com/experience), rebuilt from scratch:
 *  - camera inside a large open cylinder lined with a fine grid + "+" markers
 *  - curved blue screen panels and dark ring mullions on the cylinder wall
 *  - an extruded, bevelled "X" mark with notched sides, its face acting as a
 *    screen that shows each project while it turns with scroll
 *  - a glowing "XERO" title in front of the mark on load
 *  - floating "WORKS" lettering on the wall during the work intro
 *  - a dark → light → dark grid phase for Position Zero / Calculator / Method
 */

const DARK_BG = new THREE.Color(0x05070a);
const LIGHT_BG = new THREE.Color(0xeaf5fa);
const DARK_GRID = new THREE.Color(0x8fa6c4);
const LIGHT_GRID = new THREE.Color(0x9fb3c2);

const TUNNEL_RADIUS = 16;
const MARK_SCALE = 2.3;

export interface XeroSceneRig {
  group: THREE.Group;
  /** p = runway progress 0..1, t = elapsed seconds, intro = 0..1 load intro (time-based) */
  update: (p: number, t: number, intro: number) => void;
  /** Fit the title to narrow (portrait) viewports. */
  setAspect: (aspect: number) => void;
  /** Background colour for the renderer, updated by update(). */
  background: THREE.Color;
  dispose: () => void;
}

/** next/font hashes the family name; read it from the CSS variable it sets. */
const displayFont = () =>
  (getComputedStyle(document.documentElement).getPropertyValue('--font-archivo').trim() || 'Archivo') +
  ', "Helvetica Neue", Arial, sans-serif';

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** One tile of the wall grid: hairlines every 32px, brighter "+" markers per tile. */
function gridTile() {
  const tex = canvasTexture(256, 256, (ctx) => {
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 256; i += 32) {
      ctx.beginPath(); ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i + 0.5); ctx.lineTo(256, i + 0.5); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(128, 120); ctx.lineTo(128, 136); ctx.moveTo(120, 128); ctx.lineTo(136, 128); ctx.stroke();
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

/** The X mark outline: a square with a V notch cut into the middle of each side. */
function markShape() {
  const n = 0.31; // half-width of each notch along the edge
  const d = 0.68; // how far the notch tip reaches towards the centre (1 = edge)
  const pts: Array<[number, number]> = [
    [-1, 1], [-n, 1], [0, d], [n, 1],
    [1, 1], [1, n], [d, 0], [1, -n],
    [1, -1], [n, -1], [0, -d], [-n, -1],
    [-1, -1], [-1, -n], [-d, 0], [-1, n],
  ];
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  return shape;
}

/** Hero face: deep blue screen with the same grid language as the wall. */
function heroFaceTexture() {
  return canvasTexture(512, 512, (ctx) => {
    ctx.fillStyle = '#0a14b8';
    ctx.fillRect(0, 0, 512, 512);
    const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 360);
    g.addColorStop(0, 'rgba(70,90,255,0.55)');
    g.addColorStop(1, 'rgba(0,0,40,0.6)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(160,180,255,0.35)';
    for (let i = 0; i <= 512; i += 24) {
      ctx.beginPath(); ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i + 0.5); ctx.lineTo(512, i + 0.5); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,10,0.85)';
    for (const y of [150, 360]) ctx.fillRect(0, y, 512, 10);
    for (const x of [170, 340]) ctx.fillRect(x, 0, 8, 512);
  });
}

/** Large glowing "XERO" title, drawn with the page's display face. */
function titleTexture() {
  return canvasTexture(2048, 512, (ctx) => {
    ctx.font = `700 440px ${displayFont()}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(140,170,255,0.95)';
    ctx.shadowBlur = 40;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('XERO', 1024, 270);
    ctx.shadowBlur = 0;
    ctx.fillText('XERO', 1024, 270);
  });
}

function wordTexture(word: string) {
  // Size the canvas to the word so long words (SERVICES) are not clipped.
  const font = `700 220px ${displayFont()}`;
  const probe = document.createElement('canvas').getContext('2d');
  if (probe) probe.font = font;
  const w = Math.ceil((probe?.measureText(word).width ?? 1000) + 32);
  return canvasTexture(w, 256, (ctx) => {
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(word, 16, 135);
  });
}

const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function buildXeroScene(projectTextures: THREE.Texture[], lite: boolean): XeroSceneRig {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  // ── Grid cylinder (viewed from inside) ────────────────────────────────
  const tile = track(gridTile());
  tile.repeat.set(36, 12);
  const wallMat = track(new THREE.MeshBasicMaterial({
    map: tile, color: DARK_GRID.clone(), transparent: true, opacity: 0.55,
    side: THREE.BackSide, depthWrite: false, fog: true,
  }));
  const wall = new THREE.Mesh(track(new THREE.CylinderGeometry(TUNNEL_RADIUS, TUNNEL_RADIUS, 40, lite ? 48 : 96, 1, true)), wallMat);
  group.add(wall);

  // Dark ring mullions top and bottom of the screen band
  const ringMat = track(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.9 }));
  const ringGeo = track(new THREE.TorusGeometry(TUNNEL_RADIUS - 0.4, 0.09, 6, lite ? 64 : 128));
  for (const y of [-4.6, 4.6]) {
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(ring);
  }

  // Curved blue screen panels on the wall (the reference's back "display" band)
  const panelMat = track(new THREE.MeshBasicMaterial({ color: 0x1830c8, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
  const panelCount = 14;
  const panelArc = (Math.PI * 2) / panelCount;
  const panelGeo = track(new THREE.CylinderGeometry(TUNNEL_RADIUS - 0.6, TUNNEL_RADIUS - 0.6, 8.8, 12, 1, true, 0, panelArc * 0.92));
  for (let i = 0; i < panelCount; i++) {
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.rotation.y = i * panelArc;
    group.add(panel);
  }

  // ── The X mark ─────────────────────────────────────────────────────────
  const markGeo = track(new THREE.ExtrudeGeometry(markShape(), {
    depth: 0.42, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: lite ? 1 : 3, curveSegments: 1,
  }));
  markGeo.center();
  // Cap UVs come out in shape space (-1..1); remap to 0..1 for the screen texture.
  const uv = markGeo.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + 1) / 2, (uv.getY(i) + 1) / 2);

  const heroFace: THREE.Texture = track(heroFaceTexture());
  const faceMat = track(new THREE.MeshStandardMaterial({
    map: heroFace, emissiveMap: heroFace, emissive: 0xffffff, emissiveIntensity: 0.85,
    roughness: 0.35, metalness: 0.1, transparent: true,
  }));
  const edgeMat = track(lite
    ? new THREE.MeshStandardMaterial({ color: 0x1b2230, roughness: 0.25, metalness: 0.8, transparent: true })
    : new THREE.MeshPhysicalMaterial({
      color: 0x1b2230, roughness: 0.18, metalness: 0.6, iridescence: 1, iridescenceIOR: 1.6,
      iridescenceThicknessRange: [200, 800], clearcoat: 1, transparent: true,
    }));
  const mark = new THREE.Mesh(markGeo, [faceMat, edgeMat]);
  const markPivot = new THREE.Group();
  markPivot.add(mark);
  markPivot.scale.setScalar(MARK_SCALE);
  group.add(markPivot);

  // ── XERO title ─────────────────────────────────────────────────────────
  const titleMat = track(new THREE.MeshBasicMaterial({
    map: track(titleTexture()), transparent: true, depthWrite: false, toneMapped: false,
  }));
  // Intro (ref 1d): a white mass grows from the centre with a radial swirl and resolves into the letters.
  const reveal = { value: 1 };
  titleMat.onBeforeCompile = (shader) => {
    shader.uniforms.uReveal = reveal;
    shader.fragmentShader = 'uniform float uReveal;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>',
      `vec2 c = (vMapUv - 0.5) * vec2(4.0, 1.0);
      float r = length(c);
      float ang = (1.0 - uReveal) * 7.0 * max(0.0, 1.2 - r);
      c = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * c;
      vec2 uv2 = c / vec2(4.0, 1.0) + 0.5;
      vec4 sampledDiffuseColor = texture2D(map, uv2);
      float blob = (1.0 - smoothstep(0.0, 0.9, uReveal)) * (1.0 - smoothstep(uReveal * 2.4, uReveal * 2.4 + 0.15, r));
      sampledDiffuseColor = max(sampledDiffuseColor, vec4(blob));
      sampledDiffuseColor.a *= 1.0 - smoothstep(uReveal * 2.4, uReveal * 2.4 + 0.15, r);
      diffuseColor *= sampledDiffuseColor;`,
    );
  };
  const title = new THREE.Mesh(track(new THREE.PlaneGeometry(9.6, 2.4)), titleMat);
  title.position.z = 1.4;
  group.add(title);

  // ── Floating "WORKS" lettering on the wall ─────────────────────────────
  const wordMat = track(new THREE.MeshBasicMaterial({
    map: track(wordTexture('WORKS')), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
  }));
  const worksCanvas = (wordMat.map as THREE.Texture).image as HTMLCanvasElement;
  const wordGeo = track(new THREE.PlaneGeometry(1.5 * (worksCanvas.width / 256), 1.5));
  const words: THREE.Mesh[] = [];
  const wordCount = lite ? 8 : 16;
  for (let i = 0; i < wordCount; i++) {
    const w = new THREE.Mesh(wordGeo, wordMat);
    const a = (i / wordCount) * Math.PI * 2;
    const r = TUNNEL_RADIUS - 2 - (i % 3) * 1.6;
    w.position.set(Math.sin(a) * r, ((i * 7) % 9) - 4, Math.cos(a) * r);
    w.lookAt(0, w.position.y, 0);
    w.scale.setScalar(0.7 + (i % 4) * 0.25);
    words.push(w);
    group.add(w);
  }

  // Intro outline (ref 1b/1c): the mark drawn as a hairline, then flung outward.
  const outlineGeo = track(new THREE.BufferGeometry().setFromPoints(markShape().getPoints().map((v) => new THREE.Vector3(v.x, v.y, 0))));
  const outlineMat = track(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  const outline = new THREE.LineLoop(outlineGeo, outlineMat);
  outline.position.z = 2;
  group.add(outline);

  // Project screens (ref 3b): a floating 16:9 panel right of centre, entering from the right.
  const screenMat = track(new THREE.MeshBasicMaterial({ map: projectTextures[0] ?? null, transparent: true, opacity: 0, toneMapped: false }));
  const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(4.8, 2.7)), screenMat);
  screen.rotation.y = -0.22;
  group.add(screen);

  // Services (ref 6c): huge grey SERVICES letterforms on the far wall.
  const bigWordMat = track(new THREE.MeshBasicMaterial({ map: track(wordTexture('SERVICES')), transparent: true, opacity: 0, depthWrite: false, color: 0x8a96a3 }));
  const bigTex = bigWordMat.map as THREE.Texture;
  const bigAspect = (bigTex.image as HTMLCanvasElement).width / 256;
  const bigWordGeo = track(new THREE.PlaneGeometry(10 * bigAspect, 10));
  const bigWords = [-5, 5].map((y, i) => {
    const m = new THREE.Mesh(bigWordGeo, bigWordMat);
    m.position.set(i ? -8 : 4, y, -13);
    group.add(m);
    return m;
  });

  // Dark → white (ref 5a): full-screen diagonal wipe from the bottom-left, drawn in clip space.
  const wipe = { value: 0 };
  const wipeMat = track(new THREE.ShaderMaterial({
    uniforms: { uWipe: wipe, uColor: { value: LIGHT_BG } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform float uWipe; uniform vec3 uColor; varying vec2 vUv;
      void main(){ float edge = uWipe * 1.45 - 0.05 - 0.3 * vUv.x; if (vUv.y > edge) discard; gl_FragColor = vec4(uColor, 1.0); }`,
    depthTest: false, depthWrite: false, transparent: true,
  }));
  const wipeQuad = new THREE.Mesh(track(new THREE.PlaneGeometry(2, 2)), wipeMat);
  wipeQuad.frustumCulled = false;
  wipeQuad.renderOrder = 999;
  group.add(wipeQuad);

  const background = DARK_BG.clone();
  const works = WORKS_END - WORKS_START;
  const perProject = works / Math.max(1, projectTextures.length);
  let shownScreen = -1;

  const update = (p: number, t: number, intro: number) => {
    // Light act: diagonal wipe in over the last 0.03 before LIGHT_START, hard cut out at LIGHT_END.
    const w = smooth(LIGHT_START - 0.03, LIGHT_START, p);
    wipe.value = w;
    wipeQuad.visible = w > 0 && w < 1 && p < LIGHT_END;
    const light = w >= 1 && p < LIGHT_END ? 1 : 0;
    background.copy(DARK_BG).lerp(LIGHT_BG, light);
    wallMat.color.copy(DARK_GRID).lerp(LIGHT_GRID, light);
    wallMat.opacity = 0.55 - light * 0.15;
    panelMat.opacity = 0.28 * (1 - light) * (1 - smooth(0.36, 0.4, p) * 0.6);
    ringMat.opacity = 0.9 * (1 - light);

    // Intro timeline (fractions of the 1.6 s intro): outline 0–0.3, fling 0.3–0.45, ink reveal 0.4–1.
    outline.scale.setScalar(0.55 + smooth(0.3, 0.45, intro) * 5);
    outlineMat.opacity = smooth(0, 0.15, intro) * (1 - smooth(0.38, 0.5, intro));
    outline.visible = outlineMat.opacity > 0.001;
    reveal.value = 1 - Math.pow(1 - smooth(0.4, 1, intro), 3); // ease-out, no overshoot

    // Title glows on load, gone once the hero copy arrives
    titleMat.opacity = (intro > 0.4 ? 1 : 0) * (1 - smooth(0.004, 0.025, p));
    title.visible = titleMat.opacity > 0.001;

    // WORKS lettering during the work intro
    wordMat.opacity = 0.22 * smooth(0.02, 0.06, p) * (1 - smooth(0.11, 0.135, p));
    for (const w of words) w.visible = wordMat.opacity > 0.001;

    // Mark turns with scroll through hero/WORKS (ref 2a), then idles left of the project panel.
    const inWorks = smooth(WORKS_START - 0.01, WORKS_START + 0.01, p) * (1 - smooth(WORKS_END, WORKS_END + 0.02, p));
    markPivot.rotation.y = p < WORKS_START ? p * Math.PI * 3 : WORKS_START * Math.PI * 3 + (p - WORKS_START) * 4;
    markPivot.position.x = -2.2 * inWorks;

    // Project panel: slides in from the right, holds, fades before the next one (ref 3a/3b).
    if (p >= WORKS_START && p < WORKS_END && projectTextures.length) {
      const i = Math.min(projectTextures.length - 1, Math.floor((p - WORKS_START) / perProject));
      const local = (p - WORKS_START - i * perProject) / perProject;
      if (i !== shownScreen) {
        screenMat.map = projectTextures[i];
        screenMat.needsUpdate = true;
        shownScreen = i;
      }
      const enter = 1 - Math.pow(1 - smooth(0, 0.3, local), 3);
      screen.position.set(2.4 + 7 * (1 - enter), 0.2, 2);
      screenMat.opacity = smooth(0, 0.2, local) * (1 - smooth(0.85, 1, local));
    } else {
      screenMat.opacity = 0;
    }
    screen.visible = screenMat.opacity > 0.001;
    markPivot.rotation.x = Math.sin(t * 0.5) * 0.03;
    markPivot.position.y = Math.sin(t * 0.7) * 0.06;

    // Shrink away for the light act, return larger behind the services copy
    const away = light;
    const servicesGrow = p >= LIGHT_END ? 1 : 0; // hard cut (ref 6c)
    const s = MARK_SCALE * (1 - away) * smooth(0.4, 0.7, intro);
    markPivot.position.z = -5 * servicesGrow;
    markPivot.scale.setScalar(Math.max(0.0001, s));
    markPivot.visible = s > 0.01;
    faceMat.opacity = edgeMat.opacity = 1 - away;
    faceMat.emissiveIntensity = 0.85 - servicesGrow * 0.75;
    faceMat.color.setScalar(1 - servicesGrow * 0.8);
    bigWordMat.opacity = 0.2 * servicesGrow;
    for (const m of bigWords) m.visible = bigWordMat.opacity > 0.001;

    wall.rotation.y = p * 0.8;
  };

  return {
    group,
    update,
    setAspect: (aspect) => title.scale.setScalar(Math.min(1, aspect * 1.3)),
    background,
    dispose: () => {
      for (const d of disposables) d.dispose();
      for (const tex of projectTextures) tex.dispose();
    },
  };
}
