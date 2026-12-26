/**
 * Shaders for the experience, written for this project from measurements of the rendered reference.
 * Everything works in display space (no tone mapping, no colour conversion), so a value here is the
 * value on screen. Angles are degrees around the wall, 0 = straight ahead; heights are in wall radii.
 */

/** Wall layout shared by the content pass and the wall itself. */
export const LED = {
  /** LEDs across ±90° and ±halfH: 54 per panel, 8 x 6 panels. */
  cols: 432,
  rows: 324,
  halfH: 1.157,
};

const HASH = /* glsl */ `
// Hashes without sin(): the usual fract(sin()) form shows streaks on Windows GPU drivers.
float h21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float h11(float p) { return h21(vec2(p, p * 1.7 + 3.1)); }
vec2 h22(vec2 p) { return vec2(h21(p), h21(p.yx + 57.3)); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
}`;

export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

export const WORLD_VERT = /* glsl */ `
varying vec3 vP;
varying vec2 vUv;
void main() { vP = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/** What the LED wall is playing, one texel per LED. */
export const LED_CONTENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uEpoch, uPhase, uWords, uWorks, uSwap;
uniform sampler2D tLetters, tWords, tBefore, tProject;
${HASH}

// Panels merge into bigger screens at random: returns lower-left cell (xy) and size (zw).
vec4 panelAt(vec2 a, float e) {
  vec2 lo = floor(a), big = floor(a * 0.5);
  float m = h21(big * 1.31 + e * 3.7);
  if (m < 0.26) return vec4(big * 2.0, 2.0, 2.0);
  if (m < 0.42) return vec4(big.x * 2.0, lo.y, 2.0, 1.0);
  if (m < 0.5) return vec4(lo.x, big.y * 2.0, 1.0, 2.0);
  return vec4(lo, 1.0, 1.0);
}

// One broad field of colour running green, teal, blue, violet across the whole wall.
vec3 field(vec2 a, vec4 p, float e) {
  vec2 id = p.xy + e * 5.3, f = (a - p.xy) / p.zw;
  float k = clamp(vnoise(a * vec2(0.4, 0.33) + e * 7.3) * 1.7 - 0.35, 0.0, 1.0);
  vec3 last = h11(e * 1.7) < 0.8 ? vec3(0.018, 0.022, 0.17) : vec3(0.2, 0.085, 0.03);
  vec3 c = mix(vec3(0.03, 0.2, 0.08), vec3(0.04, 0.21, 0.2), smoothstep(0.1, 0.4, k));
  c = mix(mix(c, vec3(0.025, 0.14, 0.23), smoothstep(0.45, 0.7, k)), last, smoothstep(0.8, 1.0, k));
  float lum = 0.28 + 0.85 * smoothstep(0.25, 0.85, vnoise(a * vec2(0.55, 0.5) - e * 4.1 + 20.0));
  // Panels sit at their own level, with four soft columns each and a slow falloff towards one end.
  lum *= h21(id + 0.7) < 0.12 ? 0.12 : mix(0.65, 1.1, h21(id + 9.1));
  lum *= 0.78 + 0.4 * h21(vec2(floor(a.x * 4.0), id.y));
  return 0.65 * c * lum * mix(1.0, 0.45 + 0.55 * f.y, h21(id + 7.7));
}

// Long black and white bands that flow over the panels, drawn in coarse steps.
float zebra(vec2 a, float e) {
  vec2 q = floor(a * 20.0) / 20.0;
  float ang = mix(0.2, 1.15, h11(e + 0.5)) * (h11(e + 0.2) < 0.5 ? 1.0 : -1.0);
  float wide = mix(0.5, 1.0, h11(e + 0.8));
  float w = (dot(q, vec2(cos(ang), sin(ang))) * 0.95 + vnoise(q * 0.42 + h11(e) * 40.0) * 2.6) * wide;
  return smoothstep(0.05, 0.3, sin(w * 6.2832));
}

// Bright parts of a picture, spread out.
vec3 soft(sampler2D t, vec2 q) {
  vec3 s = vec3(0.0);
  for (int i = 0; i < 25; i++) {
    vec3 c = textureLod(t, q + (vec2(mod(float(i), 5.0), floor(float(i) / 5.0)) - 2.0) * vec2(0.012, 0.021), 3.0).rgb;
    c *= c;
    s += c * c;
  }
  return s / 25.0;
}

float letters(vec2 a, float e) {
  float s = h11(e + 1.9) < 0.6 ? 2.0 : 1.0;
  vec2 q = a * s, id = floor(q), f = fract(q);
  float g = floor(h21(id + e) * 4.0);
  return texture2D(tLetters, vec2((g + 0.06 + 0.88 * f.x) / 4.0, 0.06 + 0.88 * f.y)).r;
}

// "WORKS" across two panels at a time, each in its own cut, size and place, fading along its length.
float words(vec2 a, float e) {
  // The words creep to the left all the time.
  a.x += 0.29 * (mod(e, 2.0) + uPhase);
  float row = floor(a.y), shift = h11(row * 3.1 + 25.0) * 2.0, slot = floor((a.x + shift) * 0.5);
  vec2 id = vec2(slot, row) + 40.0 + floor(e * 0.5) * 2.9;
  float k = h21(id + 3.3), cut = floor(h21(id + 1.1) * 4.0);
  vec2 mid = vec2(slot * 2.0 + 1.0 - shift, row + 0.5) + (h22(id + 8.8) - 0.5) * vec2(0.5, 0.4);
  vec2 q = (a - mid) / vec2(mix(1.25, 1.95, h21(id + 5.5)), mix(0.3, 0.46, k)) + 0.5;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return 0.0;
  float along = h21(id + 2.2) < 0.6 ? q.x : 1.0 - q.x;
  return texture2D(tWords, vec2(q.x, (cut + q.y) / 4.0)).r * mix(1.0, 0.25, along) * mix(0.55, 1.0, h21(id + 6.1));
}

void main() {
  vec2 a = (vUv - 0.5) * vec2(8.0, 6.0);
  // Light bands take every second or third turn, dim letters one in seven.
  float e = uEpoch, mode = mod(e, 7.0);
  vec4 p = panelAt(a, e);
  float side = smoothstep(4.0, 1.4, abs(a.x));
  float shade = 0.3 + 0.7 * side;

  vec3 col = field(a, p, e);
  float tile = letters(a, e) * step(0.35, h21(p.xy + e));
  if (mode == 1.0 || mode == 3.0 || mode == 6.0) {
    col = vec3(zebra(a, e) * mix(0.16, 0.39, h21(p.xy + e * 1.9)) + tile * 0.05);
  } else if (mode == 2.0) {
    col = vec3(tile * 0.14) + col * 0.3;
  } else {
    // Letter tiles sit over the colour, some lighter, some darker.
    col = h21(p.xy * 1.3 + e) < 0.7 ? col + tile * (col * 0.3 + 0.022) : col * (1.0 - 0.4 * tile);
  }
  // Every programme opens on the full wall, then panels drop out one by one.
  float leave = 0.35 + 0.95 * h21(p.xy * 2.3 + e * 2.9);
  col *= 1.0 - smoothstep(leave, leave + 0.05, uPhase);

  // Selected work: the wall plays the project's own image, huge, soft and dark. The next one arrives panel by panel.
  if (uWorks > 0.0) {
    vec2 q = a / vec2(8.0, 6.0) + 0.5, id = floor(a);
    bool next = 0.12 * id.x + 0.48 + 0.3 * h21(id + 4.4) < uSwap * 1.4;
    col = mix(col, 0.25 * (next ? soft(tProject, q) : soft(tBefore, q)), uWorks);
  }

  if (uWords > 0.0) col += vec3(0.25, 0.27, 0.28) * words(a, e) * uWords;
  col *= shade;

  // Black mullions between screens; merged panels have none inside.
  vec2 led = (a - p.xy) * 54.0, edge = min(led, p.zw * 54.0 - led);
  col *= step(1.4, min(edge.x, edge.y));
  gl_FragColor = vec4(col, 1.0);
}`;

