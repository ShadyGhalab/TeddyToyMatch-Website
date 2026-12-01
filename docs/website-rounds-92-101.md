# Website rounds 92–101

92. Optional session-scoped checklist saving and restoration.
93. Validated versioned activity-only storage format and storage-failure handling.
94. Explicit disable-and-clear saved-copy control.
95. Portable backup creation and clipboard/manual-copy fallback.
96. Preview and merge imports without removing existing checkmarks.
97. Focus on one learning path while retaining overall progress.
98. Resume-next-activity summary based on the focused path.
99. Visible checked-state styling and print status.
100. Accessible control labels, focus handling and scoped website privacy notice.
101. Regression coverage and updated release checks.

Saving is off by default. If enabled, session storage is scoped to the browser's tab/session and may survive session restoration. Backups contain only known activity IDs; no network upload, native sync, new dependencies or CI workflows. Native policy text is preserved; the added website notice describes only this checklist feature.

Run `node --test tests/player-hub.test.mjs tests/player-hub-session.test.mjs tests/native-explore.test.mjs` locally. Test session storage blocked/enabled, reload and browser Back/Forward, import/copy fallback, focus and print rendering, keyboard and VoiceOver. Run `node scripts/verify-public-release.mjs` after existing static hosting publishes. The script does not publish.
