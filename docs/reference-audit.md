# Reference Audit: positionxero.com/experience

Audit performed against `https://www.positionxero.com/experience` via headless Chromium DOM and computed-style inspection at `1440×900` (desktop) and `390×844` (mobile).

> **Note on Visual Verification Limits:** The live reference runs a continuous unthrottled WebGL render loop that exceeded the software-WebGL screenshot timeout in headless Chromium. All layout, DOM structure, scroll height, copy, typography, CSS custom properties, and canvas geometry below were verified directly from the live rendered DOM. Exact internal mesh topology inside the live site's proprietary WebGL bundle was **not** copied or reverse-engineered; our 3D scene implements an independent, domain-authentic recreation using licensed CC0 Poly Haven assets and custom composite Three.js geometry.

## 1. Desktop Layout Observations (`1440×900`)
- Total scroll height: `32,153px`.
- Full-viewport fixed WebGL canvas (`1440×900`, `z: 5`) plus a secondary centered background canvas (`1152×900`, `left: 144px`).
- Fixed transparent header (`1440×120px`, `z: 99`) with left wordmark (`POSITION XERO`), centered primary links (`Packages`, `Blog`, `Work`, `About`, `Cognexa`), and right action (`WhatsApp us`).
- Fixed bottom-left chapter rail (`DEMAND · PROOF · POSITION ZERO · CALCULATOR · METHOD · SERVICES`, `z: 100`).
- Fixed bottom-right News aside (`360px` wide) displaying 3 dated articles during the opening act.
- Fixed bottom-center `Scroll to explore` prompt during the opening act.
- Scroll-synced overlay chapters (`z: 20–21`) occupy the first ~`24,800px`, transitioning smoothly into a solid dark editorial document band (`~25,000px–32,153px`).
- All 7 featured project overlays are transparent, borderless typographic articles (`520px` wide) positioned beside the 3D showcase frames rather than boxed cards.

## 2. Mobile Layout Observations (`390×844`)
- Total scroll height: `37,217px`.
- Header height compacts to `110px` with mobile menu drawer.
- `h1` scales down from `63.36px` (desktop) to `34px` (mobile).
- Fixed WebGL canvas adapts to viewport width with no horizontal overflow.
- All text overlays stack cleanly with safe horizontal padding and readable contrast scrims.

## 3. Color Palette (Verified CSS Custom Properties)
- `--bg`: `#05070A` (`rgb(5, 7, 10)`) — dominant obsidian canvas.
- `--fg`: `#F2F5F7` (`rgb(242, 245, 247)`) — primary ink on dark.
- `--signal`: `#2EE6FF` (`rgb(46, 230, 255)`) — electric cyan signal accent.
- `--heat`: `#FF6A1F` (`rgb(255, 106, 31)`) — warm orange accent (used in audit callout `rgba(255, 106, 31, 0.06)` and active highlights).
- Neutral inks: `--ink-05: #D6DDE3`, `--ink-15: #A3AEB8`, `--ink-30: #74818C`, `--ink-40: #4E5A65`, `--ink-50: #3A454F`, `--ink-70: #1A2129`.
- Hairline divider: `--rule: rgba(242, 245, 247, 0.12)`.
- High-contrast Revenue Calculator card: `#F2F5F7` light surface with `#10161C` (`rgb(16, 22, 28)`) dark ink.

## 4. Typography Observations
- **Display**: `Archivo` (weights `600`, `700`). Hero `h1`: `63.36px` / `lh: 64.6px` / `ls: -1.27px` desktop, `34px` mobile. Project `h2`: `40px` (`600`, `-0.6px`). Services `h2`: `43.2px` (`700`, `-0.86px`).
- **Body**: `Inter` (weights `200`, `300`, `400`, `500`, `600`), base `16px`.
- **Mono / Index**: `IBM Plex Mono` (weights `300`, `400`) for chapter indicators, dates, tags, and tabular calculator metrics.
- All three families are open-source via `next/font/google`.