/** The services wall: soft lights that change with the panel, and on arrival SERVICES in three rows sliding past, stretched towards the sides. */
export const BACKDROP = /* glsl */ `
precision highp float;
varying vec3 vP;
uniform sampler2D tLamps, tWord;
uniform float uGrow, uWord, uSlide, uTaper;
void main() {
  float ang = degrees(atan(vP.x, -vP.z));
  // With the last panel the lights on the right drift outwards.
  vec2 uv = vec2(ang / 180.0, vP.y / (${LED.halfH.toFixed(3)} * 2.0)) / (1.0 + uGrow * smoothstep(-15.0, 5.0, ang)) + 0.5;
  vec3 c = abs(ang) > 88.2 || abs(uv.y - 0.5) > 0.5 ? vec3(0.0) : 0.25 * texture2D(tLamps, uv).rgb;
  if (uWord > 0.0) {
    float b = ang < 0.0 ? 57.0 : 106.0, flat_ = ang / sqrt(1.0 + ang * ang / (b * b));
    c += uWord * texture2D(tWord, vec2((flat_ + uSlide) / 165.3, (vP.y / (1.0 - uTaper * ang) + 0.1285) / 0.975)).r;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

/** The wall as seen: nearly filled square LEDs in a fine dark mesh. uDots = 0 gives the plain image, used behind the glass. */
export const LED_WALL = /* glsl */ `
precision highp float;
varying vec3 vP;
uniform sampler2D tLed;
uniform float uDots;
void main() {
  vec2 uv = vec2(degrees(atan(vP.x, -vP.z)) / 180.0 + 0.5, vP.y / (${LED.halfH.toFixed(3)} * 2.0) + 0.5);
  vec2 g = uv * vec2(${LED.cols}.0, ${LED.rows}.0);
  vec2 w = fwidth(g);
  if (abs(uv.y - 0.5) > 0.5 || abs(uv.x - 0.5) > 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  if (uDots < 0.5) { gl_FragColor = vec4(texture2D(tLed, uv).rgb, 1.0); return; }
  vec3 c = texture2D(tLed, (floor(g) + 0.5) / vec2(${LED.cols}.0, ${LED.rows}.0)).rgb;
  // A gap of a quarter pitch, box filtered to the pixel so it never shimmers.
  vec2 d = abs(fract(g) - 0.5), gap = clamp((d + w * 0.5 - 0.375) / w, 0.0, 1.0) * min(vec2(1.0), 0.25 / w);
  vec2 m = 1.0 - 0.5 * gap;
  gl_FragColor = vec4(c * m.x * m.y, 1.0);
}`;

/** Hairline grid in front of the wall, with cross / dash markers on a grid of their own. xy = degrees and height, zw = offset in cells. */
export const GRID = /* glsl */ `
precision highp float;
varying vec3 vP;
uniform vec4 uCell, uStep;
uniform float uTime, uLine, uMark, uArm, uCut, uPx;
${HASH}
void main() {
  vec2 s = vec2(degrees(atan(vP.x, -vP.z)), vP.y), w = max(fwidth(s), 1e-5) * uPx;
  if (abs(s.x) > uCut) discard;
  vec2 g = s / uCell.xy + uCell.zw;
  vec2 line = clamp(1.35 - 1.7 * abs(fract(g + 0.5) - 0.5) * uCell.xy / w, 0.0, 1.0);
  float a = max(line.x, line.y) * uLine;
  // Markers are measured in screen pixels from the crossing, so they never blur.
  vec2 m = s / uStep.xy + uStep.zw, id = floor(m + 0.5), q = abs(m - id) * uStep.xy / w;
  float flip = h21(id + floor(uTime * 0.5 + h21(id) * 7.0));
  float hz = step(q.x, uArm) * step(q.y, 0.62) * step(flip, 0.86);
  float vt = step(q.y, uArm) * step(q.x, 0.62) * step(0.3, flip);
  a = max(a, max(hz, vt) * uMark);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vec3(0.86, 0.94, 1.0), a);
}`;

/**
 * The XERO title, flat white with a faint glow, drawn on a plane that fills the view. On load a lens opens
 * in the middle of the screen: the word spins inside a small circle, bulges around it, then settles flat.
 */
export const TITLE = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tMap;
uniform vec4 uRect; // centre and half size, in screen heights from the middle of the screen
uniform float uAspect, uOpacity;
void main() {
  vec2 uv = ((vUv - 0.5) * vec2(uAspect, 1.0) - uRect.xy) / uRect.zw * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  gl_FragColor = vec4(vec3(1.0), texture2D(tMap, uv).r * uOpacity);
}`;

