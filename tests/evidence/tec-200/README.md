# TEC-200 Partners artwork

The project owner approved integrating the four linked original WebPs in PR #38. The homepage serves the source files directly from `public/images/partners/`.

Production publication requires documented rights for all four WebPs on vougewebdesign.com. The [Avista listing](https://themeforest.net/item/avista-digital-agency-portfolio-wordpress-theme/60927979) and [ThemeForest Regular License terms](https://themeforest.net/licenses/terms/regular) identify the commercial theme and its general terms. The ticket contains source links and implementation approval. The release owner still needs a licensed package or written rights-holder confirmation that explicitly covers the four demo images in this Next.js site.

| Layer | Linked source | Native size |
| --- | --- | --- |
| Rear cloud | [p1-cloud-2.webp](https://themexriver.com/wp/avista/wp-content/uploads/2025/10/p1-cloud-2.webp) | 305 × 223 |
| Rocket | [p1-rocket.webp](https://themexriver.com/wp/avista/wp-content/uploads/2025/10/p1-rocket.webp) | 191 × 354 |
| Front cloud | [p1-cloud.webp](https://themexriver.com/wp/avista/wp-content/uploads/2025/10/p1-cloud.webp) | 421 × 307 |
| Curved arrow | [p1-arrow.webp](https://themexriver.com/wp/avista/wp-content/uploads/2025/10/p1-arrow.webp) | 57 × 72 |

## Comparison

Read-only captures from [Avista Home 01 One Page](https://themexriver.com/wp/avista/home-01-onepage/) were taken on 2026-11-23 after consulting the [TEC-102 audit](../tec-102/README.md). The desktop overview aligns the heading at 150 px from the viewport top. Desktop midpoints align each scene at 40% of the viewport height. Avista hides the scene below 1200 px, so the tablet and mobile reference shots show the heading and grid. At those widths the paired Vouge captures align the illustration below the grid at 43% of the viewport height.

| Viewport | Reference | Production before | Production after |
| --- | --- | --- | --- |
| 1920 × 1080 | [Overview](reference-1920.jpg) · [Midpoint](reference-mid-1920.jpg) | [Before](before-1920.jpg) | [After](after-1920.jpg) · [Midpoint](mid-1920.jpg) · [Settled](settled-1920.jpg) · [Reduced motion](reduced-1920.jpg) |
| 1440 × 900 | [Overview](reference-1440.jpg) · [Midpoint](reference-mid-1440.jpg) | [Before](before-1440.jpg) | [After](after-1440.jpg) · [Midpoint](mid-1440.jpg) · [Settled](settled-1440.jpg) · [Reduced motion](reduced-1440.jpg) |
| 768 × 1024 | [Overview](reference-768.jpg) | [Before](before-768.jpg) | [After](after-768.jpg) · [Midpoint](mid-768.jpg) · [Reduced motion](reduced-768.jpg) |
| 390 × 844 | [Overview](reference-390.jpg) | [Before](before-390.jpg) | [After](after-390.jpg) · [Midpoint](mid-390.jpg) · [Reduced motion](reduced-390.jpg) |

The implementation uses a 350 px desktop scene and the reference's 191 px rocket width. The rocket starts translated 100 px right and 300 px down and rotated −30°. The clouds start 150 px apart from their respective resting positions in opposing directions. At the matched desktop midpoint, the live reference has about 30 px of cloud travel remaining and about 30 px horizontal and 91 px vertical rocket travel remaining. The implementation reproduces those measured offsets within one pixel. The sampled settle point has identity transforms. At that scroll offset the desktop rocket is above the viewport. The reduced-motion still shows the settled rocket at the midpoint scroll position.

The narrow layout keeps the existing below-grid placement and scales travel and art to the scene width. The test checks both callout lines, the absence of new focus targets, the resting rocket's clearance at the top of the narrow scene and document width at every sampled state. At each width reverse scroll matches the forward midpoint and reduced motion matches the settled transforms. The desktop illustration can pass behind the site's fixed navigation as it scrolls.

## Reproduce the production-build check

Build with Node 22 and start the production server on `127.0.0.1:32801`. Set `TEC200_PLAYWRIGHT` to the absolute path to Playwright’s `index.mjs`, `TEC200_CHROMIUM` to the local Chromium executable, and `TEC200_OUTPUT` to the output directory.

```sh
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 32801
# In a separate shell with the capture variables set:
node tests/evidence/tec-200/capture.mjs
```

Playwright checks the locally served artwork and blocks API and off-origin traffic. The test fails on unexpected traffic. No real API or database was used.

The before screenshots come from production build `33ae685fc6794c1417c53dd4e4571415d9f9dda2`. The Partners code and assets in that baseline are identical to the previous PR head, which added only evidence. The inherited before and live-reference captures retain the same viewport and alignment as the new comparisons.
