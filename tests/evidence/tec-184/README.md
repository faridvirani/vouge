# TEC-184 browser evidence

Chromium compared the [live Avista Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/), the [TEC-102 audit](../tec-102/README.md), the Vouge baseline at `3def4ce50581626cdbbd59faebee4f1545b21c34`, and the implementation in this PR. Both local runs used `VOUGE_REVIEW_TEAM=true` and the same fictional portrait sheet. The browser rejected external and application API requests. No API requests were needed. No real API or database was used.

## About proof and settled Team Members

Scroll positions are document y in CSS pixels. Each triple is Avista / Vouge before / Vouge after. The captures align the top of the corresponding section to the same viewport offset. The Team Members section top is 45 px above the viewport in settled and active stills.

| Viewport | About captures | About scroll y | Team captures | Team scroll y |
| --- | --- | --- | --- | --- |
| 1440 × 900 | [Reference](reference-about-1440.jpg) · [Before](before-about-1440.jpg) · [After](after-about-1440.jpg) | 763 / 776 / 776 | [Reference](reference-settled-1440.jpg) · [Before](before-settled-1440.jpg) · [After](after-settled-1440.jpg) | 1467 / 1511 / 1511 |
| 768 × 1024 | [Reference](reference-about-768.jpg) · [Before](before-about-768.jpg) · [After](after-about-768.jpg) | 747 / 760 / 760 | [Reference](reference-settled-768.jpg) · [Before](before-settled-768.jpg) · [After](after-settled-768.jpg) | 1650 / 1643 / 1643 |
| 390 × 844 | [Reference](reference-about-390.jpg) · [Before](before-about-390.jpg) · [After](after-about-390.jpg) | 1025 / 998 / 998 | [Reference](reference-settled-390.jpg) · [Before](before-settled-390.jpg) · [After](after-settled-390.jpg) | 2219 / 2178 / 2218 |
| 1920 × 1080 | [Reference](reference-about-1920.jpg) · [Before](before-about-1920.jpg) · [After](after-about-1920.jpg) | 715 / 728 / 728 | [Reference](reference-settled-1920.jpg) · [Before](before-settled-1920.jpg) · [After](after-settled-1920.jpg) | 1545 / 1562 / 1562 |

The proof uses four overlapping circular portraits, laurels and a star row alongside the sample rating. The text wraps below the portraits on mobile. The sample label and existing Vouge copy and monochrome crops account for the content differences from Avista.

## Wide scroll handoff

At 1920 px, the stack sits in the third column, aligned to Our Values. The four visible portrait rectangles matched their stack slots within 0.1 CSS px at entry. Front-to-back layers were 4, 3, 2 and 1. Each portrait uses the same crop and element in its source and destination. All four settled in their cards. At the matched middle frame, going back up reproduced the same four rectangles. Portraits temporarily cross the section boundary and overlap the heading during travel, as in Avista.

- Midpoint at Team Members top +454 px in the viewport. Document scroll y was 1046 for Avista and 1063 for both local builds. [Reference](reference-mid-1920.jpg) · [Before](before-mid-1920.jpg) · [After](after-mid-1920.jpg) · [Reverse](after-reverse-1920.jpg)
- The same checks passed at the 1600 px boundary. At 1599, 1440, 768 and 390 px, the inline stack stayed hidden and the four, two or one-column row stayed settled. Document width matched the viewport. Enabling reduced motion during the handoff returned the portraits to the row and removed the inline stack. [1920 px reduced motion](after-reduced-1920.jpg)

## Active card and launch content

Desktop hover and keyboard focus revealed the orange overlay and white outline. Keyboard focus also drew a visible dark orange ring. On phone and tablet, tapping a second card moved the active treatment. Tapping the active card again or tapping the section heading dismissed it. Inactive touch cards keep readable names and roles.

- Desktop hover [Avista 1440](reference-active-1440.jpg) · [Vouge before](before-active-1440.jpg) · [Vouge after](after-active-1440.jpg) · [Vouge keyboard](after-keyboard-1440.jpg)
- Wide hover [Avista 1920](reference-active-1920.jpg) · [Vouge before](before-active-1920.jpg) · [Vouge after](after-active-1920.jpg)
- Touch [Avista 390](reference-active-390.jpg) · [Vouge before](before-active-390.jpg) · [Vouge after](after-active-390.jpg) · [Vouge tablet after](after-active-768.jpg)

Avista's social controls require approved destinations to appear on Vouge. The fictional profile cards have zero links. Publication requires verified ratings or counts, approved team names and roles, approved social destinations, and portrait usage rights. The production homepage omits the sample proof, stack and profiles.

## PR 21 touch dismissal repair

Chromium at 390 × 844 and 768 × 1024 verified the computed border, overlay opacity and text alignment after tapping, switching cards, tapping the active card again and tapping the heading. The second tap cleared the outline and orange overlay while the card retained DOM focus. Names and roles stayed readable. Pressing Tab after a touch restored the active treatment on the next keyboard-focused card. Desktop hover and keyboard focus continued to show the active treatment.

- 390 px at document y 2218 [First card active](after-active-390.jpg). At y 2380 [Second card dismissed and still focused](after-dismissed-390.jpg).
- 768 px at document y 1643 [First card active](after-active-768.jpg) and [Second card dismissed and still focused](after-dismissed-768.jpg).

The repair changes only the selectors for focused Team Members cards. The reference, baseline, About, wide handoff and unfocused settled captures still show the corresponding states. The browser rerun checked forward and reverse handoff geometry, the 1599/1600 px breakpoint and reduced motion. Requests were restricted to the loopback frontend. No real API or database was used.
