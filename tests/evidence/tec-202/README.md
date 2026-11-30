# TEC-202 footer verification

The live reference is [Avista Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/). See the [TEC-102 audit](../tec-102/README.md) for the original scroll recordings and upper footer captures. The live stills in this directory were captured before implementation. The Vouge before and after stills use complete footer crops. The fixed site header and skip link are hidden during those captures to keep overlapping controls out of the crop.

| Viewport | Live reference | Vouge before | Vouge after | Vouge reveal midpoint |
| --- | --- | --- | --- | --- |
| 1440 × 900 | [Bottom](reference-1440.jpg) | [Before](before-1440.jpg) | [After](after-1440.jpg) | [Midpoint](reveal-mid-1440.jpg) |
| 768 × 1024 | [Bottom](reference-768.jpg) | [Before](before-768.jpg) | [After](after-768.jpg) | [Midpoint](reveal-mid-768.jpg) |
| 390 × 844 | [Bottom](reference-390.jpg) | [Before](before-390.jpg) | [After](after-390.jpg) | [Midpoint](reveal-mid-390.jpg) |

At 1440 px, the live footer logo was 534 × 129 px and aligned at x = 453 px. At the sampled trigger, its wrapper was 603 px below the viewport top. The image started below the clipped wrapper at zero opacity and moved through a small bounce before settling between the columns and the bottom row. The [entry](reference-entry-1440.jpg) and [moving frame](reference-mid-1440.jpg) share that scroll position. The CTA's glow tightened on [hover](reference-hover-1440.jpg) and widened again after pointer exit.

Vouge keeps that clipped upward movement and fades to full opacity over 680 ms with no bounce. Chromium sampled the logo at 0 ms, 340 ms, and completion. At 1440 and 768 px it moved from +160 px to +16 px to 0 px. At 390 px it moved from +102 px to +10 px to 0 px. The image opacity progressed from 0 to about 0.90 to 1 at all three widths. The logo link's box and the legal row position stayed fixed during sampling. Under reduced motion the image was fully opaque with no transform or animation on reload.

The email CTA kept white text over the orange and dark states. Its orange rim and glow remained visible in both [pointer hover](hover-1440.jpg) and [keyboard focus](focus-1440.jpg). Pointer exit restored the orange fill. Touch activated the existing demo destination. Synthetic newsletter input exercised native invalid-email validation followed by a successful demo submit and a second submit. Both valid attempts cleared the input and showed the demo confirmation. Privacy Policy retained its preview destination.

API mocked; no real API/database used. The footer makes no API requests. Browser routing blocked unexpected traffic and the tests sent no mail.
