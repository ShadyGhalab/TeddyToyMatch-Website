# Teddy Dreams website rounds 12–21 — December 1, 2026

Built on the merged SEO work in #29. Public US App Store listing checked December 1, 2026: https://apps.apple.com/us/app/teddy-dreams-match-3-puzzle/id6774041961. The listing reports 2.1.0, designed for iPhone, iOS 18.6 minimum, eight languages, and four developer-declared accessibility features. Source reference: iOS ca1c77872d660cae88e90e256d51b2ac9f001920 (2.1.0/build 34). No claim that all source details are confirmed in the published binary.

| Round | Change |
| --- | --- |
| 12 | Confirmed release and compatibility, modern App Store links and schema |
| 13 | Native bedroom hero and release link; 343,105-byte background replaces the 1,578,137-byte map in the hero (1,235,032 fewer source image bytes, not a measured load-time improvement) |
| 14 | Dream Lab illustrates all six combinations and four gravity directions; textual coordinate alternative |
| 15 | Wardrobe search by skill/name, Journey wins and supporter-only filter |
| 16 | Twenty world identities, nine real environment illustrations |
| 17 | Complete twelve-item room collection with slots, chapter gates and sparks |
| 18 | Published VoiceOver features separated from source previews, community links retained |
| 19 | Published release history page, compatibility and sitemap integration |
| 20 | Contextual guide jump links, mobile control layout and progressive enhancement |
| 21 | Deterministic model checks, new local tests, provenance and source validation |

The lab is a fixed teaching illustration, not the native engine, not a playable native puzzle, and does not model blockers, cascades, scores or saves. The wardrobe filter uses only local form state and does not sync actual game progress. Both retain useful static descriptions without JavaScript. Ten additional original assets are byte-identical copies; see native-rounds-12-21-artwork.json. The existing beta enrollment, privacy and mini-demo remain untouched. Screenshots remain older captures. No video or updated high-resolution screenshots were imported.

Validation: 59 direct model assertions passed on the same JavaScript function bodies written to the module. Run local tests with `node --test tests/*.test.mjs`, verify beta output with `node scripts/generate-beta.mjs --check`, and preview via `python3 -m http.server 8765`. Browser/device testing, local full suite and real public URL rendering remain outstanding. No repository Actions workflows added.
