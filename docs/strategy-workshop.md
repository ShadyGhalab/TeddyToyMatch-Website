# Teddy Dreams website rounds 22–31

The workshop adds eight original, deterministic 5×5 browser teaching boards. All boards are intentionally separate from native levels, engine, progress and rewards. The three-/four-/five-in-a-line and L/T patterns follow the existing source-backed handbook; the last challenge illustrates One Color Counts. The existing original web-ready native sprites, Star Wizard Teddy, Honey Heart and Blanket Fort assets are reused without modification.

## Improvements

- 22: Illustrated workshop landing page using original game art.
- 23: Eight authored boards with all six bear families.
- 24: Horizontal and vertical match detection, including 4 and 5 in a line.
- 25: L/T shape detection and target-color challenges.
- 26: Two-stage hints, clear feedback, immutable boards on failed swaps.
- 27: Coordinate-based accessible tile labels, keyboard navigation and non-color feedback.
- 28: Responsive board, lesson controls and reduced-motion behavior.
- 29: Lesson selection, retry, progress and recap (page-memory only).
- 30: Cross-guide navigation, balanced homepage cards, static lesson descriptions and canonical sitemap route.
- 31: Deterministic regression suite and expanded existing route tests.

## Local verification

Run `node --test tests/strategy-workshop.test.mjs tests/native-explore.test.mjs` locally. Serve the static site at the origin root (for example `python3 -m http.server 8000`), then open `/strategy-workshop/`. Confirm module MIME type, no broken images, keyboard navigation, 320px layout, hints, retry, final recap, and static content with JavaScript disabled. Check desktop and mobile Safari and VoiceOver manually. No new workflows, remote analytics, persistence, dependencies or native code changes. Direct model checks were performed during preparation; the full Node test suite and browser/device verification remain separate.
