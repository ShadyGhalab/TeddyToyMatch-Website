# Search Console indexing follow-up — December 4, 2026

Search Console (December 3) reported *Page with redirect* and *Duplicate without user-selected canonical* for teddytoymatch.com.

- Added `.nojekyll`, as on the sibling sites. Without it GitHub Pages runs Jekyll, whose default plugins render Markdown such as `README.md` into extra HTML pages with no canonical. HTML output is unchanged (no page has front matter or Liquid).
- `privacy.html` linked to `index.html`, a crawlable duplicate of `/`. It now links to `/` and `/#…`, and has Open Graph and X card tags.
- The eight localized beta pages are indexable, self-canonical and in the `/beta/` hreflang cluster, so they were added to `sitemap.xml` (22 URLs).
- Every page used the 478 KB app icon as its header logo and favicon. They now use `assets/game/app-icon-192.png` (72 KB); the generators emit the same path.
- Hand-written pages show WebP copies of 40 heavy images (10.9 MB to 2.9 MB). Generated `beta/` and `encyclopedia/` pages are unchanged.
- English meta descriptions on dream-journal, how-to-play, updates and wardrobe were expanded from page facts.

Benign by design (no change needed): `http://` → `https://` and `www.` → apex redirects, directory URLs without a trailing slash, the extensionless alias GitHub Pages serves for `*.html` files, and query-string variants that carry a canonical.

Manual follow-up for the owner: confirm **Enforce HTTPS** is on in the repository's Pages settings, publish through the existing manual workflow, then use **Validate fix** on each reason in the Search Console page-indexing report. No traffic or ranking change is guaranteed.
