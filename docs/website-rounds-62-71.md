# Website rounds 62–71

62. Eight illustrated guide cards including Android testing information.
63. Guide keyword search with topic synonyms.
64. Guide category filters, result counts and reset.
65. On-page quick navigation and back-to-top link.
66. Screenshot categories with the full ten-image viewer preserved.
67. Screenshot jump control and keyboard focus.
68. Permanent screenshot anchors and contextual guide links.
69. Searchable FAQ with two web-versus-native questions.
70. Consistent compact mobile navigation across seven English guides, preserving no-script access.
71. Regression coverage and updated production verification markers.

Existing authentic artwork and all ten real older screenshot files are preserved. No new workflows, dependencies, storage, analytics or native changes. The screenshot filter changes the rail only; the existing full-size viewer always includes all ten in original order.

Local verification: `node --test tests/discovery-navigation.test.mjs tests/native-explore.test.mjs`. Serve with `python3 -m http.server 8765`. Test mobile and desktop filters, screenshot jump/deep links, viewer return focus, guide header resizing, keyboard and VoiceOver. Run `node scripts/verify-public-release.mjs` after existing static hosting publishes. No automatic deployment or verification is implied.
