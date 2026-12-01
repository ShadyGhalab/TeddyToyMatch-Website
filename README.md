# Teddy Dreams Website

Official static website for Teddy Dreams (formerly Teddy Toy Match), a cozy teddy bear puzzle adventure for iPhone and iPad.

Domain: https://teddytoymatch.com

App Store: https://apps.apple.com/us/app/teddy-toy-match/id6774041961

## Contact

- Support@teddytoymatch.com
- Feedback@teddytoymatch.com

## Android beta testing

Share https://teddytoymatch.com/beta/ for the Teddy Dreams Android test (package `com.tendonlife.teddybear`). The page uses the same general Google Group, `alpha-android-testers@googlegroups.com`, as other Android games, but only includes Teddy Dreams enrollment and installation links. No email addresses are collected by the site.

Before promoting the page, confirm the exact group and testing URL in the game's Google Play Console closed testing track, preserve existing tester eligibility, and verify enrollment with a non-owner account. The site's existing static hosting configuration serves `beta/index.html` at `/beta/`; verify public deployment after merging. Run `node --test tests/beta-portal.test.mjs` to check the HTML links, local assets, and enrollment instructions.

### Localized beta invitations

The beta landing page has 8 language editions matching the game's supported locales. The default `/beta/` page selects a supported browser language; explicit language routes such as `/beta/de/` are stable shareable links and never auto-redirect. Arabic uses RTL layout. Static English and all translated enrollment links work without JavaScript. Update `scripts/beta-content.mjs`, then run `node scripts/generate-beta.mjs` to regenerate the checked-in HTML; `node scripts/generate-beta.mjs --check` verifies freshness. Run `node --test tests/beta-portal.test.mjs` to verify language coverage, links, artwork and game isolation. Translation copy is provided in full, but native-speaker review and real-device checks are still recommended.

### Invitation experience

The beta page links directly to Google Groups, Google Play opt-in and installation in separate tabs/apps, and returning group members can go straight to the opt-in page. The self-reported enrollment checklist and manually selected language are stored in browser local storage only; they are never sent to a server and do not verify Google Play status. The checklist is optional, resettable and independent of language. A static QR code encodes the canonical `https://teddytoymatch.com/beta/` URL; native sharing, copy and WhatsApp/Telegram links are user-triggered. No external QR service or analytics is used. All translations are in `scripts/beta-content.mjs` and `scripts/beta-invitation.mjs`. Regenerate and check pages with `node scripts/generate-beta.mjs` and `node scripts/generate-beta.mjs --check`. Run `node --test tests/beta-portal.test.mjs tests/beta-interaction.test.mjs` to check the static output and interaction behavior. Actual tester access remains dependent on Google Play Console permissions and release status.

### Enrollment-first beta invitation

The hero and first three actions lead to the Google Group, Play opt-in and installation. The next-action button changes only on user-confirmed checklist state. Store artwork is below enrollment, and all new instructions are localized. The page explains that unpublished releases, account mismatch and an existing internal test may prevent closed-test access. A personal .ics reminder uses the tester's actual opt-in date (14 calendar days later); it does not verify Google's eligibility or automatically enroll anyone. The feedback mailto link opens a prefilled, editable bug-report template. No remote analytics, account data, auto-enrollment, or fabricated tester/release counts are introduced. Owner must confirm closed-test release and group configuration in Play Console.

Artwork provenance is in `scripts/beta-funnel.mjs`. Teddy's full-resolution Google Play phone screenshots were too large for the connector; the three existing optimized App Store web screenshots are reused without modification. The Play feature graphic is copied directly from the game repository. Store imagery may differ from the test build and may be English. Source blobs are checksum-checked by the portal tests. `node scripts/generate-beta.mjs --check` verifies all localized static pages.

### Complete store gallery

All ten existing optimized store-derived phone screenshots are displayed in their original numbered order. The original Google Play feature graphic remains above the enrollment area. The gallery is keyboard-focusable, horizontally scrollable, lazy-loaded, and supports opening the full existing web image. It appears below enrollment steps on every localized invitation route. The larger original Google Play phone PNGs could not be imported through the available connector; the gallery uses the existing web-ready store screenshots without modification. Existing screenshot language and test-build content may differ from the page locale. Asset paths and Git blob checksums are recorded in `scripts/beta-funnel.mjs`.

### Personal invitation and optional testing adventure

The personal developer message explains why honest testing helps the Android launch; the founding-tester invitation explicitly separates joining the Google Group from accepting the Google Play test. No reward, artificial scarcity, verified count or special entitlement is promised. The optional six game-specific activities (days 1, 3, 5, 7, 10 and 14) are suggestions, not extra conditions or verified progress. The feature-suggestion link opens a draft email, and the original feedback and enrollment links are unchanged. Teddy Dreams keeps its own game gallery and does not link to another game's browser preview. All copy lives in `scripts/beta-community.mjs`, including each supported language. No new remote services or analytics are introduced. The existing screenshot gallery, local enrollment checklist and calendar reminder remain in place.


## Homepage screenshot and accessibility refresh (2026-11-30)

