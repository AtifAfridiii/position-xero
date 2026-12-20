# 3D Assets & Media Manifest

All 3D models and PBR textures were sourced from **Poly Haven** under the **CC0 1.0 Universal (Public Domain)** license—permitting unrestricted commercial and non-commercial use with no attribution required. All files are verified locally with zero missing buffers or external runtime URL dependencies.

No proprietary models, bundled JavaScript, CSS, or copyrighted assets from `positionxero.com` were downloaded or reused.

## 1. 3D Models (`public/models/`)

| Asset Name | File Path | Source | Author | License | Triangles | Total Size | Intended Usage in Scene |
| :--- | :--- | :--- | :--- | :--- | ---: | ---: | :--- |
| **Classic Laptop** | `/models/classic_laptop/classic_laptop_1k.gltf` | [Poly Haven](https://polyhaven.com/a/classic_laptop) | Arrangemonk | CC0 1.0 Universal | 14,450 | 2,132.9 KB (5 files) | Act 6 (`01 / Web Development`) — Mounted on a brushed-metal pedestal representing hand-coded sites built for leads. |
| **Circuit Board** | `/models/circuit_board/circuit_board_1k.gltf` | [Poly Haven](https://polyhaven.com/a/circuit_board) | Benny Weimer | CC0 1.0 Universal | 14,430 | 3,211.6 KB (5 files) | Act 6 (`Cognexa / AI Search`) — Framed inside an illuminated cyan architectural enclosure representing AI automation and custom systems. |
| **Camera 01** | `/models/Camera_01/Camera_01_1k.gltf` | [Poly Haven](https://polyhaven.com/a/Camera_01) | Rajil Jose Macatangay | CC0 1.0 Universal | 26,987 | 2,382.7 KB (11 files) | Act 2 (`Proof / Selected Work`) — Mounted at the opening pedestal of the 7-project gallery representing precision visual craft and brand focus. |
| **Retro Multimeter** | `/models/retro_multimeter/retro_multimeter_1k.gltf` | [Poly Haven](https://polyhaven.com/a/retro_multimeter) | elli moeller | CC0 1.0 Universal | 13,356 | 1,360.7 KB (5 files) | Act 5 (`Method / 01 Audit`) — Anchored at Gate 01 representing tracking, measurement, and open-book reporting. |

### GLTF 2.0 Verification Summary
Every downloaded `.gltf` file was parsed and checked against disk for version `2.0`, complete binary buffer byte length, and all referenced image textures:
- `classic_laptop`: `meshes=3, materials=2, buffers=1, images=3, missing=[]`
- `circuit_board`: `meshes=1, materials=2, buffers=1, images=4, missing=[]`
- `Camera_01`: `meshes=2, materials=4, buffers=1, images=9, missing=[]`
- `retro_multimeter`: `meshes=7, materials=2, buffers=1, images=4, missing=[]`

All four models are loaded at runtime via Three.js `GLTFLoader` with automatic bounding-box normalization, bottom-center grounding, shadow flags, and `RoomEnvironment` PBR reflection calibration.

## 2. PBR Textures (`public/textures/`)

| Texture Set | Directory | Maps Included | Source | License | Total Size | Intended Usage |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Brushed Concrete 03** | `/textures/brushed_concrete_03/` | `diff.jpg` (871 KB), `nor.jpg` (1,124 KB), `rough.jpg` (518 KB) | [Poly Haven](https://polyhaven.com/a/brushed_concrete_03) | CC0 1.0 Universal | 2,513.2 KB | Architectural floor plane beneath the 16 km radar horizon and monolith corridor. |
| **Metal Plate** | `/textures/metal_plate/` | `diff.jpg` (676 KB), `nor.jpg` (752 KB), `rough.jpg` (757 KB) | [Poly Haven](https://polyhaven.com/a/metal_plate) | CC0 1.0 Universal | 2,185.3 KB | Pedestal caps, showcase frame bezels, and Position Zero monolith structural plating. |

## 3. Original Generated Editorial & Showcase Artwork (`public/images/`)

Created specifically for this recreation (no external stock URLs):
- `/images/project-cognexa.jpg` (743.1 KB) — Cognexa showcase plate (16:9)
- `/images/project-tiny-homes.jpg` (799.4 KB) — Tiny Homes SA showcase plate (16:9)
- `/images/project-otaku-kulture.jpg` (784.9 KB) — Otaku Kulture showcase plate (16:9)
- `/images/project-cajee-botes.jpg` (656.6 KB) — Cajee Botes showcase plate (16:9)
- `/images/founders-portrait.jpg` (725.3 KB) — Co-founders editorial studio portrait (4:3)
- `/images/blog-ai-seo.jpg` (703.4 KB) — Blog post artwork for *What Is AI SEO? A Plain Guide* (16:9)

Project showcase slots 5–7 (`Vital Socks`, `Austek Engineering`, `Peak Leads`) and blog previews 1–2 use bespoke procedural canvas artwork textures / typographic plates so every frame renders crisp with zero broken images.
