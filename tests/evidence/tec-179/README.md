# TEC-179 Awards and FAQ verification

Base revision `0c987022e7d1e3e81de79135907a96d335c8d66d`. Application revision `a3d82c1`. Chromium captured the homepage with the default Ask tab and first answer open, at the section's insertion point before the footer. The baseline has no Awards or FAQ section. At 1440 px the short baseline page clamps at its maximum scroll position, leaving the footer 121 px below the viewport top. The 768 and 390 px baseline captures place the footer at the viewport top.

| Viewport | Live Onepage reference | Base | Implementation |
| --- | --- | --- | --- |
| 1440 × 900 | [Live capture](reference-1440.jpg) · [TEC-102](../tec-102/1440/as-faqs-1-area.jpg) | [Before](before-1440.jpg) | [After](after-1440.jpg) · [Career answer](after-1440-career.jpg) |
| 768 × 900 | [Live capture](reference-768.jpg) · [TEC-102](../tec-102/768/as-faqs-1-area.jpg) | [Before](before-768.jpg) | [After](after-768.jpg) |
| 390 × 844 | [Live capture](reference-390.jpg) · [TEC-102](../tec-102/390/as-faqs-1-area.jpg) | [Before](before-390.jpg) | [After](after-390.jpg) · [Pricing answer](after-390-pricing.jpg) |

The live Nov. 22 captures use the [Onepage route](https://themexriver.com/wp/avista/home-01-onepage/) with the section top at the viewport top, matching the application framing. The implementation stills freeze continuous motion with reduced motion for reproducibility. The live stills preserve the sampled rotating glow. The application retains Vouge's existing sticky header and Inter font. Different headings, illustrative recognition and shorter FAQ answers change line breaks and row heights. The laurels and glow are drawn in CSS. Rights to reuse the original Avista WebP artwork remain unconfirmed.

## Motion and interaction

- The desktop reference recording sampled computed transforms every 400 ms through a full cycle. It showed a clockwise 360° rotation in five seconds and a continuous three-second laurel skew from −5° to +5° and back, with the left branch delayed two seconds. The application preserves those timings and adds the requested low-amplitude glow pulse. The live reveal used 1.25 seconds with a cubic-bezier(.23, 1, .32, 1) ease. The implementation reveals each column on entry using the same duration and curve.
- The reference tab underline scales over 500 ms and the tab panel fades over 150 ms. On both alternate reference tabs, the second answer was opened and its height was sampled over the transition. The implementation uses a 350 ms height transition and a 500 ms plus-to-close control transition.
- Chromium checked the default Ask answer, category changes, single-open accordion behavior, closing and reopening an answer, pointer hover lift, arrow/Home/End tab navigation, visible keyboard focus and Space/Enter accordion operation. Touch checks opened Career and Pricing and toggled the second Pricing answer. The two columns shared a top line on desktop and stacked at 768, 390 and 320 px without horizontal scrolling.
- Browser checks exercised the real local frontend using synthetic content and blocked all off-origin and application API requests. This section issues no API requests and uses no database. Reduced-motion emulation confirmed that the glow, laurels and reveal are static.
