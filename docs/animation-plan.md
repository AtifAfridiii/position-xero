# Scroll Animation & Camera Timeline Plan

The scroll-driven 3D experience maps continuous scroll progress `p ∈ [0, 1]` across the pinned WebGL runway (`experience-runway`) to a deterministic GSAP ScrollTrigger camera and object choreography.

## Camera & Scene Keyframes

| Progress (`p`) | Act / Chapter | Camera Position (Desktop) | LookAt Target | 3D Scene Choreography |
| :--- | :--- | :--- | :--- | :--- |
| `0.00 – 0.16` | **DEMAND** (Hero + 16 km + Specialists) | `(0, 3.6, 13.5)` → `(2.2, 2.8, 9.2)` | `(0, 1.0, 0)` | Concentric 16 km radar rings rotate gently; beacon pylons pulse outward along radial waves; Position Zero monolith rises softly in midground. |
| `0.16 – 0.56` | **PROOF** (7 Featured Projects) | Sweeping Z-corridor `(±2.6, 2.1, -6)` → `(±2.4, 2.0, -48)` | Next project frame center | Camera glides past all 7 beveled showcase frames alternating left/right depth offsets. CC0 `Camera_01` optic centerpiece rotates smoothly on brushed-metal plinth near entry of gallery. |
| `0.56 – 0.68` | **POSITION ZERO** | `(0, 4.4, -56)` → `(0, 2.6, -63)` | `(0, 2.4, -70)` | Camera ascends to frame the stepped obsidian Position Zero apex sculpture with rotating `03 → 02 → 01` orbital rings and vertical cyan signal shaft. |
| `0.68 – 0.78` | **CALCULATOR** | `(-3.5, 2.2, -76)` → `(0, 1.9, -82)` | `(0, 1.5, -88)` | Stepped geometric revenue growth bars elevate behind the light `#F2F5F7` calculator card. Slider changes dynamically scale the background bar amplitudes (non-blocking). |
| `0.78 – 0.89` | **METHOD** (The First 90 Days) | `(0, 2.6, -94)` → `(1.8, 2.1, -110)` | `(0, 1.4, -118)` | Camera passes through 3 architectural monolith gates (`01 / AUDIT`, `02 / BUILD`, `03 / COMPOUND`). CC0 `retro_multimeter` rests on illuminated plinth at Gate 01. |
| `0.89 – 1.00` | **SERVICES & COGNEXA** | `(-2.4, 2.4, -124)` → `(0, 2.0, -138)` | `(0, 1.3, -146)` | Twin showcase pedestals: CC0 `classic_laptop` (`01 / Web Development`) and CC0 `circuit_board` inside cyan architectural glass housing (`Cognexa / AI Search`). |

## Responsive Camera Framing
- **Desktop (`>= 1024px`)**: `fov: 44`, full lateral sweeps (`±2.6` X offset) to leave clear negative space beside the `520px` project overlays.
- **Tablet (`768px–1023px`)**: `fov: 50`, X offsets attenuated to `0.65×`, slightly pulled-back Z offset (`+1.5`).
- **Mobile (`< 768px`)**: `fov: 58`, X offsets centered (`0.22×`), pulled back (`+2.8` Z) so monoliths and frames stay framed cleanly above/behind stacked mobile copy without clipping.

## Performance & Software-WebGL Discipline
- `gsap.context()` wraps all ScrollTrigger timelines and cleans up cleanly on unmount.
- Single `WebGLRenderer` mounted once via `useRef`, with zero React `setState` calls inside the render loop.
- Detects software WebGL (`SwiftShader`, `llvmpipe`, `softpipe`, `Software`, `Basic Render`) strictly for rendering cost (pixel ratio `1`, disables shadow map passes, uses `afterDraw()` scheduling on continuous loops).
- Full `prefers-reduced-motion` compliance: disables auto-parallax and snaps camera cleanly to chapter states.
