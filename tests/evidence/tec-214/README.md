# TEC-214 Digital Marketing review evidence

The baseline at `36dc1f59aff0399840c77e667f74931a30479bba` renders a single heading at the Digital Marketing route. The implementation at `0bc7236c06b71ea382164b9a3d93dee10d92277d` adds the complete service page. Both captures start at scroll position zero at each viewport with reduced motion enabled. The full-page views show the accordion collapsed. Tablet and phone used touch-capable browser contexts.

| Viewport | Baseline | Implementation | All sections |
| --- | --- | --- | --- |
| 1440 × 900 | [Before](before-1440.jpg) | [After](after-1440.jpg) | [Full page](full-1440.jpg) |
| 768 × 1024 | [Before](before-768.jpg) | [After](after-768.jpg) | [Full page](full-768.jpg) |
| 390 × 844 | [Before](before-390.jpg) | [After](after-390.jpg) | [Full page](full-390.jpg) |

The attached [TEC-214 mockup](https://linear.app/techters-marketing/issue/TEC-214) supplies the campaign-specific section order and composition. The [TEC-102 Avista audit](https://github.com/Techters-Marketing/vouge-web-design/blob/ec55ed7a95f87aa9896379b2ffe1e9b018e4f589/tests/evidence/tec-102/README.md) supplies the 1440, 768 and 390 px homepage context. The service page uses the mockup's light FAQ panel and keeps the accordion behavior of Vouge's homepage. It uses the Vouge shell, the shared service footer and the homepage inquiry form. The footer provides the site navigation and Contact link, with demo newsletter and social links omitted as on the SEO page. At desktop, the artwork sits alongside the hero copy, and the overview and reasons use three columns. At tablet, the artwork follows both hero actions and the benefits and reasons get a separate row. At phone width, the content and service cards stack, and the process and results use two columns.

## Artwork and marks

The built-in image generation tool created the three scene images using the attached mockup as a composition reference. All are optimized WebP files.

- [Hero](../../../public/service-marketing/hero.webp) — Photorealistic wide 2:1 dark red modern office, black and crimson horizontal blinds, wooden desk, complete silver laptop with an orange rising column chart and generic grid, mug and small plant at left, warm blurred rightmost quarter reserved for separately rendered marks. No readable numbers, embedded logos or webpage copy.
- [Team](../../../public/service-marketing/team.webp) — Photorealistic wide 2:1 candid scene of four marketing colleagues around one laptop, warm industrial lighting, foliage and one burnt-orange shirt. Frame all faces and laptop. No logo or typography.
- [Campaign](../../../public/service-marketing/campaign.webp) — Photorealistic wide 2:1 close-up of a hand holding a tilted black smartphone showing a burnt-orange sample sneaker ad, with a blurred plant and laptop. No brand logos.

The six platform marks come from [Iconify Logos](https://icon-sets.iconify.design/logos/). Review the generated scene crops and vendor mark usage before publication. Review figures appear in the local development build and the review screenshots, clearly marked illustrative. The production build uses descriptions of the measures.

## Inquiry verification

**API mocked; no real API/database used.** Chromium used synthetic form data and denied unexpected traffic. The unchanged shared form simulates inquiries in the browser. Verify any future backend against its approved recipient, request contract, spam protection and delivery requirements. A server failure and retry scenario requires a backend contract. The browser check covered correction after invalid input, pending state, duplicate submission protection and local completion.
