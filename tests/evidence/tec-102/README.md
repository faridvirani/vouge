# TEC-102 · Avista Home 01 Onepage audit

[Linear audit ticket](https://linear.app/techters-marketing/issue/TEC-102) · [Project](https://linear.app/techters-marketing/project/vouge-web-design-67d73b3e99cb) · [Live Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/)

The theme homepage links to the dedicated Onepage route. The captures show that route in Chromium 159.0.8154.6 on 2026-11-21 and 2026-11-22 UTC. The browser used CSS-pixel viewports, device scale 1, and touch input for tablet and mobile. The theme-author preview was used to locate the design. Application before and after evidence is inapplicable to this audit.

## Full pages and measurements

| Viewport | Full page | Tour | Geometry, computed style and interactions |
| --- | --- | --- | --- |
| 1440 × 900 | [Full page](1440/full-page.jpg) | [Scroll tour](1440/motion.webm) · [Interaction recording](1440/detail/interactions.webm) | [Measurements](1440/measurements.json) · [Interaction states](1440/detail/interaction-states.json) |
| 768 × 1024 | [Full page](768/full-page.jpg) | [Scroll tour](768/motion.webm) · [Interaction recording](768/detail/interactions.webm) | [Measurements](768/measurements.json) · [Interaction states](768/detail/interaction-states.json) |
| 390 × 844 | [Full page](390/measurement-run/full-page.jpg) | [Scroll tour](390/measurement-run/motion.webm) · [Interaction recording](390/detail/interactions.webm) | [Measurements](390/measurements.json) · [Interaction states](390/detail/interaction-states.json) |

The mobile measurement run used a fresh browser after the original process limit interrupted measurements. The earlier mobile media remain in the 390 directory. Canonical mobile section links below use the measurement run. Section stills are viewport-sized and show the section entrance after scrolling. Use the matching full-page image for the extent of tall sections and the tour for intermediate motion. The JSON `shots` map contains offsets. The header scroll-up sample used y=1150 followed by y=880. Full-page captures started at y=0 after the scroll tour and can retain effects triggered earlier in the tour.

### Page order and geometry

Each geometry pair is section document y / height in CSS pixels. Padding is desktop top / bottom. Portfolio and the next CTA overlap by 120 px.

| Section | 1440 | 768 | 390 | Desktop padding |
| --- | --- | --- | --- | --- |
| Hero | [-1 / 824](1440/as-hero-1-area.jpg) | [-1 / 808](768/as-hero-1-area.jpg) | [-1 / 896.4](390/measurement-run/as-hero-1-area.jpg) | 0px / 0px |
| About and values | [823 / 598.7](1440/as-about-1-area.jpg) | [807 / 798.5](768/as-about-1-area.jpg) | [895.4 / 1278.1](390/measurement-run/as-about-1-area.jpg) | 100px / 50px |
| Team | [1421.7 / 731.5](1440/as-team-1-area.jpg) | [1605.5 / 1208](768/as-team-1-area.jpg) | [2173.5 / 2318.9](390/measurement-run/as-team-1-area.jpg) | 30px / 0px |
| Marquee | [2153.2 / 306](1440/as-marquee-text-1-area.jpg) | [2813.5 / 306](768/as-marquee-text-1-area.jpg) | [4492.4 / 306](390/measurement-run/as-marquee-text-1-area.jpg) | 80px / 80px |
| Features | [2459.2 / 929.1](1440/as-features-1-area.jpg) | [3119.4 / 1316.9](768/as-features-1-area.jpg) | [4798.4 / 1623.5](390/measurement-run/as-features-1-area.jpg) | 0px / 0px |
| Partners | [3388.3 / 682.5](1440/as-partner-1-area.jpg) | [4436.3 / 596](768/as-partner-1-area.jpg) | [6421.9 / 1280.9](390/measurement-run/as-partner-1-area.jpg) | 80px / 70px |
| Services | [4070.7 / 1199](1440/as-services-1-area.jpg) | [5032.3 / 1348.5](768/as-services-1-area.jpg) | [7702.8 / 1637.1](390/measurement-run/as-services-1-area.jpg) | 70px / 120px |
| Portfolio | [5269.7 / 2043.5](1440/as-portfolio-1-area.jpg) | [6380.9 / 2576.8](768/as-portfolio-1-area.jpg) | [9339.9 / 2661.9](390/measurement-run/as-portfolio-1-area.jpg) | 0px / 160px |
| First CTA | [7193.2 / 1146.5](1440/as-cta-1-area.jpg) | [8837.6 / 948.9](768/as-cta-1-area.jpg) | [11881.7 / 1101.6](390/measurement-run/as-cta-1-area.jpg) | 0px / 0px |
| Testimonials | [8339.7 / 1182.4](1440/as-testimonial-1-area.jpg) | [9786.5 / 1971.2](768/as-testimonial-1-area.jpg) | [12983.3 / 2585.4](390/measurement-run/as-testimonial-1-area.jpg) | 80px / 0px |
| Pricing | [9522.1 / 2197.1](1440/as-price-1-area.jpg) | [11757.8 / 2786.6](768/as-price-1-area.jpg) | [15568.7 / 2839.7](390/measurement-run/as-price-1-area.jpg) | 50px / 270px |
| Process | [11719.2 / 1600](1440/as-process-1-area.jpg) | [14544.4 / 1453.1](768/as-process-1-area.jpg) | [18408.4 / 1517.7](390/measurement-run/as-process-1-area.jpg) | 110px / 0px |
| FAQ | [13319.2 / 1073.3](1440/as-faqs-1-area.jpg) | [15997.4 / 1524](768/as-faqs-1-area.jpg) | [19926.1 / 1581.7](390/measurement-run/as-faqs-1-area.jpg) | 100px / 110px |
| Second CTA | [14392.6 / 915.6](1440/as-cta-2-area.jpg) | [17521.4 / 1795.3](768/as-cta-2-area.jpg) | [21507.8 / 1977.5](390/measurement-run/as-cta-2-area.jpg) | 90px / 0px |
| Blog | [15308.2 / 1044.5](1440/as-blog-1-area.jpg) | [19316.8 / 1759.5](768/as-blog-1-area.jpg) | [23485.3 / 2437.3](390/measurement-run/as-blog-1-area.jpg) | 90px / 105px |
| Footer | [16352.6 / 767.7](1440/as-footer-1-area.jpg) | [21076.2 / 1042.3](768/as-footer-1-area.jpg) | [25922.5 / 1308.9](390/measurement-run/as-footer-1-area.jpg) | 95px / 120px |

### Type, spacing and responsive rules

| Measured token | 1440 | 768 | 390 |
| --- | --- | --- | --- |
| Hero container width / left inset | 1320 / 60 px | 720 / 24 px | 382 / 4 px |
| Hero title Inter 600, size / line height / tracking | 110 / 117.26 / −5.5 px | 70 / 74.62 / −3.5 px | 50 / 53.30 / −2.5 px |
| Typical section heading Inter 500, size / line height / tracking | 48 / 53.33 / −2.88 px | 38 / 42.22 / −2.28 px | 32 / 35.56 / −1.92 px |
| First CTA heading Inter 500, size / line height | 96 / 106.67 px | 80 / 88.89 px | 40 / 44.44 px |
| Hero lower corner radius | 150 px | 50 px | 50 px |
| Document scroll width × height | 1440 × 17120 | 768 × 22119 | 452 × 27231 |

The reference declares Inter and Geist Mono and loads both at desktop. Body samples use Inter 400 at 18/28 px. The theme stylesheet uses width transitions at 576, 768, 992, 1200, 1400, 1600 and 1800 px. Desktop navigation switches at 1200 px and the Process and Portfolio pin scripts gate at 992 px. The mobile document scroll width exceeds its 390 px viewport by 62 px. Treat that overflow as a reference discrepancy for responsive QA.

## Interaction observations

- The desktop nav starts collapsed. Its toggle reveals four in-page destinations. Services points to `#services` and has no child menu on the audited route. The approved Vouge dropdown and Pricing navigation belong to the implementation briefs. [Desktop nav hover](1440/detail/services-nav-hover.jpg) · [Desktop keyboard focus](1440/detail/desktop-open-keyboard.jpg) · [Desktop anchor scroll](1440/detail/services-anchor.jpg)
- Tablet and mobile use an off-canvas menu. The first keyboard stops are the CTA, the menu button (accessible label “name”) and the logo. Escape removed the menu's active class in both measurement runs. The reference header stayed `position:absolute` at y=880 and was offscreen on upward scroll at all three widths. The script binds sticky behavior to `.wa_sticky_header`, which the Onepage header does not carry. [Tablet overlay](768/offcanvas-open.jpg) · [Mobile overlay](390/measurement-run/offcanvas-open.jpg) · [Desktop scroll-up](1440/scroll-up-header.jpg) · [Tablet scroll-up](768/scroll-up-header.jpg) · [Mobile scroll-up](390/measurement-run/scroll-up-header.jpg)
- Desktop hero entry uses a character reveal and pointer-driven canvas noise. The hero background gradient runs 90° from RGB 255/177/102 to 255/169/82 at z-index −3. The copyright layer uses 20 px backdrop blur. The hero call card has two pseudo-elements at z-index −1 with 51 px blur and 6 s `shakeY2` animation. The availability dot flashes on a 2.5 s cycle. The computed paint records include other gradients, backgrounds, opacity, filters, transforms, transitions and layers. [Pointer frame](1440/detail/hero-cursor.jpg) · [Desktop hero entrance](1440/initial.jpg) · [Mobile hero entrance](390/measurement-run/initial.jpg)
- The desktop card pointer states show the change in artwork and styling. Scroll parallax in the theme moves background or object position from 50% 0% to 50% 100%, linearly scrubbed. Portfolio pin starts at trigger top/10% and ends at bottom/85%, with no pin spacing. Its title shrinks toward scale 0.5 across a separate scrub ending at bottom/bottom. The Process pin starts at top/0%, uses the theme's `900px` end value and no pin spacing. Use the recorded before and during offsets for matching frames. [Card rest](1440/detail/service-card-rest.jpg) · [Card hover](1440/detail/service-card-hover.jpg) · [Portfolio start](1440/detail/portfolio-pin-start.jpg) · [Portfolio during](1440/detail/portfolio-pin-mid.jpg) · [Process start](1440/detail/process-pin-start.jpg) · [Process during](1440/detail/process-pin-mid.jpg)
- Reduced-motion emulation matched at all three sizes. All 20 sampled animations were still running at each width, including repeated decoration and marquees. The desktop sample recorded two hero marquee periods of about 47.8 and 48.5 seconds. TEC-115 should use these recordings for normal motion and verify the requested reduced-motion behavior on Vouge. [Desktop](1440/reduced-motion.jpg) · [Tablet](768/reduced-motion.jpg) · [Mobile](390/measurement-run/reduced-motion.jpg)

## Assets and production dependencies

[Asset inventory](assets.json) lists original URLs, asset types, intrinsic dimensions for raster and SVG images where available, and observed section and viewport use. Per-width measurements include rendered image boxes, source sets, crop/fit and computed decorative paints. Embedded videos are listed by embed URL, with intrinsic sizes unavailable. The named theme stylesheets and scripts are in the browser requests. Vector elements declared inline and the cursor canvas are rendered in the captures and have no external asset URL.

Production reuse of original Avista photographs, artwork, logos, fonts, icon sets and embedded videos requires license confirmation from the project owner. Browser availability establishes the reference only. The official Vouge logo was absent from the app tree and TEC-102 attachments. TEC-103 needs the approved original artwork. Approved Vouge content, portfolio material, testimonials and pricing are downstream dependencies. The four reference service cards and reference-only Team and Blog content are captured for fidelity review. Downstream briefs govern approved Vouge information architecture and content.

No Vouge API, database, account, form submission, payment or mail was used.

## Additional state checks

| State | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Services anchor reached by pointer or touch | [y=4022](1440/detail/services-anchor.jpg) | [y=4984](768/detail/services-anchor.jpg) | [y=7703](390/detail/services-anchor.jpg) |
| FAQ | [Expanded in the desktop tour](1440/faq-expanded.jpg) | [Second item reported collapsed after sampled click](768/faq-expanded.jpg) | [Second item reported collapsed after sampled click](390/measurement-run/faq-expanded.jpg) |
| Initial keyboard route | [Desktop](1440/keyboard-focus.jpg) | [Tablet](768/keyboard-focus.jpg) | [Mobile](390/measurement-run/keyboard-focus.jpg) |

The desktop pin samples changed from static to fixed between y=5096 and y=5746 in Portfolio, and between y=11546 and y=12195 in Process. The desktop service hover capture keeps y=4145 in both frames. The theme moves the right panel and its background and swaps the two title layers on hover, while the outer card's computed background remains unchanged.
