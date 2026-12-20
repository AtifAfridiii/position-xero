# Assets manifest

## 3D models

None. The reference scene is built from primitive and extruded geometry (a grid cylinder and the X mark), so it needs no imported GLB.

I removed the four Poly Haven CC0 models (Camera_01, classic_laptop, retro_multimeter, circuit_board) and the two CC0 PBR texture sets (brushed_concrete_03, metal_plate). They belonged to an invented "museum" scene that does not appear in the reference, and together they were about 15MB per visit.

## Runtime-generated textures (`three/objects/XeroScene.ts`)

| Texture | Size | Purpose |
| --- | --- | --- |
| Grid tile | 256×256 canvas | Cylinder wall grid and "+" markers |
| Hero face | 512×512 canvas | Blue grid screen on the X mark at the key visual |
| XERO title | 2048×512 canvas | Glowing title, drawn in Archivo |
| WORKS word | 1024×256 canvas | Wall lettering during the work intro |
| Project plates | 1024×576 canvas | X face for Vital Socks, Austek Engineering and Peak Leads, which have no image |

## Images (`public/images/`)

These came with the original Google AI Studio project; their origin is not documented in the repo. All are JPEGs of roughly 670–820KB.

| File | Size | Purpose |
| --- | ---: | --- |
| project-cognexa.jpg | 761 KB | X face, project 01 |
| project-tiny-homes.jpg | 819 KB | X face, project 02 |
| project-otaku-kulture.jpg | 804 KB | X face, project 03 |
| project-cajee-botes.jpg | 672 KB | X face, project 04 |
| founders-portrait.jpg | 743 KB | Ledger founders section |
| blog-ai-seo.jpg | 721 KB | Latest posts card |

No Position Xero proprietary assets, code or screenshots are used.