/**
 * The opening. A wave runs out from the middle of the picture and bends it like a drop of water: ahead of it all is
 * still black, on it the view is pushed outwards (in the middle right through itself), behind it everything is in place.
 */
export const OPENING = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform vec4 uWave; // radius, width and strength of the wave, radius of the lit part; all in screen heights
uniform float uAspect;
void main() {
  vec2 c = (vUv - 0.5) * vec2(uAspect, 1.0);
  float r = length(c), g = (r - uWave.x) / uWave.y;
  vec2 q = c - c / max(r, 1e-4) * uWave.z * exp(-g * g);
  vec3 col = texture2D(tScene, q / vec2(uAspect, 1.0) + 0.5).rgb;
  gl_FragColor = vec4(col * (1.0 - smoothstep(0.75 * uWave.w, uWave.w, r)), 1.0);
}`;

export const GLASS_VERT = /* glsl */ `
varying vec3 vO, vON, vN, vW;
void main() {
  vO = position; vON = normal;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

/**
 * The glass X: the wall behind it, shifted as a thick slab of glass would and spread into colours as a face turns
 * away. Over the key visual its relief throws the view about in curved streaks; from the first scroll on it is
 * polished, with a few scratches and smudges left. Around it stand a tall soft light on the left and two
 * windows low on the right.
 */
export const GLASS = /* glsl */ `
precision highp float;
varying vec3 vO, vON, vN, vW;
uniform sampler2D tBg;
uniform vec2 uRes;
uniform vec3 uCam;
uniform float uRow, uClear, uFrost; // uClear: 0 = relief, 1 = polished; uFrost: how much of the relief shows
${HASH}

// Fine curved strokes in patches, with clear glass between them.
vec2 relief(vec2 s) {
  vec2 q = s + mix(0.05, 0.02, uClear) * vec2(vnoise(s * mix(14.0, 29.0, uClear)), vnoise(s * mix(14.0, 29.0, uClear) + 7.0));
  vec2 p = vec2(0.5 * q.x + 0.87 * q.y, 0.87 * q.x - 0.5 * q.y) * mix(vec2(26.0, 120.0), vec2(45.0, 170.0), uClear);
  vec2 n = vec2(vnoise(p), vnoise(p + 41.0)) * 2.0 - 1.0 + 0.8 * (h22(gl_FragCoord.xy) - 0.5);
  // At its faintest only hairlines are left of the strokes, at its strongest they run together.
  float line = 1.0 - abs(2.0 * vnoise(p * 0.7 + 9.0) - 1.0), cover = mix(mix(0.9, 0.3, uFrost), 0.68, uClear);
  return n * smoothstep(cover, cover + 0.08, mix(line, vnoise(q * vec2(30.0, 42.0)), mix(0.45, 1.0, uClear))) * mix(0.017, 0.007, uClear);
}

// A window of 5 by 5 panes, q in panes from its middle.
float panes(vec2 q) {
  vec2 a = abs(q), b = abs(q - floor(q + 0.5));
  return step(max(a.x, a.y), 2.5) * step(a.x + a.y, 4.6) * smoothstep(0.04, 0.1, min(b.x, b.y));
}

float studio(vec3 d) {
  float az = degrees(atan(d.x, d.z)), soft = smoothstep(-13.0, -16.0, az) * smoothstep(-176.0, -160.0, az);
  if (d.z >= 0.0 || d.x <= 0.0) return soft;
  return 1.05 * (panes((vec2(-d.z, d.y) / d.x - vec2(0.621, -0.3805)) / 0.067) + panes((d.xy / -d.z - vec2(0.822, -0.278)) / 0.05));
}

void main() {
  vec3 N = normalize(vN), V = normalize(uCam - vW);
  float cap = step(0.9, abs(vON.z)), rim = step(0.12, abs(vON.z)) * (1.0 - cap);
  vec2 s = cap > 0.5 ? vO.xy : vec2(vO.z, dot(vO.xy, vec2(-vON.y, vON.x)));
  vec2 wave = relief(s);

  // Refraction: a slab a quarter of the window height deep, index 1.5; blue bends more
  // than green and red less, the more so the further the face is turned.
  float st = min(length(N.xy), 1.0), slab = 0.25 * sin(asin(st) - asin(st / 1.5));
  vec2 bend = st > 0.001 ? -N.xy / st * slab : vec2(0.0), k = vec2(uRes.y / uRes.x, 1.0);
  vec2 bare = 0.5 + (gl_FragCoord.xy / uRes - 0.5) / 1.03, at = bare + wave * k;
  float start = h21(gl_FragCoord.yx + 3.7);
  vec3 acc = vec3(0.0), sum = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    float t = (float(i) + start) / float(SAMPLES);
    vec3 w = clamp(1.5 - abs(6.0 * t - vec3(1.0, 3.0, 5.0)), 0.0, 1.0);
    acc += w * texture2D(tBg, at + bend * k * (1.0 + slab * (t - 0.5) * (3.2 + 9.4 * t))).rgb;
    sum += w;
  }
  vec3 col = acc / sum * 1.95;
  // The rows of LEDs, seen through the same relief.
  col *= 0.9 + 0.1 * cos(6.2832 * (gl_FragCoord.y + wave.y * uRes.y) / uRow);
  // The title is far brighter than the wall: its letters stay whole, the relief only spreads them.
  col = max(col, cap * step(0.95, texture2D(tBg, bare).g));

  float nv = max(dot(N, V), 0.0);
  col += studio(reflect(-V, N)) * (0.122 + 0.215 * pow(1.0 - nv, 2.0)) * (1.0 - 0.5 * rim);
  col += mix(0.012, 0.1 - 0.05 * uClear, rim) * vec3(0.94, 0.98, 1.05);
  gl_FragColor = vec4(col, 1.0);
}`;

/** A project screen: rounded corners, colours fanning out towards the edges, dim corners, a soft light on the left. */
export const SCREEN = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tMap;
uniform float uOpacity, uAspect, uTurn;
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0), b = vec2(uAspect, 1.0) * 0.5 - 0.012;
  float d = length(max(abs(p) - b, 0.0)) - 0.012;
  float a = 1.0 - smoothstep(-fwidth(d), 0.0, d);
  if (a <= 0.0) discard;
  vec2 c = vUv - 0.5, dir = c * dot(c, c) * 0.02;
  vec3 col = vec3(0.0), sum = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float t = (float(i) + 0.5) / 6.0;
    vec3 w = clamp(1.5 - abs(4.0 * t - vec3(1.0, 2.0, 3.0)), 0.0, 1.0);
    col += w * texture2D(tMap, vUv + dir * (1.0 - 2.0 * t)).rgb;
    sum += w;
  }
  // Deep contrast: blacks close up, white stays white.
  col /= sum;
  col = min(vec3(1.0), 1.22 * col * col);
  vec2 k = abs(vUv * 2.0 - 1.0);
  col *= 1.0 - 0.62 * smoothstep(0.5, 1.08, k.x * k.y);
  col += 0.068 * (1.0 - smoothstep(0.17, 0.45, vUv.x + 0.5 * uTurn));
  // The light sweeps along with the turn: a screen brightens from its right end as it arrives and dims from there as it leaves.
  float away = abs(uTurn), along = uTurn > 0.0 ? vUv.x : 1.0 - vUv.x;
  col *= mix(0.575, 1.0, smoothstep(-0.14, 0.14, along - min(1.2 * away - 0.19, 0.3 + 0.17 * away)));
  gl_FragColor = vec4(col, a * uOpacity);
}`;

/** A services panel: deep contrast, a little dimmer towards its far edge. */
export const PANEL = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tMap;
uniform float uOpacity, uFlat, uFade;
void main() {
  vec3 c = pow(texture2D(tMap, vUv).rgb, vec3(1.9));
  gl_FragColor = vec4(c * mix(0.86 - 0.09 * vUv.x * vUv.x, 0.72, uFlat) * uFade, uOpacity);
}`;