## 5. Section-by-Section Page Structure
1. **Intro Preloader** — Brief animated wordmark/tagline fade (`?autostart=1` skips immediately).
2. **Act 1 — DEMAND** — Hero (`Web design and SEO for South African businesses`), service labels, Position Zero definition, 16 km local search statement, News aside, `Specialists in Web design and SEO.`
3. **Act 2 — PROOF** — 7 featured projects in exact order: Cognexa, Tiny Homes SA, Otaku Kulture, Cajee Botes, Vital Socks, Austek Engineering, Peak Leads + `SELECTED WORK` link.
4. **Act 3 — POSITION ZERO** — `POSITION ZERO` centerpiece with `03 Every enquiry is tracked.`, `02 Reports show cost per lead.`, `01 We judge the work by enquiries.`
5. **Act 4 — CALCULATOR** — Light contrast panel with 3 interactive sliders (`R2,500`, `30`, `15%`) yielding `R135,000/year`, `R11,250/mo · 4.5 new customers/mo`.
6. **Act 5 — METHOD** — `THE FIRST 90 DAYS`: `01 / AUDIT`, `02 / BUILD`, `03 / COMPOUND`.
7. **Act 6 — SERVICES & COGNEXA** — `01 / WEB DEVELOPMENT`, `02 / AI + TRADITIONAL SEO`, and `Where our AI search work comes from` (Cognexa, cyan heading).
8. **Editorial Band** — Founder-led metrics & co-founder portrait, `Audit us` callout, `Where the leads go missing` (01–03), `The website and the search come first` (6 services), `Why businesses work with us` (3 principles), `Up and running in 3 steps` (01–03), `Industries we serve` (4), `Where we work` (6 regional/service cards), `Latest posts` (3 blog previews), Final CTA (`Your free website, built in code.`), and 4-column Footer.

## 6. Observed 3D Object Inventory & Recreation Strategy
- **Imported CC0 Models (`public/models/`)**:
  - `classic_laptop` (Services / `01 / Web Development` station)
  - `circuit_board` (Cognexa / AI Search architecture frame)
  - `Camera_01` (Proof / Portfolio optical craft anchor)
  - `retro_multimeter` (Method / `01 / Audit` precision measurement plinth)
- **Procedurally Generated Three.js Geometry**:
  - Concentric 16 km Demand Radar rings & instanced elevation pylons
  - Position Zero multi-tier obsidian/glass beacon monolith
  - 7 beveled metallic project showcase frames with illuminated accent rails
  - Dynamic Revenue growth prism bars synchronized behind Act 4
  - 3 illuminated Method trajectory gates (`01 / AUDIT`, `02 / BUILD`, `03 / COMPOUND`)
- **Environment & Materials**:
  - `RoomEnvironment` PMREM studio reflections
  - Poly Haven CC0 PBR texture sets (`brushed_concrete_03`, `metal_plate`)
  - Warm/cool lighting contrast (`#FFF4E8` key + `#5D96B8`/`#0B121A` hemisphere + `#2EE6FF` & `#FF6A1F` accent rims)
  - Horizon-matched `THREE.FogExp2(0x05070a, 0.018)`
  - GPU-free starfield/telemetry dust particles (`InstancedMesh`/Points)
- **HTML Layered Over Canvas**:
  - All typography, links, buttons, navigation, sliders, and editorial content remain crisp semantic DOM nodes over the `pointer-events-none` WebGL canvas.

## 7. Interactive Elements
- Sticky navigation with in-page section jumps + responsive mobile drawer.
- Interactive bottom chapter rail (`DEMAND`, `PROOF`, `POSITION ZERO`, `CALCULATOR`, `METHOD`, `SERVICES`) reflecting live scroll progress.
- Real-time Revenue Calculator sliders with immediate South African Rand formatting and accessible `<label>`/`<output>` semantics.
- Subtle pointer-driven camera parallax on desktop (damped, zero layout thrash).
- Respects `prefers-reduced-motion` and includes graceful WebGL fallback UI.
