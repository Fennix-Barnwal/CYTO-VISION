# Implementation log (Phase 3)
**Approach.** The original CAD app (reference/CYTO-VISION-CAD-original.html) is shipped as public/cad/index.html and embedded in an iframe. Its JavaScript (data array D, NB geometry, XP offsets, explode modes, view presets, ortho toggle, TransformControls detach/reattach) is unchanged.
**Compatibility changes (only these).**
1. CDN scripts and Google Fonts replaced by local files: public/cad/three.min.js, OrbitControls.js, TransformControls.js (all from three r128; kept separate from the site's Three 0.170 because the CAD needs the r128 global build); fonts Inter and IBM Plex Mono bundled.
2. Added a style block mapping the CAD UI to the site palette, hiding the original header (including its disabled "AI Laboratory" tab), and a viewport background colour change (#2b2e33 → #0b1c2b).
3. Added a small script: component search (name or ID), assembly filter chips (All/Structural/Optical/Mechanical/Electronics) that hide other assemblies, using the CAD's own D and G objects.
**Website wrapper.** src/components/Instrument.jsx: lazy loading, WebGL fallback message, scroll-driven explode (drives the CAD's own Explode slider, so the original XP offsets are used), click-to-interact overlay so wheel zoom never traps page scrolling, Fullscreen, reduced-motion support (no scroll animation).
**Not implemented.** Opacity-dimming of non-selected assemblies (they are hidden instead); a connection-lines mode (the original has none); collapsible info panel on mobile (the CAD's own stacked layout is used).

## Testing (headless Chromium via Playwright, desktop 1400×900 only)
Run and passed: production build; CAD loads locally; 36 component buttons in the tree; selecting OPT-002 shows its ID, name, assembly, function, working principle, connections, inputs/outputs and provisional specs; search shows "No components match" for nonsense; Optical filter leaves 12 entries; scroll position drives the CAD Explode slider (0 → 0.645 → 1); Sequence explode runs to "Step 35/35"; Reassemble returns the slider to 0; view buttons and Fit to view click without errors; zero console/page errors.
Found and fixed during testing: filter chips were buttons without a component ID, which broke the CAD's panel(); they are now non-button elements.
NOT tested: tablet, phone/touch, fullscreen, detach/reattach dragging, orthographic toggle, WebGL-unavailable fallback, reduced-motion mode, other browsers, performance profiling.
Known cosmetic items: the 3D canvas background stays near-black; the Release/Fullscreen buttons sit over the corner of the info panel.

---
# Phase 4: Complete UI/UX reconstruction

## Plan followed
Inspected the third ZIP, the three status documents, all components and the stylesheet, and `public/cad/index.html`; baseline build passed. Rejected a "reskin" and rebuilt the page architecture.

## What changed
- New files/rewrites: `styles.css` (new system), `sections.js`, `App.jsx`, `Nav.jsx` (rail + Index overlay), `Hero.jsx`, `Microbial.jsx` (track + dossier), `Microscopy.jsx` (optical bench), `Vision.jsx` (contact-sheet journey), `Software.jsx` (new), `Instrument.jsx` (showcase), `Status.jsx` (ledger), `References.jsx` (new), footer in `App.jsx`. `Stub.jsx` removed.
- `lib/pipeline.js`: `blur(g,n=2)`, `run({passes,manual})`, new `hist()`. Default behaviour identical to before.
- CAD: see PROJECT_STATUS.md. Phase 3 file backed up during work; original data untouched.
- Preserved: calculators (d = 0.61λ/NA; objective × eyepiece), optical components, pipeline stages and text, key-ideas accordion, CAD search/filter/explode/reassemble/scroll-explode/release/fullscreen.
- Removed claims: the earlier "PHASE 4 · IN PROGRESS" stubs were replaced by real Software and References sections.

## Problems found and fixed during testing
- Hero text overlapped sub-copy -> flow layout; headline now above canvas.
- Transmissive glass hid internal organelles -> internal meshes made opaque.
- Infinite filter animation on specimens made software rendering ~2 fps -> removed.
- Pinned track collided with the rail -> clipped wrapper.
- Embedded CAD collapsed into a tiny viewport at ~730px iframe width -> compact layout raised to 1100px with flex layout.
- Test-harness note: `offsetTop` is wrong inside GSAP pin-spacers; tests use `getBoundingClientRect`. Site code that scrolls to sections uses geometry correctly.

## Phase 4 testing (headless Chromium via Playwright, software GL)
Production build: pass.
- Desktop 1440x900 and 1280x720, all sections: pass. Console errors: none in every session.
- Hero: WebGL canvas renders; dolly + zoom readout verified (x34 at 55% scroll); WebGL fallback verified (canvas absent, CSS fallback shown) by launching with WebGL disabled; reduced motion: no preloader, static hero, reveals visible, no pinning, specimen carousel native.
- Specimens: 6 slides, dossier opens/closes (button and Escape).
- Optical bench: stages 1/3/4/5 reached by scroll; magnification 40x15 = 600x; resolution d = 240 nm at lambda 550 nm, NA 1.4 (matches 0.61*550/1.4).
- Vision: all 7 tabs; autoplay advances; counts shown.
- Console: Otsu vs manual threshold changes region count (9 -> 6 at manual 60); all five views clickable.
- References: 9 entries; links are Scholar searches plus NCERT page.
- Index navigation: 8 items; selecting a chapter scrolls to it.
- CAD standalone: 36 tree entries; select (BAS-001 Base Plate); search; Optical filter dims 291 meshes and restores to 0 on All; Hide mode hides 24 groups; explode slider; ortho clicked; Detach button present and clicked.
- CAD in showcase: bridge loaded (36 components, 4 assemblies); four chapters set explode 0 / 1 / 0.7 + Optical dim / 0; Take control, Release, Resume, Fullscreen (document.fullscreenElement true).
- Responsive (390x844 touch, 820x1180 touch, 844x390 touch landscape, 1024x640): zero horizontal overflow in all eight sections; Index menu opens by tap; vision tab and optical-bench Next buttons work by tap.
- Screenshots: `docs/screenshots/before` (Phase 3 site, WebGL off) and `docs/screenshots/after`. Phone/tablet instrument shots were taken with WebGL off.

---
# Phase 5: site-wide identity integration + typographic reconstruction

## Analysis of the intro
Distinctive: left-anchored giant type with a solid line over an outlined line; deep violet atmosphere with magenta rim light; a translucent glass cell with a magenta nucleus and cyan organelles; mono HUD readouts and a hairline scale bar; focus-pull loader; pinned scroll with a dolly. These became the six shared principles in PROJECT_STATUS.md.

## Changes
- Fonts: new `src/fonts.css`, `src/main.jsx` preloads; removed Inter and Space Grotesk; added `@fontsource-variable/syne`, `@fontsource-variable/manrope`, `@fontsource/syne` (static 600/700 for outlines).
- Typography layer in `src/styles.css` (tokens, scale, uppercase rules for labels only, `.nu`, tabular numerals).
- Shared primitives: `.fr` corner marks, `.gorb` glass orb, `.hudl` + `Hud.jsx`, `.fp` and `.scanl` motion, `.lab`, ruler `.kick`, section atmosphere variables (`--gx/--gy/--gc`), unified hover sweep for buttons and chips.
- Components touched: Nav (ruler rail with indices, Index overlay in the hero's language), App (loader waits for fonts, blur-settle reveals, kick ruler draw, `[data-par]` parallax, `MotionConfig reducedMotion="user"`), Microbial, Microscopy, Vision, Software, Instrument, Status, References, footer. New: `Hud.jsx`, `lib/motion.js`.
- CAD: fonts swapped to Manrope/Syne/Plex, uppercase technical labels, scene background now has the same violet/magenta glow. Geometry, data, controls untouched.

## Problems found and fixed while testing
- Outlined words inside gradient-clipped headings rendered filled -> headings use solid colour; `.o` is transparent with stroke.
- Calculator heading inherited the large h3 style -> scoped rule.
- Units were uppercased ("NM") by the mono label style -> uppercase is now restricted to label classes.
- Syne's uppercase A/N/W/V show stray lines under `-webkit-text-stroke` (overlapping contours, even in static cuts) -> uppercase outlines use an SVG morphology filter; lowercase outlines keep stroke with static Syne.
- Index overlay overflowed at 900px high -> compact list.
- Footer wordmark was clipped (global `p` max-width) and HUD rows overflowed at 320px -> fixed; caught by the audit script.
- Instrument heading broke mid-word ("Engineer/ed") -> smaller scale, no forced break.
- Mobile top bar chapter counter collided with the logo -> hidden under 1000px.

---
# Phase A2: interaction and animation polish

No redesign; typography and visual identity untouched.

## Audit method
Scripted interaction audit (Playwright/Chromium) of scroll reveals, reload behaviour, navigation targets, focus handling, keyboard paths, reduced motion, CAD viewer and showcase, WebGL failure.

## Bugs found and fixed
- Reduced motion: GSAP reveals still animated blur/transform. All reveals now skipped when reduced motion is set (`App.jsx`).
- Index overlay: no focus entry, no trap, background reachable and scrollable. Now: focus moves in, Tab trapped, `main`/rail/footer set `inert`, `data-lenis-prevent`, Escape restores focus to the Index button.
- Specimen track: tabbing to an off-screen slide scrolled the clipped container and broke the layout. Focus now resets the container and scrolls the page to the matching pin position. Dossier close restores focus to its opener; `close` made stable.
- Analysis Console: switching to Manual threshold jumped from Otsu (134) to a fixed 120. Now starts at the current Otsu value.
- Reload mid-page returned to the top because the browser restores before pinned sections have their height. Added explicit restoration (sessionStorage, after layout settles, reload/back only, skipped with a URL hash).
- CAD showcase after reload: chapter now syncs to the restored position (explode and dimming applied on load). Escape releases manual control.
- Hero: renderer creation failure and `webglcontextlost` now switch to the static fallback.
- Vision: tabpanel semantics; autoplay stops when the section leaves the viewport.
- Bench side panel and console table: `data-lenis-prevent` so the wheel scrolls them when they overflow.
- Feedback: `:active` states, unified focus rings, summary hover, range focus, gate hover, CAD button focus/active.
- Timing: leftover hard-coded durations moved to the shared tokens (`--d1/--d2/--d3`).

## Findings that were not bugs
- CAD reattach appeared stuck: the CAD advances its animation per frame; under software rendering (about 1 fps) it needs about 28 s to finish. Reattach completes correctly. Code is identical to Phase 3.

---
# Consolidated Final Improvement & Completion Pass

## Scope & Goals
Worked directly on the existing CYTO-VISION codebase while preserving the Phase 5 visual identity, Syne/Manrope/IBM Plex Mono typography, palette, all seven computer vision stages, the Analysis Console, both microscopy calculators, all 36 CAD components and controls, navigation, and references.

## What changed
- **Unified initiative framing (phase-based milestone presentation removed):**
  - Removed `01..07` milestone numbers (`.ln`) and `"Planned for a later stage."` copy from `src/components/Status.jsx` and updated `.ledger li` grid rules in `src/styles.css`.
  - Added a 3-column `.arch` overview in `src/components/Status.jsx` (`Problem & focus`, `Acquisition hardware`, `Vision & AI role`) above the seven-row `Status` ledger (`Developed`, `Simulated`, `Under development`, `Proposed`).
  - Updated `src/sections.js`, `src/components/Hero.jsx`, `src/components/Vision.jsx`, `src/components/Instrument.jsx`, `src/App.jsx` footer, and `index.html` to foreground AI microscopic image analysis as the central focus supported by custom optical acquisition hardware.
  - Removed the hidden `"Part 2 of the build"` tab from `public/cad/index.html`.
- **Desktop scrolling improvements (`src/lib/motion.js`, `src/App.jsx`, `src/styles.css`):**
  - Added shared Lenis helpers (`setLenis`, `getLenis`, `stopLenis`, `startLenis`, `scrollToTarget`) in `src/lib/motion.js`, resolving GSAP `.pin-spacer` parents so anchor navigation to pinned sections (such as `#microbial`) always lands accurately from above or below.
  - Imported `lenis/dist/lenis.css`, tuned `Lenis({ lerp: 0.16, wheelMultiplier: 1, smoothWheel: true })`, refreshed `ScrollTrigger` after `document.fonts?.ready`, wrapped GSAP triggers in `gsap.context()`, and replaced Lenis's unsupported `anchors: true` option with a delegated `a[href^="#"]` smooth-scroll handler (also focusing `#main` for `.skip`).
  - Replaced static `data-lenis-prevent` on `.bright` (`Microscopy.jsx`) and `.wtab` (`Software.jsx`) with boundary-aware `virtualScroll` logic so mouse-wheel scrolling scrolls the page unless the internal box actually overflows and has remaining scroll room.
  - Shortened oversized pinned/sticky spans (`Hero` `270vh → 210vh`, `Microscopy` `560vh → 380vh`, `Instrument` `420vh → 320vh`) and set `Microbial` horizontal scrub from `0.7` to `true` to prevent double-smoothing lag with Lenis.
  - Refreshed `ScrollTrigger` cleanly on pin-breakpoint resizes in `Microscopy.jsx` and `Instrument.jsx`.
- **Modal, accessibility, performance, and CAD polish:**
  - Portaled specimen `Dossier` (`src/components/Microbial.jsx`) to `document.body` (fixing `#main.inert = true` previously making the modal itself inert and focus-locked) and replaced Framer Motion WAAPI `clipPath` exits on both `.dossier` (`Microbial.jsx`) and `#index` (`Nav.jsx`) with deterministic CSS closing transitions so pressing `Escape` or clicking close mid-open never stalls unmounting or focus restoration.
  - Paused the Hero Three.js `requestAnimationFrame` loop (`src/components/Hero.jsx`) when `<4%` visible (`IntersectionObserver`) or while `html.lock` is active (`MutationObserver`), and cached zoom/scale DOM writes.
  - Added `.pre.gone { pointer-events: none }`, short-viewport overflow safety on `.bleft`/`.iside`, `overscroll-behavior: contain` on `.bright`, and fluid `.vbox` sizing in `src/styles.css`.
  - Kept `<canvas>` mounted across Vision stage changes and replaced per-pixel `Array.find` with `Map` lookup in `src/components/Vision.jsx`; added `Home`/`End`/arrow keyboard navigation across tabs in `Vision.jsx` and `Software.jsx`.
  - Fixed a 1-frame CAD explode snap on chapter transitions (`apply(k, true)`) and handled `cv-cad-escape` postMessages from the CAD iframe in `Instrument.jsx`.
  - Updated `public/cad/index.html`: on-demand `wake()` rendering loop (pauses when idle), single-row scrollable mobile toolbar (`flex-nowrap` under `1100px`), standalone WebGL-unavailable fallback (`.nofb`) with all 36 components still browsable, `prefers-reduced-motion` instant snaps, `iso` mode respect in assembly filtering, and parent `Escape` forwarding when no part is selected.

## Bugs found and fixed during final verification
- **Dossier and Index modal exit hang mid-transition:** Under software rendering, pressing `Escape` while Framer Motion's modal enter animation was still active left `.dossier` or `#index` mounted and `#main` `inert`. Portaling `.dossier` to `document.body` and switching `.dossier` and `#index` close transitions to deterministic CSS `.closing` state + timers resolved both cleanly.
- **Test harness timing/selector adjustments in verification script:** Replaced offscreen `.skip` pointer click with `.focus()` + `Enter`, triggered `Home`/`ArrowRight`/`End` after activating `#vtab0`, tested desktop wheel scroll for CAD chapter sync, and used `#mdchips span[data-m="hide"]` / `#info button[data-a="insp"]` / `#exm` selectors matching the CAD UI.

