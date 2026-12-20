# Reference analysis: positionxero.com/experience

Inspected on 21 December 2026 with headless Chromium (Playwright, ANGLE WebGL). I took screenshots at matching scroll fractions at 1440×900 and 390×844, and read computed styles and the DOM through `page.evaluate`. Nothing from the reference's source code or bundled assets was copied.

## Page structure (desktop, 1440×900)

The scroll runway is about 25,030px. It is followed by a static "ledger" document of about 5,950px, for a total page height of about 31,000–32,000px.

| Runway block (reference class) | Top (px) | Height (px) | Rail chapter |
| --- | ---: | ---: | --- |
| `runway--kv` | 0 | 900 | DEMAND (rail hidden) |
| `runway--works-intro` | 1000 | 2340 | DEMAND → PROOF |
| `runway--works` | 3340 | 5670 | PROOF |
| `runway--works-outro` | 9010 | 1260 | PROOF |
| `runway--mission-in` / `mission` | 10270 | 2790 | POSITION ZERO |
| `runway--calc` | 13060 | 2340 | CALCULATOR |
| `runway--vision` / `vision-out` | 15400 | 2970 | METHOD |
| `runway--service-in` / `service` | 18370 | 4950 | SERVICES |
| `runway--cognexa` | 23320 | 1710 | SERVICES |
| `ledger` (founders → latest posts → CTA → footer) | 25030 | 5953 | none |

All overlay copy sits in fixed layers (`works-layer`, `mv--mission`, `calc`, `mv--vision`, `service-layer`, `cognexa`) that cross-fade over the canvas as the runway scrolls.

## Section-by-section observations

1. **Key visual.** The camera sits inside a large grid cylinder. A thick, bevelled "X" mark (a square with a V notch in each side) carries a bright blue grid "screen" face. A huge glowing white **XERO** title sits in front of it. Bottom left: an orange hairline, then `SPECIALISTS IN` (mono) over "Web design" (white) and "and SEO." (cyan). Bottom right: a NEWS panel (cyan mono label, three dated posts). Bottom centre: `SCROLL TO EXPLORE`. The chapter rail is hidden.
2. **Hero copy.** The title disappears. The h1 reads "Web design and SEO" in white and "for South African businesses" in cyan, at Archivo 700, 63.36px, −1.27px tracking. The X turns to an edge-on view right of centre, with faint "WORKS" lettering on the wall. The three discipline tags each have a coloured top rule (orange, cyan, grey). The CTA is an orange pill in mono.
3. **Selected work.** `SELECTED WORK ↗` sits at the top left. Each project shows an orange bar, the lead in Archivo, the spec in mono, the name (h2 40px/600), a description and bordered tag chips. The X faces the camera and shows the project's site on its face, turning between projects. Only one caption is visible at a time.
4. **Position Zero, Calculator, Method.** The background turns near-white (pale blue-grey grid with "+" markers) and the X disappears. Copy is dark ink, numbers are orange mono, and the rail and header turn dark with an orange active line.
5. **Services.** The background is dark again. The X and large letterforms sit dimmed in the background, with a floating UI-mockup panel on the right. The kicker has a coloured left rule; the closing line is in mono.
6. **Cognexa**, then the **ledger**: founders and metrics, problems, services list, why us, three steps, industries, markets, latest posts, final CTA and footer.

## Typography (computed)

- Display: **Archivo** 600/700. h1 63.36px, project h2 40px/600 (−0.6px), services h2 43.2px/700.
- Body: **Inter** 200–600, at 15px with #D6DDE3 for body and 13px with #A3AEB8 for small print.
- Mono: **IBM Plex Mono** 300/400. Nav is 11px uppercase with 1.76px tracking in #A3AEB8. The WhatsApp pill is 11px with 1.1px tracking, #05070A text on #FF6A1F, radius 999px.

All three families are already loaded through `next/font/google`.

## Palette

Colours: `#05070A` background, `#F2F5F7` foreground, `#2EE6FF` signal cyan, `#FF6A1F` heat orange. Inks: `#D6DDE3`, `#A3AEB8`, `#74818C`, `#4E5A65`, `#3A454F`, `#1A2129`, plus light-act ink `#10161C`. The light act's background is about `#EAF5FA`.

## Mobile (390×844)

- The header compacts and the menu becomes a hamburger. News is hidden.
- The key visual shows XERO and the X centred in the upper half. Specialists copy sits at the bottom with an orange "See the packages" pill.
- Project captions stack at the top, with the lead and spec on separate lines and the X or screen below.
- Total height is about 37,000px.

## Verification limits

- The reference renders project screenshots of the client sites on the X face. These are proprietary, so the recreation uses the project images already in this repo, plus generated plates for the three projects that have no image.
- I could not verify the exact easing curves or the reference's internal timeline. I matched beat positions from the section offsets above and from screenshots at the same scroll fractions.
