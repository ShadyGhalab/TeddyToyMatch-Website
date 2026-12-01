# Website rounds 102–111

102. Illustrated encyclopedia with 77 source-backed reference entries and nine topics.
103. Complete bear, bonus, obstacle and special-rule reference.
104. Eleven style and twelve decoration entries, derived from the existing collection model.
105. Twenty world identities, with only the nine available original illustrations.
106. Multi-keyword search with accent folding, category and artwork filters.
107. Quick search shortcuts, live result count and filter reset.
108. Permanent entry links, direct style and decoration anchors, and hash recovery from hidden filters.
109. Text-only and print-friendly reference layouts, accessible controls and no-script access.
110. Homepage directory and consistent guide navigation links, including recovery page.
111. Generated static HTML consistency checks, local regression tests, sitemap and release checks.

The catalog summarizes existing source-backed guides; it does not assert current App Store availability for every item. Existing artwork remains unchanged, and no new native features, screenshots, tracking, browser storage, dependencies or CI workflows are introduced. To regenerate after a source catalog edit, run `node scripts/generate-encyclopedia.mjs`, then `node scripts/generate-encyclopedia.mjs --check` and `node --test tests/encyclopedia.test.mjs tests/native-explore.test.mjs tests/discovery-navigation.test.mjs`. Real-browser layout, print, keyboard and VoiceOver remain manual checks. Run `node scripts/verify-public-release.mjs` after existing static hosting publishes; this command verifies rather than publishes.
