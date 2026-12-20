# Phase 5 Testing Report

Environment: headless Chromium (Playwright), software GL (SwiftShader). Screenshot-heavy sections were run with WebGL disabled because software GL makes screenshots extremely slow; WebGL pages (hero, CAD, instrument) were tested separately with WebGL on.

| Area | Result |
|---|---|
| Production build | Pass |
| Console errors (every session) | None |
| Fonts | Syne, Manrope, IBM Plex Mono confirmed loaded and applied (h2 Syne, body Manrope, labels Plex Mono); 6 woff2 files requested, no external font URLs |
| Typography audit at 1440, 1024, 820, 390, 320 px | No clipped headings, no text past viewport, no horizontal overflow (after fixes listed in the log) |
| Navigation | Rail, chapter counter, Index overlay (8 items), tap and click navigation to a chapter: pass |
| Hero (WebGL) | Renders, dolly and zoom readout (x34 at 55% scroll), phone WebGL canvas present; WebGL-off fallback shown correctly |
| Specimens | 6 slides; dossier opens and closes (button and Escape) |
| Optical bench | Stages reached by scroll; 40x objective with 15x eyepiece = 600x; d = 240 nm at 550 nm, NA 1.4 |
| Vision pipeline | All 7 stages; autoplay advances |
| Analysis Console | Otsu vs manual threshold changes count 9 to 6; five views |
| CAD standalone | 36 components; search; Optical filter dims 291 meshes and restores; Hide mode; explode; ortho clicked; Detach present |
| CAD in showcase | Bridge reports 36 components and 4 assemblies; four chapters set explode 0, 1, 0.7 with dimming, 0; Take control, Release, Resume, Fullscreen |
| Responsive (touch emulation) | No overflow in all eight sections at 820, 390, 844x390 landscape, 1024 |
| Reduced motion | No loader, static hero, reveals visible, no pinning, native carousel and Previous/Next controls |
| References | 9 entries; links are Scholar searches and the NCERT page |

Not tested: see NEXT_STEPS.md items 1 to 8.

---
# Phase A2 interaction test report

Environment as above (headless Chromium, software GL; sections with screenshots run with WebGL off, WebGL pages run separately).

| Check | Result |
|---|---|
| Production build | Pass |
| Console errors, every A2 run | None |
| Reload mid-page | Position restored; no reveals stuck hidden; showcase syncs to restored chapter (Optical assembly, explode 0.7, others dimmed) |
| Reduced motion | No inline transforms/filters on reveals; dossier and Index open instantly; static hero; no loader |
| Index: all 8 targets and hero button | Land at section top (0 px) |
| Index focus | Focus enters, Tab stays inside, background inert, Escape restores focus to the Index button |
| Specimen track keyboard | Focusing slide 4 scrolls it into view, container scrollLeft stays 0; Enter opens the dossier, focus moves to Close; closing restores focus to "Open dossier" |
| Optical bench by keyboard | Enter on a stage jumps to it (pinned) |
| Vision | All 7 stages, rapid switching (7 clicks) ends on the last clicked stage, arrow keys, tabpanel labelled by the selected tab, autoplay |
| Console | Manual starts at Otsu (134 to 134); Otsu 9 regions vs manual 60 gives 6; five views |
| CAD standalone (WebGL) | 36 components; orbit and wheel zoom change the camera; canvas pick selects a part; Escape deselects; Top preset moves the camera; focus ring visible on keyboard Tab; detach then reattach completes (slow under software GL) |
| CAD showcase (WebGL) | Four chapters (explode 0, 1, 0.7 plus dim, 0); Take control, Escape release, Resume, chapter click while paused, Fullscreen |
| WebGL fallback | WebGL-off shows static hero and CAD fallback; simulated context loss switches the hero to the fallback |
| Typography audit 1440/1024/820/390/320 | No clipped headings, no text past viewport, no overflow |
| Responsive touch (820, 390, 844x390, 1024) | No overflow in all eight sections; menu, vision and bench controls work by tap |

Not tested: real-GPU frame rate, Safari/Firefox, real touch gestures in the CAD, screen readers, Lighthouse. See NEXT_STEPS.md.
