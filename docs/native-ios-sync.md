# Native iOS homepage sync — 2026-12-01

Source: [Teddy-Bear-Puzzle-game at ca1c778](https://github.com/ShadyGhalab/Teddy-Bear-Puzzle-game/tree/ca1c77872d660cae88e90e256d51b2ac9f001920), iOS project version 2.1.0, build 34. This is a repository snapshot, not evidence of the live App Store version. The development preview distinguishes implementation from published availability.

## Artwork provenance
All eight PNGs are byte-identical copies from `TeddyBear/Assets.xcassets/` at that commit. Destination blob hashes matched the source hashes. The hero is an illustrated composition, not a screenshot. Three existing environment JPEGs are also native artwork, not screen captures.

| Website file | Native asset path | Git blob SHA |
| --- | --- | --- |
| `assets/game/native/pillow-pop.png` | `PillowPop.imageset/pillow-pop.png` | `3a9f51c599846efb115777c7c4af045e8e8ba4bf` |
| `assets/game/native/honey-heart.png` | `HoneyHeart.imageset/honey-heart.png` | `ee00088e75309371aa4cf93840549ff7a26ed055` |
| `assets/game/native/pajama-teddy.png` | `PajamaTeddyStyle.imageset/pajamateddystyle.2x.png` | `4c662b2778f95b21d70b60dad451b03bda424d2f` |
| `assets/game/native/star-wizard-teddy.png` | `StarWizardTeddyStyle.imageset/starwizardteddystyle.2x.png` | `2d17acec5997f745a6bb472c84d1bdde3c2c0595` |
| `assets/game/native/nightlight-teddy.png` | `NightlightTeddyStyle.imageset/nightlightteddystyle.2x.png` | `0805e8d69628cff1fa3ff6aa676329a7e5734c1f` |
| `assets/game/native/room-lantern.png` | `RoomLantern.imageset/RoomLantern@2x.png` | `26e41c98fb8a20b376ad28ca79bf1e934cf0d94a` |
| `assets/game/native/room-quilt.png` | `RoomCozyQuilt.imageset/RoomCozyQuilt@2x.png` | `1293892d3fe089598489a57c473bd81ee0e4737f` |
| `assets/game/native/falling-star.png` | `FallingStar.imageset/falling-star@2x.png` | `a5f6673e1746fd494cdb13a7db98a42c59f86d53` |

## Source coverage
- `TeddyGameTheme.swift` / `TeddyGameUI.swift`: cream, honey gold, plum and ink; stitched fabric, layered buttons.
- `TeddyMainMenuView.swift`, `TeddyJourneyHubView.swift`, `PlayerTeddyStyle.swift`: Journey, Daily, journal, memories, wardrobe, room.
- `SpecialLevelType.swift`, `ToySpecial.swift`, `TeddyBooster.swift`: rules and bonuses (Limited Moves is not a time limit).
- `TeddyGuideScreen.swift`, `TeddySettingsView.swift`, `TeddyMatchGameView.swift`, `TeddyBoardVoiceOver.swift`: learning, practice, encyclopedia, board explorer and announcement order.

## Remaining screenshot work
The six full-resolution English store PNGs under `fastlane/screenshots/en-US/` are 3.9–4.6 MB each. The connector returned an empty payload for the first PNG; do not hotlink private files or fabricate captures. Keep the existing ten optimized JPEGs and their truthful provenance note until a verified replacement is available. On a Mac with both repositories checked out, capture current gameplay, journal, wardrobe, room, Daily, learning and accessibility screens. Convert verified images locally with `sips -s format jpeg -s formatOptions 86 --resampleWidth 900 SOURCE.png --out DEST.jpg`, inspect every image and update the rail captions and paths together. Existing beta gallery checksums must remain unchanged unless its generator and tests are updated deliberately.

## Checks
Static checks before committing: unique IDs, all fragment targets, native artwork references, ten gallery links, 16 mini-game cells, dialog and privacy link. The existing JS and Android beta routes remain unchanged. No CI workflow added. Run locally: `node scripts/generate-beta.mjs --check`, `node --test tests/beta-portal.test.mjs tests/beta-interaction.test.mjs`, and preview via `python3 -m http.server 8765`. Browser layout, real-device accessibility, live App Store availability and public deployment were not verified.
