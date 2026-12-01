# Rounds 52–61 — replayable Strategy Workshop
52. Daily three-lesson trail derived from the eight verified classic puzzles.
53. Deterministic UTC date selection and axis-preserving reflected boards.
54. Date picker, today's challenge and classic mode.
55. Separate tab-memory results for classic and current daily date.
56. Copyable canonical date-specific challenge links and manual clipboard fallback.
57. Per-lesson solved status and results review at any time.
58. First-try, hint-free solve count and recap.
59. Text-only board view, five textual rows and Escape selection clearing.
60. Responsive controls and contextual links from homepage, obstacle academy and handbook.
61. Leap-year regression tests and public deployment markers.

Daily puzzles are remixes, not new native levels. Date links use a stable v1 seed. Changing the selected daily date clears its former results; switching mode resets the current board. No backend, native progress, analytics, dependencies, storage or CI workflow. Existing original artwork reused.

Local checks: `node --test tests/daily-trail.test.mjs tests/strategy-workshop.test.mjs tests/native-explore.test.mjs`. Serve the static site locally and test date inputs, clipboard fallback, keyboard, touch and VoiceOver. Run `node scripts/verify-public-release.mjs` after existing static hosting publishes. The script checks, but does not publish.