/**
 * Arrival in the services act: a second, over-exposed view of the scene through a thick lens, added on top.
 * Its rim folds the view back on itself, colours fan out and every pixel is scattered a little.
 */
export const BURST = /* glsl */ `
precision highp float;
uniform sampler2D tBg;
uniform vec2 uRes;
uniform float uFold, uGain, uHaze, uTint;
${HASH}
void main() {
  vec2 k = vec2(uRes.x / uRes.y, 1.0), mid = vec2(0.6, 0.44), p = (gl_FragCoord.xy / uRes - mid) * k;
  p += (h22(gl_FragCoord.xy) - 0.5) * 0.16 * uFold * dot(p, p);
  float r2 = dot(p, p);
  vec3 acc = vec3(0.0), sum = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + 0.5) / 8.0;
    vec3 w = clamp(1.5 - abs(4.0 * t - vec3(1.0, 2.0, 3.0)), 0.0, 1.0);
    acc += w * texture2D(tBg, mid + p * (1.0 - uFold * (0.9 + 0.2 * t) * r2) / k).rgb;
    sum += w;
  }
  gl_FragColor = vec4((acc / sum * uGain + uHaze) * mix(vec3(1.0), vec3(0.68, 1.0, 0.6), uTint), 1.0);
}`;

/**
 * The light act: paper-white ground with a cool vignette, a faint grid and small markers; wipes in along a
 * diagonal. On the way to the services the camera flies into the middle of the grid until all is white.
 */
