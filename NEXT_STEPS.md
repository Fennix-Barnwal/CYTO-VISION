# Next Steps

## Untested in real environments (headlessly verified in Chromium only)
1. **Real hardware GPU frame rate:** Headless verification ran under SwiftShader software WebGL. Profile real-GPU frame times on the Hero glass sphere (`MeshPhysicalMaterial` transmission), SVG morphology outlines, and 36-component CAD shadow rendering.
2. **Cross-browser checks:** Test Safari (desktop & iOS), Firefox, and Android Chrome—especially CSS `-webkit-text-stroke` / SVG `#cv-outline` morphology filters on `.o` / `.out` headings and Lenis wheel/trackpad inertia.
3. **Physical touch gestures & compact CAD:** Test pinch/orbit/pan inside the CAD and touch swipes on `#microbial` on real phones and tablets (and capture/inspect standalone WebGL mobile CAD screenshots on a hardware GPU, as software-GL screenshots timed out in headless Chromium).
4. **Detached CAD transform dragging:** `Detach` and `Reattach` controls were verified functionally, but interactive pointer dragging on `TransformControls` axes was not exercised.
5. **Screen-reader & Lighthouse audits:** Semantic roles, focus traps, `inert` background suppression, and keyboard arrow/`Home`/`End` handlers are implemented, but no assistive-technology screen reader or Core Web Vitals/Lighthouse pass has been run.

## Incomplete project hardware & AI milestones
- **Physical instrument prototype:** Build and calibrate the physical CYTO-VISION microscope from confirmed mechanical and optical dimensions (replace remaining `provisional`/`TBD` CAD specs).
- **Labelled dataset & trained AI model:** Acquire real microscopy images with calibrated scale, annotate ground-truth regions/classes, and train + validate neural segmentation/classification models (e.g., U-Net/Cellpose) on held-out test sets before reporting any accuracy metrics.
- **Students' prototype & media assets:** Integrate actual software-interface captures and calibrated specimen micrographs if/when supplied by the team, plus DOIs for references if direct article links are desired.

