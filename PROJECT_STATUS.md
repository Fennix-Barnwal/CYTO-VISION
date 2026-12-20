# CYTO-VISION · Project Status

Last updated: Phase 4 rebuild (UI/UX reconstruction). Build: passes (`npm run build`).

## Phases
| Phase | State |
|---|---|
| 1 Foundation | Complete |
| 2 Scientific content and interactions | Complete (rebuilt visually in Phase 4; all calculations preserved) |
| 3 Original microscope CAD integration | Complete (CAD source preserved; additive bridge changes only) |
| 4 Visual and UX reconstruction | Implemented and browser-tested in headless Chromium; see "Tested / Untested" below |

## Phase 4 architecture ("descent through scale")
- Navigation: left chapter rail (desktop) + full-screen Index overlay with circular clip transition; chapter counter in top bar.
- Hero: pinned 270vh scene; Three.js glass cell + spirillum + drifting microbes; scroll dolly into the cell with an *illustrative* zoom/scale readout.
- Specimens: horizontal pinned track of six "lens" slides; full-screen dossier overlay per group. Native scroll-snap carousel on touch/reduced motion.
- Optical bench: scroll-driven (CSS sticky + ScrollTrigger) walk through five optical stages; Resolution calculator at the objective stage, Magnification calculator at the eyepiece stage. Stacked with Previous/Next on touch and reduced motion.
- Vision pipeline: seven stages as a contact sheet of real thumbnails; each stage has its own colour and a real-data visual (pixel patch, histograms, kernel, Otsu threshold, regions, scatter, table). "Run all stages" autoplay.
- Analysis console (Software showcase): working interface (smoothing passes, Otsu/manual threshold, five views, KPIs, histogram, region table) on the synthetic image.
- Instrument: product showcase; four chapters drive the original CAD (assembled, exploded, optical assembly dimmed, reassembled) through a small bridge; Take control / Release / Resume / Fullscreen sit in a toolbar under the viewer.
- Status ledger (Developed / Simulated / Under development / Proposed) and References (nine report sources with source-type labels and functional Scholar/NCERT links).

## Scientific integrity
- No experimental results, accuracy figures, trained-model claims or hardware capabilities are stated.
- Simulated = classical image processing (blur, Otsu, flood-fill labelling) on a synthetic image generated in-browser. Not microscope data, not AI.
- The hero scene and organism drawings are illustrations. The hero zoom readout is illustrative arithmetic, not a measurement.
- The "Analysis console" is a demonstration interface built for this site. **It is not the students' software prototype**; that prototype (and an older "software stepper") is not part of this ZIP and was not reproduced.
- Reference links are Google Scholar searches (generated from the citation text) and the NCERT textbook page. No DOIs were added or invented.
- "Typical size" figures in the specimens/scale text are general textbook ranges.

## CAD (preserved)
`public/cad/index.html`: original D array, geometry, explode offsets, component IDs, camera presets, ortho, detach/reattach untouched. Three.js r128 remains bundled locally and separate from the site's Three.js.
Additive changes this phase: violet theme; gradient scene background; Dim/Hide for non-selected assemblies (per-mesh cloned materials, originals restored); compact layout up to 1100px with collapsible lists (breakpoint raised from 900); `window.__cv` bridge (setA, setM, count, assemblies, select).

## Tested in headless Chromium (Playwright)
See IMPLEMENTATION_LOG.md, "Phase 4 testing". Not tested items are listed in NEXT_STEPS.md.

---
# Phase 5 update: shared identity + typography (current)

## Type system
- Display: **Syne** (variable, latin). Body/UI: **Manrope** (variable, latin). Technical: **IBM Plex Mono** 400/500 (latin). Static **Syne 600/700** is used only for outlined type.
- Loaded from the installed @fontsource packages through `src/fonts.css` (latin subsets only, `font-display: swap`); Syne and Manrope are preloaded in `src/main.jsx`. No external font URLs. Space Grotesk and Inter packages removed. Six woff2 files in total (about 124 KB on disk).
- The CAD iframe has its own copies (`public/cad/fonts`: Manrope, Syne, Plex Mono) so it matches without importing site CSS.
- Hierarchy: Syne 600 sentence-case section titles with one outlined phrase; hero in Syne 700 uppercase; Manrope 400 body at 16.5px/1.7 with a 62ch measure; leads at 52ch; mono uppercase for labels/indices/status, mono mixed-case for values and units (nm, µm, mm, px are never uppercased).

## Shared visual principles (from the intro)
1. Solid/outline type contrast. 2. Hairline ruler motif plus corner registration marks on instruments and viewers. 3. Violet/magenta atmosphere with cyan for science, a faint particle dust, per-chapter light position. 4. The glass-cell motif (`.gorb`) in Index, Status, References and footer. 5. Mono HUD readouts per chapter fed by real state (current specimen, bench stage, vision stage and threshold, console regions, explode %, status counts). 6. Focus-pull entrances (blur and rise settle), one easing, three durations (`src/lib/motion.js`, CSS tokens `--d1/--d2/--d3`).
Per-chapter adaptation: specimens use lens frames; bench uses a framed light path with a travelling ring; vision uses a scan line and stage-coloured frames; console uses a framed window; instrument uses a HUD strip and CAD scene glow matching the site; status and references use numbered rows with hover glow.

## Preserved (verified again in Phase 5 testing)
Hero animation and dolly, specimen track and dossiers, optical bench and both calculators, seven-stage pipeline, Analysis Console, 36-component CAD and its controls, navigation, responsive behaviour, reduced motion.