The homepage uses the ten existing optimized App Store web JPEGs in `assets/screenshots/app-store-web/`. They are linked at full available size and displayed without cropping in the screenshot rail. All paths were checked against this repository. Accessibility copy follows the existing [app metadata](https://github.com/ShadyGhalab/Teddy-Bear-Puzzle-game/blob/main/fastlane/metadata/en-US/description.txt); unreleased Board Explorer, Settings accessibility fixes and version-specific changes are not promoted as shipping features. The app's 2.0.1 release note requires native verification before distribution. The larger new PNGs in the app repository have not been transferred or visually reviewed here.

Preview with `python3 -m http.server 8765` and inspect the homepage at desktop and mobile widths, keyboard navigation, screenshot opening and image fit. Existing Android beta links, privacy and support remain unchanged. No live release or deployment is implied.


## Local-only website validation

To conserve GitHub Actions minutes, this website has no repository-defined CI workflows. Run the existing checks locally when needed:

```sh
node scripts/generate-beta.mjs --check
node --test tests/beta-portal.test.mjs tests/beta-interaction.test.mjs
python3 -m http.server 8765
```

Preview at http://localhost:8765. The existing hosting configuration is unchanged; GitHub-managed Pages publishing, if configured separately, is not controlled by this removed validation workflow.


## Native iOS homepage sync (2026-12-01)

The homepage now uses the native app’s stitched-fabric visual language and eight byte-identical native artwork files. See [the source snapshot, artwork checksums and screenshot refresh instructions](docs/native-ios-sync.md). The ten existing screenshots remain explicitly identified as older captures; development features are labeled separately from live App Store availability. No new Actions workflow.


## Expanded native game guides

Four standalone guides now cover gameplay, the wardrobe, Dream Journal and VoiceOver. See [rounds 2–11](docs/website-rounds-02-11.md) and [native artwork provenance](docs/native-explore-artwork.json). Run the new local-only `node --test tests/native-explore.test.mjs` alongside the existing beta tests. Stage current source screenshots with `node scripts/stage-native-screenshots.mjs --ios PATH --out NEW_REVIEW_DIRECTORY` on macOS, then review and update the gallery manually. No CI workflows are introduced.


## Release and interactive guides (rounds 12–21)

The site reflects the public App Store 2.1.0 listing with distinct source-preview notes. See [rounds 12–21](docs/website-rounds-12-21.md), the complete chapter and room collection, and the Dream Lab/wardrobe filters. Use `node --test tests/*.test.mjs` for local checks. No new Actions workflows.

## Collection discovery and release verification (rounds 32–41)

Search the dream atlas, plan hypothetical room decorations and compare teddy skills. See [rounds 32–41](docs/website-rounds-32-41.md). Run `node --test tests/collection-tools.test.mjs` locally and `node scripts/verify-public-release.mjs` after existing static hosting publishes. No new CI workflows.

## Obstacle Academy (rounds 42–51)

Six goal-focused browser lessons and a four-direction gravity explorer use existing native artwork. See [rounds 42–51](docs/website-rounds-42-51.md). Run `node --test tests/obstacle-academy.test.mjs` and verify published content using `node scripts/verify-public-release.mjs`. No new CI workflows.

## Daily puzzle trails (rounds 52–61)

The Strategy Workshop now includes a dated three-puzzle remix, classic mode, text-board view, per-lesson recaps and explicit challenge-link copying. See [rounds 52–61](docs/website-rounds-52-61.md). Run `node --test tests/daily-trail.test.mjs` locally. No new CI workflows.

## Website discovery and navigation (rounds 62–71)

Search the guide directory and FAQ, filter or jump to real screenshots, and use the compact guide navigation. See [rounds 62–71](docs/website-rounds-62-71.md). Run `node --test tests/discovery-navigation.test.mjs` locally. No new CI workflows.

## Visual polish and publishing checks (rounds 72–81)

Native-art hero, first-visit pathways, screenshot grid layout and shareable screenshot links. See [rounds 72–81](docs/website-rounds-72-81.md). Local checks: `node --test tests/visual-release.test.mjs` and `node scripts/verify-public-release.mjs` after existing static hosting publishes. No new CI workflows.

## Player hub (rounds 82–91)

Four learning paths, sixteen linked activities, optional self-reported page-memory checklists and a branded recovery page. See [rounds 82–91](docs/website-rounds-82-91.md). Run `node --test tests/player-hub.test.mjs` locally. No new CI workflows.

## Player hub session and backups (rounds 92–101)

Optional same-tab session saving, copyable activity-only backups, preview-and-merge import, focused paths and resume suggestions. See [rounds 92–101](docs/website-rounds-92-101.md). Run `node --test tests/player-hub-session.test.mjs` locally. No new CI workflows.

## Encyclopedia (rounds 102–111)

Search 77 reference entries in nine topics, jump directly to guide details, and print a filtered reference. See [rounds 102–111](docs/website-rounds-102-111.md). Regenerate with `node scripts/generate-encyclopedia.mjs`, then run `node scripts/generate-encyclopedia.mjs --check` and `node --test tests/encyclopedia.test.mjs` locally. No new CI workflows.
