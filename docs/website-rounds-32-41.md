# Website rounds 32–41

32. Searchable 20-world atlas.
33. Original illustration-only filter, direct chapter anchors and readable empty results.
34. Room decoration planner: four native slots, all 12 catalog items.
35. Budget calculation and chapter prerequisites, without claiming native ownership.
36. Illustrated room preview using existing original game artwork; no native screenshot claims.
37. Side-by-side comparison of all 11 teddy styles.
38. Journey-win next-unlock guidance; supporter style kept separate.
39. Mobile layout, focus, static fallback, live result announcements.
40. Updated homepage discovery and existing guide links, preserving public canonicals.
41. Local tests, static release identifier and public-site verification command.

The catalog is transcribed from the existing source-backed native guide and checked against its 20 chapters, nine illustrations, 12 decorations and 11 characters. No new native artwork files or screenshot claims, purchases, browser storage, analytics, dependencies, native changes or repository-defined Actions workflows. Chapter reached and sparks are hypothetical manual inputs.

Local validation: `node --test tests/collection-tools.test.mjs tests/native-explore.test.mjs`. Serve with `python3 -m http.server 8765` and check mobile/desktop views, keyboard and screen-reader access. After existing Pages/hosting publishing, run `node scripts/verify-public-release.mjs` to verify public release content. It does not publish or trigger a workflow. Full filesystem-based Node tests and real browser checks remain separate.
