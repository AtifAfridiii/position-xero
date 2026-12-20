# Audit of the existing Google AI Studio project (before this pass)

## What already worked

- The project was already on Next.js 15 App Router, TypeScript, Tailwind 4, `three` 0.187 and `gsap` 3.15. Type checking and the production build passed.
- Three.js initialised correctly. It used one `WebGLRenderer`, a `PerspectiveCamera`, a real scene, a render loop, `ResizeObserver` resizing, context-loss handling and a WebGL-unavailable fallback. GLTF models loaded with no failed requests.
- GSAP ScrollTrigger was registered and drove the camera through a single scrubbed trigger on `#experience-runway`.
- The calculator logic in `lib/calculator.ts` was correct. Defaults give R135,000/yr, R11,250/mo and 4.5 customers/mo, with unit tests.
- The copy in `lib/constants.ts` matches the reference.
- `noindex, nofollow, noarchive` is set through the Next.js `metadata.robots` field.

## The "Initializing 3D studio..." message

This was not a scene failure. The loader's initial label is "Initializing 3D studio...". The loader was then dismissed by a fixed 3.8s timer, whether or not the scene had loaded. On a slow connection the user saw that label for the whole load, which was roughly 15MB of GLTF models and PBR textures. The fix:

- The loader now closes on the scene's `onReady`. A 10s safety timeout remains only as a net.
- The payload was cut from about 15MB to the six project and blog JPGs, because the models were removed (see below).

## What was wrong (visual fidelity)

| Area | Before | Reference |
| --- | --- | --- |
| 3D concept | A museum floor with pedestals, Poly Haven camera, laptop, multimeter and circuit board, a monolith, revenue bars, and framed screens on stands | Camera inside a grid cylinder, with an extruded "X" mark used as a project screen and a XERO title |
| Camera | A dolly 148 units down −Z past the exhibits | Mostly static in front of the mark. The mark turns; the camera pulls back for the light act and moves in for services |
| Light act | Did not exist; everything was dark | Position Zero, Calculator and Method sit on a white grid with dark UI chrome |
| Header | Sentence-case Inter nav, outlined WhatsApp button | Mono uppercase nav, X glyph, orange pill |
| Chapter rail | A boxed bar with a progress line | Labels with hairlines above and an accent line on the active one |
| Hero order | h1 first | XERO key visual with Specialists and News first, then the h1 |
| Projects | Alternating left/right scrims, plain tags | Top-left caption, orange bar, bordered chips, one at a time |
| Calculator | A light card on dark, black sliders | Centred on the light grid, orange sliders and accents |

## Other notes

- `src/assets/images/*` duplicates `public/images/*` and is not imported anywhere. I left it in place.
- `npm run build` intermittently throws `Cannot read properties of undefined (reading 'length')` when a previous `.next` folder exists on this Windows machine. A clean build (`rm -rf .next`) always passes. Vercel always builds clean.
- The tests import without file extensions, so `node --test` cannot run them directly. Run them with `npx tsx --test lib/*.test.ts`.