export const LIGHT_GROUND = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uPx, uEdge, uDrift, uTime, uZoom, uWhite, uSmear;
${HASH}
// A soft streak: middle in shares of the screen, tilt, half length and half width in screen heights.
float smear(vec2 n, vec2 at, float tilt, vec2 size) {
  vec2 p = (n - at) * vec2(uRes.x / uRes.y, 1.0);
  p = vec2(cos(tilt) * p.x + sin(tilt) * p.y, cos(tilt) * p.y - sin(tilt) * p.x) / size;
  return exp(-dot(p, p));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), n = p / uRes;
  float side = n.y - (uEdge + 0.283 * n.x);
  float a = smoothstep(-0.0015, 0.0015, side);
  if (a <= 0.0) discard;
  float dim = 125.0 * (length(n * 2.0 - 1.0) - 0.985), cell = 0.02937 * uRes.y * uZoom;
  vec2 g = p - vec2(0.5 * uRes.x, (0.5 + (uDrift - 0.5) * uZoom) * uRes.y);
  vec2 l = abs(fract(g / cell + 0.5) - 0.5) * cell / uPx;
  dim += 8.0 * max(step(l.x, 0.5), step(l.y, 0.5));
  vec3 col = clamp(vec3(255.0, 272.0, 279.0) - dim * (1.0 - uWhite), 0.0, 255.0) / 255.0;
  // Markers change shape column by column, mirrored about the middle: mostly dashes. All are crosses in flight.
  vec2 m = g / (cell * 7.0), id = floor(m + 0.5), q = abs(m - id) * cell * 7.0 / uPx;
  float at = abs(id.x), beat = uZoom > 1.01 ? 0.8 : h21(vec2(at, floor(uTime * 0.5 + h11(at) * 7.0))), arm = 5.0 * uZoom;
  float mark = max(step(q.x, arm) * step(q.y, 0.6) * step(beat, 0.92), step(q.y, arm) * step(q.x, 0.6) * step(0.72, beat) * step(beat, 0.92));
  col = mix(col, vec3(0.73, 0.75, 0.75), mark * (1.0 - uWhite));
  // Just before the flash the lens of the next act shows: pale yellow and pink streaks that swell and swing away.
  if (uSmear > 0.0 && uSmear < 1.0) {
    float k = uSmear, on = smoothstep(0.0, 0.08, k), turn = smoothstep(0.0, 0.5, k);
    float yellow = smear(n, vec2(0.55 + 0.12 * turn, 0.52 - 0.1 * turn), 0.56 - 0.1 * k, vec2(0.28, 0.01 + 0.25 * k * k)) * (1.0 - k)
      + smear(n, vec2(0.4 - 0.7 * k, 0.46 + 1.25 * k), 0.5 - k, vec2(0.09, 0.02 + 0.06 * k)) * 0.85
      + smear(n, vec2(1.0, 0.95 - 0.2 * turn), 1.0, vec2(0.12 + 0.1 * k, 0.15 + 0.2 * k)) * turn * 0.6 * (1.0 - k)
      + smear(n, vec2(0.15, 0.1), 0.63, vec2(0.35, 0.012 + 0.08 * k)) * max(0.0, 1.0 - k / 0.4);
    float pink = smear(n, vec2(0.38 - 0.55 * k, 0.41 + 0.8 * k), 0.58 - 2.6 * k * k, vec2(0.2, 0.01 + 0.13 * k)) * (0.4 + 1.2 * h21(p)) * (1.0 - smoothstep(0.5, 0.85, k));
    col -= on * (0.26 * yellow * vec3(0.0, 0.02, 1.0) + 0.25 * pink * vec3(0.15, 1.0, 0.05));
  }
  gl_FragColor = vec4(col, a);
}`;
