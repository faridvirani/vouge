# TEC-180 homepage Features evidence

[Linear issue](https://linear.app/techters-marketing/issue/TEC-180) · [TEC-102 audit](../tec-102/README.md) · [Live Avista Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/)

Chromium captures taken on November 22, 2026. The Vouge baseline is `96d8c4f5339ff62b94815e9c43aec9c6a57d6f39`. The implementation is the source in this PR. Capture sizes are CSS pixels. App browser requests were restricted to local frontend files. No application API or database was used. The review repair recaptured the development preview after adding the placeholder notice. The original baseline and reference stills remain applicable because the base revision, Avista reference and capture alignment are unchanged.

| Viewport | Avista settled | Vouge before | Vouge after | Full Features section |
| --- | --- | --- | --- | --- |
| 1440 × 900 | [Reference](reference-settled-1440.jpg) | [Before](before-1440.jpg) | [After](after-1440.jpg) | [All tiles](mosaic-1440.jpg) |
| 768 × 1024 | [Reference](reference-settled-768.jpg) | [Before](before-768.jpg) | [After](after-768.jpg) | [All tiles](mosaic-768.jpg) |
| 390 × 844 | [Reference](reference-settled-390.jpg) | [Before](before-390.jpg) | [After](after-390.jpg) | [All tiles](mosaic-390.jpg) |
| 1920 × 1080 | | | | [All tiles](mosaic-1920.jpg) |
| 320 × 740 | | | | [All tiles](mosaic-320.jpg) |

The settled viewport captures place the section start 90 px from the viewport top. The baseline uses the insertion point immediately after Team Members. The full-section images hide the fixed site header and development indicator to keep all four tiles visible. At 1440 px the 1296 px mosaic has a 10 px white frame and gutters. At 768 px the tall left tile sits beside both middle tiles, and the results tile spans the following row. At 390 and 320 px the tiles share one column in document order. Browser measurements found no horizontal document or tile overflow. The tablet quality illustration and copy have separate grid cells. Computed text contrast is 6.08:1 on the orange tile and 6.16:1 for the counter.

## Motion

| Width | Avista entry, intermediate and reverse | Vouge entry, intermediate and reverse |
| --- | --- | --- |
| 1440 | [Entry](reference-entry-1440.jpg) · [Intermediate](reference-mid-1440.jpg) · [Reverse](reference-reverse-1440.jpg) | [Entry](entry-1440.jpg) · [Intermediate](mid-1440.jpg) · [Reverse](reverse-1440.jpg) |
| 768 | [Entry](reference-entry-768.jpg) · [Intermediate](reference-mid-768.jpg) · [Reverse](reference-reverse-768.jpg) | [Entry](entry-768.jpg) · [Intermediate](mid-768.jpg) · [Reverse](reverse-768.jpg) |
| 390 | [Entry](reference-entry-390.jpg) · [Intermediate](reference-mid-390.jpg) · [Reverse](reference-reverse-390.jpg) | [Entry](entry-390.jpg) · [Intermediate](mid-390.jpg) · [Reverse](reverse-390.jpg) |

Entry is sampled near the 80% heading trigger. The intermediate viewport places the section 90 px from the top and samples roughly 260 ms after advancing. Reverse scroll places the section 130 px from the top after settling. The live timeline reported a 1 s character tween at 1440 px and .3 s at 768 and 390 px with a 50 ms center-out stagger. The Vouge heading uses those per-character durations, offsets and starting rotation. Total sequence duration varies with heading length and wrapping.

The live badge and checklist started independently. Chromium reported a 1.25 s animation while their reveal hooks were active. The reference avatar delays resolved to 0, 200, 300 and 400 ms, with the malformed first delay resolving to zero. Vouge uses those delays and durations, with a shorter badge travel inside the tile. The counter rolls to the five existing service categories. At 390 px the proof tile falls below the initial viewport. See [reference proof motion](reference-proof-mid-390.jpg) and the Vouge [entry](proof-entry-390.jpg), [intermediate](proof-mid-390.jpg), [settled](proof-settled-390.jpg), and [reverse](proof-reverse-390.jpg) states. At 250 ms the first two glyphs were partially visible, while the last two had yet to start. The counter settled at 1050 ms and the final glyph at 1650 ms.

Reverse scroll within the region left the reference artwork and heading settled. Vouge reveals are one-shot. The backgrounds and product panels remained static during the sampled states, and the soft lower edge is treated as part of the illustration. There are no interactive tile controls. The desktop pointer and mobile tap checks preserved the tile layout. Reduced motion shows the completed illustrations, count and heading immediately. The decorative content stays outside the focus order and the heading retains an accessible text name.

## Artwork and claims

The abstract creative composition, star badge, checklist, generic avatar glyphs and layered browser and device are original CSS illustrations in this change. The reference screenshots document composition and timing. The application loads no Avista artwork. The avatar glyphs do not represent people or testimonials. The preview copy describes Vouge's work and uses the five categories from the site's service navigation. Client counts, ratings, guarantees, availability and the demo product would require separate approval or substantiation before reuse. The preview labels the substitute artwork as review-only. Publishing Features requires documented approval of the substitute illustrations or cleared replacement artwork. Production builds omit Features alongside the existing development-only Team Members preview. Chromium confirmed that the production homepage served About and FAQ without either preview section at 1440 px with reduced motion and at 390 px with JavaScript disabled.
