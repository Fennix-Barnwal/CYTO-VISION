# Next Steps

## Untested or unverified (do not assume these work)
1. Real touch gestures inside the CAD (orbit/pinch/pan) on a physical phone or tablet.
2. CAD in its compact layout at phone width **with WebGL on**. Phone and tablet instrument screenshots were taken with WebGL off (fallback message).
3. Detached-part dragging in the CAD (Detach button clicked, dragging not exercised). Orthographic toggle clicked, projection change not asserted.
4. Real-GPU performance and frame rate. All tests ran on software rendering. Animation smoothness, the SVG-filter outlines on the hero, and the hero's transmission glass were not profiled on real hardware. Transmission is disabled below 800px width.
5. Safari, Firefox, iOS Safari, Android Chrome. Only Chromium was used. The uppercase outline uses a CSS-referenced SVG filter; verify it in Safari and Firefox.
6. Screen-reader and full keyboard audit. Roles, labels and Escape-to-close exist, but no assistive-technology testing was done.
7. Lighthouse / Core Web Vitals and font-loading behaviour on slow networks (loader waits for fonts up to 3 s).
8. Visual review of every tablet/phone screenshot: the automated audit (no clipped headings, no text past the viewport, no horizontal overflow at 1440, 1024, 820, 390, 320 px) passed, but only some mobile screenshots were inspected by eye.

## Added in A2 (still untested)
- Frame-rate and smoothness of scroll-linked animation on a real GPU, including the hero dolly and pinned sections.
- Real touch drag/pinch in the CAD; Lenis smooth scroll with touch and trackpad momentum on real devices.
- Scroll restoration on iOS Safari and with browser back/forward across the pinned sections.
- Focus order and announcements with a screen reader (Index dialog, dossier dialog, vision tabs).
- Escape inside the CAD iframe deselects a part; Escape in the page releases control. Behaviour when focus is inside the iframe was not combined-tested.

## Content needed from the team
- The students' real software-interface prototype (screenshots or recording); the Analysis Console is a demonstration, not the prototype.
- Reference identifiers (DOIs) if direct links are wanted; links are currently search aids.
- Real, captioned specimen images if available.

## Ideas, not started
- Connection-line mode in the CAD needs real connection data (none exists; do not invent).
- Dimmed CAD parts are still pickable.
- A lighter hero path for low-power devices.

## Continuation point
Phase 5 implemented. Next: real-device and cross-browser pass, then polish from screenshots in `docs/screenshots/phase5`.
