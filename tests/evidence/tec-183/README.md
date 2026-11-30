# TEC-183 Partners browser evidence

Baseline `e0b258ced31aebe508d3473635212394fb8827a4`. Implementation is the source tree accompanying this evidence. Chromium ran the real development homepage with synthetic marks. The browser blocked non-loopback and application API requests. No real API or database was used.

The reference is [Avista Home 01 One Page](https://themexriver.com/wp/avista/home-01-onepage/). The [TEC-102 audit](../tec-102/README.md) supplied the initial 1440, 768 and 390 px captures. Fresh reference stills were taken at the widths below. The resting comparisons place the start of Partners at about 60 CSS px from the viewport top. In the baseline the same anchor is the bottom of Features. The baseline continues directly to Awards and FAQs.

| Viewport width × height | Columns | Desktop illustration | Reference | Before | After |
| --- | ---: | --- | --- | --- | --- |
| 1440 × 900 | 3 | Visible | [Avista](reference-1440.jpg) | [Baseline](before-1440.jpg) | [Vouge](after-1440.jpg) |
| 768 × 1024 | 3 | Hidden | [Avista](reference-768.jpg) | [Baseline](before-768.jpg) | [Vouge](after-768.jpg) |
| 390 × 844 | 1 | Hidden | [Avista](reference-390.jpg) | [Baseline](before-390.jpg) | [Vouge](after-390.jpg) |
| 1920 × 900 | 3 | Visible | [Avista](reference-1920.jpg) | [Baseline](before-1920.jpg) | [Vouge](after-1920.jpg) |
| 1199 × 900 | 3 | Hidden | [Avista](reference-1199.jpg) | [Baseline](before-1199.jpg) | [Vouge](after-1199.jpg) |
| 1200 × 900 | 3 | Visible | [Avista](reference-1200.jpg) | [Baseline](before-1200.jpg) | [Vouge](after-1200.jpg) |
| 767 × 900 | 2 | Hidden | [Avista](reference-767.jpg) | [Baseline](before-767.jpg) | [Vouge](after-767.jpg) |
| 575 × 844 | 1 | Hidden | [Avista](reference-575.jpg) | [Baseline](before-575.jpg) | [Vouge](after-575.jpg) |
| 576 × 844 | 2 | Hidden | [Avista](reference-576.jpg) | [Baseline](before-576.jpg) | [Vouge](after-576.jpg) |

The implementation has 164 px rows and 30 px between grid and illustration. The shared Vouge container keeps the desktop grid and artwork within its established width. The reference extends farther to the right at 1440 px. At 768 px and 390 px the review label puts the first row about 12 px below the reference. Checks at all nine widths found no page overflow. Badge overlap was confined to the grid border and its empty upper edge at desktop widths. The existing Vouge header remains sticky.

## Motion and access

| Check | Result | Evidence |
| --- | --- | --- |
| Heading entry | Pending six CSS px below the 720 px threshold on a 900 px viewport. Entered six px above it. Letters use a 50 ms center-out stagger, an X-axis turn from −80°, and 1 s duration above 768 px or .3 s at smaller widths. | [Reference](ref-entry.jpg) · [Vouge](entry-1440.jpg) |
| Cell reveal | Each cell uses its own viewport observer, 100 ms delay, and .8 s fade with a 50 px translation and 3 px initial blur. Desktop rows enter together when visible. The sixth phone cell entered after scrolling to the lower rows. | [Phone lower rows](lower-390.jpg) |
| Badge and hover | The lettering matrix changed over time and computed duration was 20 s. The center mark is fixed. Fine-pointer hover led to a white fill after 500 ms with dark outline, tinted mark and two corner glows. Touch tap left the background transparent. The list adds zero keyboard tab stops. | [Reference hover](ref-hover.jpg) · [Vouge hover](hover-1440.jpg) |
| Forward and reverse scrub | On a 900 px viewport, with the scene at y≈765, cloud travel was 0.950 and rocket travel 1.000. At y≈360 the values were 0.500 and 0.569. At y≈−92 both reached zero. Returning to y≈360 restored the same values. Avista's front cloud had +55.39 px translation at section y≈275 in both directions and +17.84 px at y≈60. The two implementations use different art bounds, so sample offsets differ. | [Reference mid](ref-mid.jpg) · [Reference reverse](ref-reverse.jpg) · [Vouge mid](mid-1440.jpg) · [Vouge reverse](reverse-1440.jpg) |
| Reduced motion | The badge stopped rotating, the artwork transforms cleared and text remained visible. | [Reduced motion](reduced-1440.jpg) |

## Content and rights

The development preview uses original CSS illustration, sample symbols, neutral captions and a badge that says “Vouge Design Preview”. Production builds omit the preview. Public enablement needs authorized partner marks, approved copy for any claim, and reuse clearance for any Avista artwork selected to replace the illustration. The screenshots of Avista are reference evidence.
