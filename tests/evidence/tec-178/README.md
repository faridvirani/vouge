# TEC-178 Team Members browser evidence

Chromium visited the real local homepage with `VOUGE_REVIEW_TEAM=true` and blocked any request outside the local origin or to an API path. No application API was called and no database was used. The baseline is dev commit `59ae08a53abd0e8b66cc9caf37c467f696b01392`. The application captures represent the implementation in this directory's PR commit. The existing Vouge logo, navigation, and inline Expert Team panel remain in place.

| Viewport | Live Avista One Page | Local before and after | Local section offset from viewport top |
| --- | --- | --- | --- |
| 1440 × 900 | [Settled](onepage-1440.jpg) · [Heading in motion](onepage-mid-1440.jpg) · [Hover](onepage-active-1440.jpg) | [Before](before-1440.jpg) · [After](after-1440.jpg) · [Entry](entry-1440.jpg) · [Cards in motion](mid-1440.jpg) · [Hover](hover-1440.jpg) · [Keyboard](keyboard-1440.jpg) | 121 px, the maximum baseline scroll |
| 768 × 1024 | [Settled](onepage-768.jpg) · [TEC-102 capture](../tec-102/768/as-team-1-area.jpg) | [Before](before-768.jpg) · [After](after-768.jpg) · [Entry](entry-768.jpg) · [Cards in motion](mid-768.jpg) | 90 px |
| 390 × 844 | [Settled](onepage-390.jpg) · [After tap](onepage-active-390.jpg) | [Before](before-390.jpg) · [After](after-390.jpg) · [Entry](entry-390.jpg) · [First card in motion](mid-390.jpg) | 90 px |
| 1920 × 1080 | [Wide layout](onepage-1920.jpg) · [Wide hover](onepage-active-1920.jpg) | [Settled](after-1920.jpg) · [Scrubbed](mid-1920.jpg) · [Hover](hover-1920.jpg) · [Reduced motion](reduced-1920.jpg) | 90 px |
| 320 × 780 | | [Settled](after-320.jpg) | 90 px |

The baseline lacks the separate grid. Its offset was measured from the end of About. The after and reference offsets were measured from the start of Team Members. The TEC-102 audit supplied the original viewport captures and scroll recordings. [Audit manifest](../tec-102/README.md)

## Reference behavior

- The live heading uses a character rotation and opacity entrance. Chromium reported scroll-start y values of 768, 852 and 1564 at the desktop, tablet and mobile widths, respectively. That places the heading top at 80% of the viewport height. The shipped reference script uses a center-out 50 ms character stagger and quartic ease-out over a default 1 s, shortened to 300 ms at 768 px and below.
- Below 1600 px, card wrappers kept their transforms at identity through entry, hover and reverse. The reference adds `is_active` across the grid at 10% grid intersection and clears it when scrolling away. This enables the hover treatment. At 1440 px, sampled details opacity was 0 at rest and 0.998 after hover. At 390 px, a tap set the card's CSS hover state and raised details opacity from 0 to 0.999. The active-looking phone state is therefore separate from the scroll entrance. The reference card hover duration is 500 ms with cubic-bezier(0.23, 1, 0.32, 1). Below 1600 px it omits the angled accent.
- At 1920 px the live card scrub ran from scroll y=702 to 1566, a span of 864 px (80% of the viewport height). The first wrapper started at scale 0.7 and translation (1187, −828) px, reached identity on descent and returned to the start transform after scrolling back to y=0. The script overlaps each next card by half of the previous tween and uses the GSAP default ease.

## Vouge browser results and differences

- Four, two and one columns at 1440, 768 and 390 px. The grid also held four columns at 1920 and one at 320. Four profiles stayed in order. No horizontal overflow was detected. Card layout dimensions stayed fixed through the entrance, settling, reverse and reduced motion.
- The Vouge heading begins at viewport entry with a 20 px rise and 5 px blur over 750 ms. It settles once. Cards below 1600 px start individually at viewport entry with an 18 px rise over 550 ms and a 65 ms stagger across each visible row. Narrow cards retain their settled state on reverse. Wide cards scrub from 90% to 35% of viewport height measured at the grid top, with staggered quadratic ease-out, a 42 px rise from above and up to 8% scale change. At the sampled 1920 px midpoint, opacities were approximately 0.96, 0.83, 0.61 and 0.30. Reverse returned the cards to their initial state. The shorter travel keeps the new grid separate from the existing Expert Team animation.
- Pointer hover and keyboard focus expose the same names and roles with a light border. Keyboard Tab exposed a visible focus outline. Touch layouts show details at rest with no hover requirement. Reduced motion shows the static layout and details immediately, including when toggled with the section offscreen. No mock profile links or social controls were rendered. The fictional portraits use the existing local review sheet.
- A production build and Chromium visit with the preview flag set confirmed that the grid, fictional profiles and portrait sheet are excluded. Publishing Team Members requires approved Vouge names, roles, photographs with usage rights and any approved social URLs.
