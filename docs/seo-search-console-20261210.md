# Search Console follow-up — December 10, 2026

Google URL Inspection reports that `/beta/` is indexed, while `/beta/en/` declares itself canonical but Google selects `/beta/`. Both serve the same English enrollment content. Consolidate their canonical and Open Graph URL on `/beta/`, point the English hreflang at `/beta/` across all locales, and remove only the explicit English alias from the sitemap. Keep `/beta/en/` functional, including explicit language selection, opt-in and sharing. All translated pages retain self-canonicals and sitemap entries.

Google also reports `Page with redirect` for the HTTP and www homepages, with the indexed HTTPS apex as the target. These are intentional; do not remove redirects or request indexing for the aliases. The alert does not list every affected URL. Review its example URLs before deciding whether any further redirect needs a fix.

Local verification: `node scripts/generate-beta.mjs --check` and `node --test tests/beta-portal.test.mjs tests/beta-interaction.test.mjs`. After manual publishing, verify status, canonical and hreflang for the root and explicit alias. Inspect the canonical root in Search Console. No CI workflow added.
