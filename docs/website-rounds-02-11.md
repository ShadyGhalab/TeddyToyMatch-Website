# Teddy Dreams website — additional rounds 2–11

These changes build on merged PR #26 and use the exact same iOS source snapshot `ca1c77872d660cae88e90e256d51b2ac9f001920` (2.1.0 / build 34). Public deployment and the live store version could not be verified; the public home and App Store requests failed. New detailed features are labeled as source previews, not release claims.

| Round | Change |
| --- | --- |
| 2 | Focused homepage navigation and illustrated discovery cards |
| 3 | Gameplay handbook: six bear types, three bonuses and all six combinations, four obstacles and five special rules |
| 4 | Complete 11-style wardrobe, source-backed unlocks and skill sets; supporter-only Founder distinguished |
| 5 | Dream Journal, Daily Dream, collectible room decorations and memories |
| 6 | Learning tools and isolated practice explanations |
| 7 | Dedicated VoiceOver instructions, board navigation, Board Explorer and feedback |
| 8 | Compact mobile hero, touch-friendly guide navigation, screenshot rail guidance, responsive FAQ |
| 9 | Canonical guides, metadata, honest game and breadcrumb structured data, robots and sitemap |
| 10 | Safe local screenshot-staging script and provenance, with no automatic publication |
| 11 | Local regression tests and validation instructions; no Actions workflows |

## Artwork and content
The 18 additional artwork PNGs were transferred byte-for-byte; see `native-explore-artwork.json` for source paths and Git blob SHAs. The four new guide pages use real native artwork, not fake screenshots. Existing beta routes, enrollment details, artwork checksums, mini-demo and screenshot dialog are preserved. The new guide pages are English; existing localized Android beta pages remain as before.

## Screenshot and video boundary
The 3.9–4.6 MB iOS PNGs and a 2.4 MB Android store image could not be retrieved by the connection (empty content). The 25 MB gameplay video was not copied. The old gallery is explicitly marked as older native captures; do not hotlink private files or create fake captures.

On a Mac with a local iOS checkout:
```sh
node scripts/stage-native-screenshots.mjs --ios ../Teddy-Bear-Puzzle-game --out /tmp/teddy-native-review
```
The script checks six expected portrait PNG headers, uses macOS `sips` to stage 900px-wide JPEGs, checks JPEG signature/dimensions/aspect ratio and writes a source commit/checksum manifest. It refuses to write within either repository or over an existing directory. Review each image visually and confirm the actual release/build represented. Then deliberately update homepage captions and paths; do not replace the Android beta artwork without adjusting its generator and checksum tests. This script is a staging tool, not a simulator capture or publishing workflow. A genuine gameplay video should similarly be reviewed, compressed locally, and captioned before publishing.

## Local verification
```sh
node scripts/generate-beta.mjs --check
node --test tests/beta-portal.test.mjs tests/beta-interaction.test.mjs tests/native-explore.test.mjs
python3 -m http.server 8765
```
Review at `http://localhost:8765/` and each new guide at 320, 390, 768 and desktop widths. Check keyboard navigation, 200% zoom, reduced motion, VoiceOver/Safari, menu collapse, screenshot dialog, browser demo, all external links, and actual store/deployment state. No browser rendering, local Node test execution, sips conversion or device-level accessibility certification is claimed by this commit.
