# Website rounds 72–81

72. Brighter native-art hero composition with a larger teddy and smaller surrounding bonus tokens.
73. Actual older iPhone capture beside the illustrated hero; screenshot and artwork are explicitly distinguished.
74. Art-backed first-visit action cards for matching, bonuses and worlds.
75. Linked hero highlights and a direct download-section jump.
76. Responsive rail/grid screenshot layout selector with original ten-image viewer preserved.
77. Detailed screenshot descriptions in the full-size viewer.
78. Explicit copyable screenshot links with clipboard fallback, plus stale-request protection.
79. Consistent download-path styling and clearer iPhone, Android and browser routes.
80. Public verification grouped by resource, with release ID read locally and final URL, MIME and content checks.
81. Local regression tests and documented preview/publishing steps.

Existing native assets and all ten real older screenshot files remain unchanged. No new workflows, tracking, dependencies, storage or iOS changes.

Run `node --test tests/visual-release.test.mjs tests/discovery-navigation.test.mjs tests/native-explore.test.mjs` locally. Serve using `python3 -m http.server 8765`. Test the mobile hero and first-visit paths, rail/grid transitions, filtered gallery anchors, viewer focus and copy fallback in actual desktop and mobile browsers. Run `node scripts/verify-public-release.mjs` after existing static hosting publishes. The script checks, but does not publish.
