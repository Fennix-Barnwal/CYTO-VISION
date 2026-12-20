# CYTO-VISION website

React + Vite + Three.js + GSAP ScrollTrigger + Lenis. Fonts are bundled locally (no CDN).

    npm install
    npm run dev      # local development
    npm run build    # production build → dist/

**Deploy:** push to GitHub → Vercel "Add New Project" → import repo → framework preset *Vite* (build `npm run build`, output `dist`). No environment variables or secrets needed.

## Build status
- Phase 1 (design system, navigation, hero, status): done.
- Phase 2 (microbial cards, magnification and resolution calculators, optical path, computer-vision pipeline demo): built; production build passes.
- Phase 3 (interactive CAD in the Instrument section): built; see IMPLEMENTATION_LOG.md.
- Phases 4–6 pending.
- `reference/` holds the original CAD HTML and project report; the CAD is the source of truth for Phase 3.
- Status copy follows the report: no results, accuracy figures or trained model are claimed.
