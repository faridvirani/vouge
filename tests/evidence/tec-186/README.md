# TEC-186 homepage hero verification

Chromium, November 23, 2026. Before is dev at `4ee48be150ffe6a5560bcc0c71c50730541ee339`. After is the revision containing this evidence. These captures use 900 CSS px viewport height, scroll Y=0, a closed menu and the settled entrance. The decorative service marquees continue running. The local browser blocked external requests and application API traffic. API mocked; no real API/database used.

The reference is the [live Avista Home 01 One Page](https://themexriver.com/wp/avista/home-01-onepage/), cross-checked with the [TEC-102 audit](../tec-102/README.md) and [TEC-172](../tec-172/README.md) and [TEC-173](../tec-173/README.md) measurements.

| Width | Reference | Before | After |
| --- | --- | --- | --- |
| 2560 | [Avista](reference-2560.jpg) | [Vouge base](before-2560.jpg) | [Vouge revised](after-2560.jpg) |
| 1920 | [Avista](reference-1920.jpg) | [Vouge base](before-1920.jpg) | [Vouge revised](after-1920.jpg) |
| 1440 | [Avista](reference-1440.jpg) | [Vouge base](before-1440.jpg) | [Vouge revised](after-1440.jpg) |
| 768 | [Avista](reference-768.jpg) | [Vouge base](before-768.jpg) | [Vouge revised](after-768.jpg) |
| 390 | [Avista](reference-390.jpg) | [Vouge base](before-390.jpg) | [Vouge revised](after-390.png) |

## Measured anchors

Each cell lists menu right / headline right / CTA card left, top / rail left in viewport-relative CSS pixels. Card measurements use Avista’s outer card and Vouge’s card border. Vouge’s warm outer shadow extends another 7 px.

| Width | Avista | Vouge base | Vouge revised |
| --- | --- | --- | --- |
| 2560 | 2148 / 2148 / 1338,488 / 508 | 1928 / 1928 / 1118,460 / 632 | 2148 / 2148 / 1338,491 / 508 |
| 1920 | 1828 / 1828 / 1018,488 / 188 | 1608 / 1608 / 798,460 / 312 | 1828 / 1828 / 1018,491 / 188 |
| 1440 | 1368 / 1368 / 558,445 / 72 | 1368 / 1368 / 558,445 / 72 | 1368 / 1368 / 558,445 / 72 |
| 768 | 732 / 732 / 377,430 / 36 | 730 / 730 / 385,430 / 38 | 730 / 730 / 385,430 / 38 |
| 390 | 378 / 374 / 19,478 / hidden | 374 / 374 / 23,478 / horizontal | 374 / 374 / 23,478 / horizontal |

The wide grid aligns menu and heading right edges, card left edge and rail left edge with Avista at 1920 and 2560 px. The portrait begins at x=89 and x=409 respectively and continues behind the service rail and translucent year. At 1440 px the established content and rail anchors hold. The fades soften the portrait edges and the finer texture leaves more of the orange field visible. The captures show the supplied logo in its curved shoulder and the continuous panel rim.

At 768 px the portrait still covers the panel. The face sits to the left of the CTA and the warm scrim supports dark text. The comparison preserves Vouge’s full-bleed treatment and mobile service band. At 390 px the independent before and after captures show the same composition. Avista shows an availability badge and a guarantee. Vouge retains its approved copy and CTA destinations and the availability badge stays removed.

## Breakpoints and interaction

- The portrait layer covers the full panel at [620](after-620.jpg), [621](after-621.jpg), 768 and [1000 px](after-1000.jpg). At [1001 px](after-1001.jpg) the desktop inset takes over. The card remains at y=460 and the headline at y=237 across the 1000/1001 px boundary.
- Chromium checked layout bounds, header and headline alignment, card spacing, no horizontal overflow and reduced-motion animation states at 390, 620, 621, 768, 1000, 1001, 1200, 1440, 1920 and 2560 px. Touch opened and closed the mobile drawer and activated the hero CTA through 1000 px. Keyboard Enter, Escape, visible focus and CTA navigation passed from 1001 px up. Closing the menu restored focus to its trigger. The CTA reached the Contact heading.
- At 1440 px with normal motion, Chromium verified service rail motion, pause and resume, and portrait pointer response and reset.
- Existing Vouge artwork is used in the implementation. Avista media appears only in review captures. Existing review portrait production rights and approval remain release dependencies under [TEC-170](https://github.com/Techters-Marketing/vouge-web-design/pull/5).
