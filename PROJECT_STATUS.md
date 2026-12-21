# CYTO-VISION · Project Status

Unified initiative status (`npm run build`: passes). CYTO-VISION is an ongoing AI-powered microscopic image-analysis system supported by custom optical acquisition hardware.

## Current Architecture & Scope
- **Navigation & Scrolling:** Lenis smooth wheel scrolling synchronized with GSAP ScrollTrigger via `src/lib/motion.js`; left chapter rail (`desktop`) and full-screen `#index` overlay (`Nav.jsx`) targeting both standard and pinned `.pin-spacer` sections accurately.
- **Hero (`Hero.jsx`):** Three.js translucent cell + spirillum scene with scroll dolly (`210vh`) and illustrative zoom/scale readout; pauses WebGL rendering when off-screen or behind fullscreen modals; falls back cleanly when WebGL is unavailable.
- **Specimens (`Microbial.jsx`):** Horizontal pinned track (`scrub: true`) of six microbial groups with accessible portal-based `Dossier` overlays (native scroll-snap carousel on touch/reduced motion).
- **Optical Bench (`Microscopy.jsx`):** Scroll-driven five-stage optical path explaining illumination, condenser, specimen, objective resolution (`d = 0.61λ/NA`), and magnification (`objective × eyepiece`), with boundary-aware internal/page wheel scrolling and interactive calculators.
- **Vision Pipeline (`Vision.jsx`):** Seven-stage computer vision and AI workflow running classical in-browser preprocessing, box-blur filtering, Otsu thresholding, flood-fill labelling, feature extraction, rule-based elongation tagging, and tabular output on a synthetic `200×200` image, with interactive tabs, keyboard navigation, and `Run all stages` autoplay.
- **Analysis Console (`Software.jsx`):** Interactive demonstration interface with adjustable smoothing passes (`0–4`), Otsu vs manual threshold, five image views, KPI readouts, brightness histogram, and region table.
- **Instrument & CAD (`Instrument.jsx`, `public/cad/index.html`):** Interactive 36-component microscope CAD (`Three.js r128`) grouped into 4 assemblies (`Structure`, `Optics`, `Mechanical`, `Electronics`) with search, assembly Dim/Hide filtering, Full/Subassembly/Sequence explode, Detach/Reattach TransformControls, Orthographic toggle, Inspect isolation, scroll synchronization, click-to-interact / Escape release, compact phone toolbar, on-demand `wake()` rendering, and WebGL-disabled list fallback.
- **Status & References (`Status.jsx`, `References.jsx`):** Unified problem/hardware/AI overview, honest seven-item capability ledger (`Developed`, `Simulated`, `Under development`, `Proposed`), and nine project report references.

## What is developed vs simulated vs incomplete
- **Developed:** Educational web platform, interactive 3D microscope CAD design (dimensions provisional/TBD), optical calculators, and real-time classical browser image-processing demonstrations.
- **Simulated:** Hero cell visualization, optical ray schematic, seven-stage CV demo, and Analysis Console — all operate on synthetic data rather than real microscopy frames or a trained neural model.
- **Under development / Incomplete:** Physical CYTO-VISION microscope hardware prototype, curated labelled microscopy image dataset, trained/validated deep-learning segmentation and classification model (e.g., U-Net/Cellpose), camera-to-processing-board capture pipeline integration, and the students' separate software prototype (not part of this repository).

## Scientific integrity
- No experimental results, accuracy figures, trained-model claims, or confirmed physical hardware benchmarks are reported anywhere on the site.
- Synthetic computer vision demonstrations and textbook range figures are explicitly labelled as non-experimental.
- Reference links are Google Scholar searches generated from the report citations plus the NCERT textbook page; no DOIs were invented.

