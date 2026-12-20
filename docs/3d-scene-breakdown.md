# 3D scene breakdown

The code lives in `three/objects/XeroScene.ts`, built by `three/Experience.ts`. Scroll progress comes from `components/experience/ExperienceCanvas.tsx`, through a GSAP ScrollTrigger on `#experience-runway` with `scrub: true`. That progress is damped every frame in `Experience.tick`.

## Observed in the reference, and how each element is built

| Element | Observation | Implementation |
| --- | --- | --- |
| Grid cylinder | The camera is inside a large curved wall with a fine grid and "+" markers | Open `CylinderGeometry` (r=16) rendered `BackSide`, using a 256px canvas grid tile repeated 36×12 |
| Screen band and mullions | Blue translucent panels around the wall, with thick dark curved bars above and below | 14 partial-cylinder panels, plus 2 `TorusGeometry` rings |
| X mark | A thick bevelled square with a V notch in each side. Its face is a screen; its edges are glassy and iridescent | `ExtrudeGeometry` of a 16-point shape. Cap UVs are remapped to 0..1. The face uses `MeshStandardMaterial` with map and emissive map. The edges use `MeshPhysicalMaterial` with iridescence and clearcoat (standard metal under software GL) |
| XERO title | Huge glowing white letters in front of the mark on load | A canvas texture in the page's Archivo face (the next/font family is read from `--font-archivo`), on an unlit plane. It scales down on portrait screens |
| WORKS lettering | Faint repeated "WORKS" words on the wall during the work intro | 16 planes (8 under software GL) sharing one canvas texture, each facing the axis |
| Project faces | The reference shows each client site on the X face | Project JPGs from `public/images`, or generated plates (`AssetManager.createProceduralPlateTexture`) where no image exists |
| Light phase | The background goes white, the grid goes pale and the mark disappears | The background, fog and grid colour are lerped. The mark scale and opacity go to 0 |

Some details could not be verified or reproduced. These are the exact client screenshots, the floating UI-mockup panel in services, and the reference's "glitch" texture distortion on the mark. I left these out rather than invent them.

## Scroll timeline (runway progress p)

| p | Beat | Camera | Mark |
| --- | --- | --- | --- |
| 0 → 0.025 | XERO key visual | (0,0,11) looking at origin | Blue grid face. The title fades out by 0.025 |
| 0.025 → 0.09 | Hero copy, then 16 km statement | Swings left and back; the target shifts so the mark sits right of the copy | Turns (`p·3π`). WORKS words fade in from 0.02 and out by 0.135 |
| 0.133 → 0.36 | Seven projects | Locked at (0,0,10.5) | One half-turn per project. It holds face-on for the middle 50% of each beat and is edge-on at every texture swap |
| 0.41 → 0.734 | Position Zero, Calculator, Method | Pulls back to (0,1.2,15) | Scales to 0. The background goes to white |
| 0.734 → 1 | Services, then Cognexa | Moves in to z≈8–9 and drifts left to right | Returns, pushed 5 units back and dimmed to about 20% |

The chapter boundaries in `lib/sceneProgress.ts` come from the reference's section offsets. Camera keyframes use a smoothstep within each segment. Page section heights in `ExperienceActs.tsx` use the same proportions, so copy and 3D beats line up.

## Responsive behaviour

- **Phones (<768px):** camera X offsets ×0.2, so the mark is centred. The camera is pulled back 2.5 units, the field of view is 55°, and the camera aims 0.6 units above the mark so it sits below the stacked caption.
- **Tablets:** offsets ×0.6, the camera is 1.5 units back, and the field of view is 50°.
- **Pixel ratio** is capped at 2. Software GL (SwiftShader or llvmpipe) gets a ratio of 1, no antialiasing, fewer segments and no iridescence, and it renders on demand only.
- **Reduced motion:** no damping, no idle bob, and no GSAP copy reveals.
