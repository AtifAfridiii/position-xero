# Visual comparison log

Both sites were captured with Playwright Chromium (ANGLE) at the same viewport and the same fraction of total scroll. The script loads, waits 6s, scrolls to fraction × (scrollHeight − viewport) and waits 1.8s.

## Round 1: before (deployed AI Studio build) vs reference

| Frame | Reference | Before |
| --- | --- | --- |
| 0 | XERO over blue X in a grid cylinder; Specialists and News | Black page; h1 and News, no visible 3D |
| 0.08–0.15 | X shows a project, caption top left | Framed screens on stands across a concrete floor |
| 0.35–0.55 | White grid: Position Zero, centred calculator, 90 days | Dark corridor with boxed panels |
| 0.65 | Dark: services over dim X | Pedestal corridor |

## Round 2: after rebuilding the scene and acts

| Fix | Result |
| --- | --- |
| New XeroScene (cylinder, X mark, XERO, WORKS) | Frame 0 now matches the composition: title over blue grid X, Specialists bottom left, News bottom right |
| Chapter and runway proportions from the reference offsets | The light act starts and ends at the same scroll fractions (≈0.35–0.55 of the page) |
| Header, rail, hero, calculator and light-act restyle | Mono nav, orange pill, hairline rail, centred orange calculator, dark ink on the light grid |

Remaining issues found in round 2:

- Project captions stacked two at a time.
- Specialists copy collided with the rail.
- The services mark was too large and bright.

## Round 3

- **Captions:** the captions moved into one pinned layer, with ScrollTrigger `toggleClass` per beat. Exactly one caption shows at a time.
- **Rail:** the rail is hidden on the key visual, as in the reference.
- **Services mark:** the mark is pushed back 5 units and dimmed to about 20%.
- **Mobile (390×844):**
  - News is hidden and the "See the packages" pill is added, as in the reference.
  - The XERO title is scaled to the aspect ratio.
  - The camera is reframed.
  - Tall blocks (calculator, Method) pin only on desktop; on mobile they had been clipped under the header.

## Functional QA (local production build)

The QA script runs at 1440×900, 390×844 and 768×1024. Every check passes:

- The loader closes from the scene's `onReady` signal, with no `?autostart`.
- `meta[name=robots]` contains noindex, nofollow and noarchive.
- Exactly one canvas renders.
- There is no horizontal overflow.
- The canvas pixels differ after scrolling, which confirms the camera or scene actually moved.
- The calculator shows R135,000 and "R11,250/mo · 4.5 new customers/mo". Setting leads to 60 updates the total to R270,000.
- There are no page errors and no HTTP responses of 400 or above.

## Known remaining differences

- The X face shows our repo's project images rather than screenshots of the real client sites, and it has no glitch or distortion shader.
- Services has no floating UI-mockup panel, and the large dim background letterforms are approximated by the dimmed mark.
- The ledger (founders → footer) was not restyled in this pass. The reference centres it at about 1080px with orange kickers and pill chips.
- Easing is a smoothstep per segment plus damping (`damp` λ=7.5). The reference's curves could not be measured exactly.
- Only Chromium was tested, with a software-backed GPU in headless mode. Safari and real mobile GPUs still need a manual check.
