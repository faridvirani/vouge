# TEC-195 Services verification

The baseline is `119ad05cee5819a5b34c06fababcb2d867f50956`. The baseline screenshots start at Portfolio, the next section at the insertion point. The implementation and live reference screenshots start at Services. Captures use 1440 × 900, 768 × 1024, and 390 × 844 Chromium viewports. API mocked; no real API/database used. The browser allowed local page and asset requests and blocked unexpected traffic.

## Live reference observations

Before implementation, Chromium recorded [Avista Home 01 One Page](https://themexriver.com/wp/avista/home-01-onepage/) at all three widths. The [TEC-102 captures and measurements](../tec-102/README.md) and the two TEC-195 reference attachments established the visual baseline. The desktop take captures scroll entry, Web Design & Development hover, direct transfer to Digital Marketing, pointer exit, and focus. [Selected recording frames](reference-motion-frames.jpg) show the first two cards and their transitions.

- The reference used a 500 ms cubic-bezier(0.23, 1, 0.32, 1) transition. The image stayed centered and cover-cropped as the panel rounded into a pill. The image faded to 20% opacity over black. The resting title slid out upward and the white title and diagonal arrow entered from below. The number turned orange. Chips, icons, dividers and row boxes held position. Moving between cards reversed the first transition as the second began.
- The heading and individual rows revealed on entry and stayed visible through exit and re-entry. The desktop first row measured 1296 × 211 px and its resting card measured 764 × 81 px. At 768 px the row stacked the chips above the card and hid the ornament. At 390 px the intro photo moved below the heading and the card number was hidden.
- The reference focus and narrow touch samples did not show a persistent image panel. Vouge provides the complete panel on keyboard focus with a separate outline. A tap follows the link directly, with press feedback, and reduced motion applies the final panel state immediately.

## Implementation comparison

- Desktop preserves the split intro, 20 px row corners, chip wrapping, icons and fixed card footprint. The Vouge header and business copy reflect the existing site. The darker resting number improves legibility.
- Tablet preserves the stacked card geometry and keeps the number visible. Mobile uses the reference's stacked heading, photo and CTA and hides decorative ornaments and numbers.
- Local checks exercised all four hover states with fixed row dimensions, keyboard focus and Enter, and direct touch navigation at 768 and 390 px. App Design Support links to the existing Services landing page. Web Design & Development links to Web Design. No service routes were added.

## Artwork before publication

The supplied decision approves the exact Avista intro photo, four panel images and four icons for this preview. The original source URLs and intrinsic dimensions are listed in the [TEC-102 asset inventory](../tec-102/assets.json) under `s1-img-1.webp`, `s1-card-img-1.webp` through `s1-card-img-4.webp`, and `s1-logo-1.webp` through `s1-logo-4.webp`. Publication requires a record of the applicable licence or written rights-holder permission for these nine files. The assets are colocated with a development-only component and kept outside the public directory.
