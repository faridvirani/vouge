# TEC-174 homepage About and Values evidence

Captures use Chromium 159 on November 22, 2026. The base is `e3b4b8e0c52d1ae63545d094e5cafe2abe7dd6ce`. The PR links to the implementation revision and the four required comparison images. Local application requests were restricted to the loopback frontend and API requests were rejected. No real API/database used.

## Layout and hero handoff

The before and after comparisons preserve the same viewport and scroll position, 150 CSS px before the bottom of the Vouge hero. The existing 12 px hero margin places the new section 162 px below the top of the after frame. The live reference comparisons place the start of About 150 px below the top of the frame.

| Viewport | Vouge scroll Y | Avista section height | Vouge section height | Vouge layout |
| --- | ---: | ---: | ---: | --- |
| 1440 × 900 | 674 | 599 px | 630 px | Two 623 px columns |
| 768 × 1024 | 658 | 798 px | 778 px | Two 327 px columns |
| 390 × 844 | 706 | 1278 px | 1112 px | One 366 px column |
| 1920 × 1080 | 674 | 677 px | 681 px | Review opt-in shows three columns of 670, 482 and 482 px |

Both Avista variants use 50 px column gaps, 100 px top padding and 50 px bottom padding. Both hide the inline Expert Team panel below 1600 px and stack About above Values below 768 px. The shorter Vouge section on mobile reflects original copy and the omission of demo ratings, proof text and client images. At 768 px the existing Vouge grid has 4 px less inset per side than Avista.

Chromium checked 320, 390, 767, 768, 1440, 1599, 1600 and 1920 px for page overflow and grid column count. The homepage section follows the hero at each width. The desktop navigation opened by keyboard and closed on Escape. The mobile drawer opened by touch, focused its close button and returned focus to the opener on Escape. The About and Values contents add no tab stops.

## Scroll sequences

The [TEC-102 audit](../tec-102/README.md) includes the original layout stills and full scroll tours. The About/Values sequence is visible around [0:40–0:46 on desktop](../tec-102/1440/motion.webm), [0:50–0:52 on tablet](../tec-102/768/motion.webm) and [0:13–0:15 on mobile](../tec-102/390/measurement-run/motion.webm). The fresh root and One Page comparisons corroborate the layout breakpoints.

- **Our Values.** In Avista each card starts about 50 px inside the viewport. The cards rise 30 px from blur and transparent to clear in 800 ms, with 100, 200 and 300 ms delays and cubic-bezier(.23, 1, .32, 1) easing. The cards remain settled on reverse scroll. Vouge uses the same reveal for cards that enter after hydration. Already-visible content is readable immediately. The intro uses a whole-text reveal to keep heading and body text intact. The demo card titles link to an Avista service and change color on hover. Vouge cards are informational with no tab stops or action styling.
- **Expert Team.** In Avista the 1600 px and wider layout scrubs from the About top at 10% of viewport height to 70% of viewport height above the top edge. At 1920 × 1080, the root measurements sampled −108, +200 and +750 px relative to the About document top and repeated +200 px on reverse scroll. The portrait wrappers start at scale .7 with horizontal offsets and an upward shift. They transition in sequence to identity transforms with overlapping start times. Layer order is fixed throughout, so the overlap changes as their positions move. At +200 px on both directions the first wrapper was at scale .9964 and the second at .8888. The last wrapper was at .9999 at +750 px. Vouge keeps portraits in the inline panel, so the review preview uses a visible scroll range from the About top at 75% to 10% of viewport height. At matching points in that scrub, the first portrait was at scale .7, .984 and 1, and returned to .984 on reverse scroll. All four layers retain their order.
- **Reduced motion.** Chromium verified immediate Values visibility and settled portraits with no active reveal animation or portrait transform. The review screenshot shows this state at 1920 px.

## Review-only artwork

Run `VOUGE_REVIEW_TEAM=true npm run dev -- --hostname 127.0.0.1` and open the homepage at 1600 px or wider. The preview itself labels the portraits as fictional and review only. [The portrait sheet](fictional-portraits.webp) stays in the test evidence directory. The optimized production build was also tested with the flag set and excluded the panel and image data from its homepage HTML and static assets. Publication of real team photos depends on approved Vouge imagery and usage rights. A ratings block also depends on substantiated feedback and cleared imagery.

The built-in image generator created a 2 × 2 contact sheet of fictional adults. The prompt requested four independent, centered monochrome studio portraits in black clothing against light gray backgrounds with soft daylight. It specified a Black woman with natural curls, an East Asian man with glasses, a South Asian woman with shoulder-length hair and a white man with wavy hair, with no names, logos or watermarks.
