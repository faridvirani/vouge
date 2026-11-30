# TEC-215 Branding & Creative Design

The [Linear ticket and its attached mockup](https://linear.app/techters-marketing/issue/TEC-215) define the section order and branding compositions. The mockup is a single 941 × 1672 image. The [TEC-102 audit](../tec-102/README.md) supplies responsive and interaction references for the shared Avista-derived patterns. The contact section and the Vouge header and footer use the existing site components.

## Capture setup

| CSS viewport | Before | After | Full detail |
| --- | --- | --- | --- |
| 1440 × 900 | [Placeholder](before-1440.jpg) | [Page entrance](after-1440.jpg) | [All sections](full-1440.jpg) |
| 768 × 1024 | [Placeholder](before-768.jpg) | [Page entrance](after-768.jpg) | [All sections](full-768.jpg) |
| 390 × 844 | [Placeholder](before-390.jpg) | [Page entrance](after-390.jpg) | [All sections](full-390.jpg) |

All entrance screenshots show `/services/branding` at the top of the route in Chromium, with reduced motion, the FAQ closed and the dev indicator hidden. The base is `2139f4bc5d03d9504771379c21b8d0711cc15ece`. The reviewing PR pins the screenshot URLs to its live head. The tablet and mobile layouts adapt the single desktop mockup with stacked or reduced-column grids. The concept project cards stay in reading order, and keyboard and touch users have the same CTA and FAQ controls.

The full-page captures were refreshed after the View All Projects decision. The before captures still show the same base revision. The after entrance captures were retained because the repair only affects the projects section below each entrance viewport. Comparing the old and new full-page captures confirmed no visible entrance change at all three widths.

API mocked; no real API/database used. Chromium intercepted the Google Maps embed and blocked all unexpected remote requests and application API traffic. The shared contact component uses a browser-only demo timer. There is no request or server failure/retry state to exercise. Recipient, spam protection and actual delivery remain unverified production dependencies.

## Artwork

Built-in ImageGen prompts produced original raster assets in `public/service-branding/`. The deliverable and project sheets were split into individual WebP assets. Vouge’s existing logo remains in the shared shell.

| Files | Prompt subject and composition |
| --- | --- |
| `hero.webp` | Veyra brand-kit still life with mountain-art laptop, orange paper bag, black box and cup, notebook, orange pen and printed cards on a red-black set. |
| `team.webp` | Three studio designers in black reviewing orange and black brand proofs at a desk, with mountain design studies on the wall. |
| `approach.webp` | Veyra laptop, phone, dark bottle and packaging with orange and ivory stationery on a walnut table. |
| `logo-suite.webp`, `typography.webp`, `color-palette.webp`, `brand-book.webp`, `stationery.webp`, `social-templates.webp`, `packaging.webp`, `digital-assets.webp` | Eight Veyra product photos in a contact sheet. Mountain mark, Inter type sample, color chips, brand guide, stationery, phone, carton and laptop. |
| `novara.webp`, `pinecrest.webp`, `fluxar.webp` | Three illustrative compositions showing a cream Novara tote, gold Pinecrest façade signage and a purple Fluxar laptop screen. |

The reference's red-black strip treatments use CSS gradients. Project concepts have no individual case-study destinations. View All Projects stays visible as a disabled button in development and production, per the approved decision. Its destination will be decided in a follow-up. [TEC-193](https://linear.app/techters-marketing/issue/TEC-193) tracks publication rights for the homepage demo portfolio.
