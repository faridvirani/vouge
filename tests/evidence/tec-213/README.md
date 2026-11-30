# TEC-213 browser evidence

The baseline route at `b3535000b8b46b8146c84b63b561638226518e8d` showed only an SEO heading. The implemented route was tested at `ca115af99a98a334a9c6d8dbf0f5fd8786a14d11`. Before and after viewport captures start at scroll position zero with reduced motion enabled. The full-page captures show the FAQ collapsed. Tablet and phone checks used touch-capable browser contexts.

| Viewport | Baseline | Implementation | Full implemented page |
| --- | --- | --- | --- |
| 1440 × 900 | [Before](before-1440.jpg) | [After](after-1440.jpg) | [All sections](full-1440.jpg) |
| 768 × 1024 | [Before](before-768.jpg) | [After](after-768.jpg) | [All sections](full-768.jpg) |
| 390 × 844 | [Before](before-390.jpg) | [After](after-390.jpg) | [All sections](full-390.jpg) |

The attached mockup defines the section order and artwork composition. The shared Vouge shell follows the existing application, and the [TEC-102 audit](../tec-102/README.md) supplies the Avista style and responsive reference. At desktop the hero is split, the overview and reporting sections use three columns, and the process runs horizontally. At tablet the hero artwork follows the actions and stacked sections keep room for cards and tool marks. At phone width, the overview, service cards and reporting section stack, with two process steps and three tool tiles per row.

The blocker-thread decision approved original replacements for the hero, workspace and dashboard. It also directs the page to keep the results and case-study layout with factual, non-numeric text until verified claims are available. The results panel therefore names reporting measures, and SEO in Practice describes how the team works with search data. The reporting section has no unsupported case-study link. The SEO route uses the shared footer with site navigation and a real Contact destination. Existing demo newsletter, social, email and privacy destinations are omitted on this route.

## Artwork and tool marks

These originally generated assets were made with the built-in image generation tool, then resized and converted to WebP for the page. Each prompt is listed with its output.

- [Hero](../../../public/service-seo/hero.webp) — Wide 2.5:1 premium photoreal 3D website hero asset. Large open silver laptop at left center, screen with dark abstract orange line chart, no digits or scale labels. At right a realistic silver magnifying glass angled down right with exactly SEO inside lens in white. Black and deep red background with fiery orange fine wave threads, dramatic red studio lighting. Subjects fill frame.
- [Workspace](../../../public/service-seo/workspace.webp) — Wide 2.1:1 editorial photograph. Over-the-shoulder side view of a dark-haired SEO analyst in black at left, reviewing a large desktop search results screen on right. Warm contemporary office with plants and amber practical lighting, natural candid look. No legible brand or text.
- [Dashboard](../../../public/service-seo/dashboard.webp) — Wide 2.4:1 product mockup photo. Silver open laptop on dark workspace, positioned right of center, showing an abstract orange line graph on charcoal analytics dashboard. No numbers, percentages, scale labels or legible text. Charcoal nearly black backdrop, soft directional amber light.

The tool marks identify the named products. Google Analytics and Search Console are from [Iconify Logos](https://icon-sets.iconify.design/logos/). Semrush is from [Simple Icons](https://simpleicons.org/). Ahrefs and Moz use their branded artwork. The Screaming Frog icon is sourced from Decodo. Confirm applicable vendor permissions before publication. [Ahrefs media kit](https://ahrefs.com/logo) · [Moz](https://moz.com/) · [Decodo integration](https://decodo.com/integrations/screaming-frog) · [Screaming Frog terms](https://www.screamingfrog.co.uk/terms-of-use/)

## Verification scope

Chromium ran against the local production build. The browser blocked unexpected network traffic and mocked the Contact page’s Google Maps embed. The existing Contact form runs as a browser-only simulation. The trial exercised validation, correction, pending and local completion with synthetic input. **API mocked; no real API/database used.** The receiving endpoint, recipient, spam protection and delivery verification remain Contact release dependencies.
