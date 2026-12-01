# Website rounds 82–91

82. Illustrated player hub linking existing game-learning tools.
83. Four curated paths covering beginner matching, tricky puzzles, collecting and accessibility.
84. Sixteen contextual activity links.
85. Optional self-reported page-memory checklists.
86. Next activity suggestions and per-path progress.
87. Overall completion summary, independent path reset and clear-all.
88. Accessible checkbox labels, responsive cards and print-friendly paths.
89. Hub discovery from homepage and all seven English guide menus.
90. Branded static 404 recovery page, excluded from sitemap.
91. Regression checks, sitemap and updated public release verification.

No new native levels, screenshot claims, tracking, browser storage, dependencies or repository-defined CI workflows. The checklist is not persisted and is not synced to native progress. Keep the hub open in a separate tab if desired.

Run `node --test tests/player-hub.test.mjs tests/native-explore.test.mjs tests/discovery-navigation.test.mjs` locally. Serve the static site at the origin root, inspect mobile layouts and keyboard/VoiceOver interactions, and check print preview. Verify hosting with `node scripts/verify-public-release.mjs`. The 404 file is prepared for GitHub Pages; actual 404 routing requires host verification. The script does not publish.
