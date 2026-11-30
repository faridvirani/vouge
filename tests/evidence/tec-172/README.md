# TEC-172 · Homepage hero verification

Captured November 22, 2026 in Chromium at scroll Y=0 with 900 px viewport height. Vouge before is `80392d4d45a5e07b8c1e929e1e5f758caf858229`, the merge of TEC-171. Vouge after is the revision containing this evidence. The live [Avista Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/) was inspected in Chromium alongside the [TEC-102 audit](../tec-102/README.md) and the 50.93-second MP4 attached to [TEC-170](https://linear.app/techters-marketing/issue/TEC-170).

| Viewport | Live reference | Vouge before | Vouge after |
| --- | --- | --- | --- |
| 1440 | [Initial](reference-initial-1440.png), [entrance](reference-entrance-1440.png), [settled](reference-1440.png), [motion](reference-1440.webm) | [Initial](before-entry-1440.png), [settled](before-1440.png), [motion](before-1440.webm) | [Initial](after-entry-1440.png), [520 ms](after-staged-1440.png), [settled](after-1440.png), [motion](after-1440.webm) |
| 768 | [Initial](reference-initial-768.png), [entrance](reference-entrance-768.png), [settled](reference-768.png), [motion](reference-768.webm) | [Initial](before-entry-768.png), [settled](before-768.png), [motion](before-768.webm) | [Initial](after-entry-768.png), [520 ms](after-staged-768.png), [settled](after-768.png), [motion](after-768.webm) |
| 390 | [Initial](reference-initial-390.png), [entrance](reference-entrance-390.png), [settled](reference-390.png), [motion](reference-390.webm) | [Initial](before-entry-390.png), [settled](before-390.png), [motion](before-390.webm) | [Initial](after-entry-390.png), [520 ms](after-staged-390.png), [settled](after-390.png), [motion](after-390.webm) |

Initial stills capture the earliest usable screenshot after navigation in each browser run. Reference playback progresses slowly under Chromium software rendering. The recordings preserve real playback and the Vouge staged stills hold the browser's finite CSS animations at 520 ms for inspection. Some reference video frames were downscaled by the recorder. Measurements below use the live DOM at the stated viewport widths.

## Layout measurements

Values are viewport-relative CSS pixels rounded to whole pixels. Header and headline values are right edges. Card coordinates exclude the decorative shadow. The logo column measures the link box for Vouge and the surround box in Avista. The physical logo artwork has transparent padding. The built layout uses the same maximum inner width and inset for the rail and header controls.

| Width / build | Panel gutters L/R | Rail left | Logo left | Menu right | Headline right | Card left/top | Hero grid tracks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 Avista | 12/12 | 72 | 0 | 1368 | 1368 | 558/445 | 1296 px flex wrapper |
| 1440 before | 12/12 | 84 | 64 | 1376 | 1371 | 550/485 | 1417 px panel |
| 1440 after | 12/12 | 72 | 24 | 1368 | 1368 | 558/470 | 44 / 442 / 810 |
| 768 Avista | 4/4 | 36 | 0 | 732 | 732 | 377/430 | 696 px flex wrapper |
| 768 before | 6/6 | 45 | 35 | 734 | 731 | 386/418 | 756 px panel |
| 768 after | 6/6 | 38 | 18 | 730 | 730 | 385/394 | 44 / 215 / 432 |
| 390 Avista | 4/4 | Hidden | 0 | 378 | 374 | 19/478 | 358 px flex wrapper |
| 390 before | 4/4 | Horizontal | 22 | 368 | 370 | 23/446 | 382 px panel |
| 390 after | 4/4 | Horizontal | 16 | 374 | 374 | 23/422 | 358 |

The desktop rail, headline, card and menu align with the reference's horizontal anchors. At tablet and mobile widths, Vouge retains its shorter approved copy and existing card content. It also retains the horizontal mobile service list that was available on dev. The logo has its own optical inset from the panel edge. See the [desktop before](before-logo-1440.png), [desktop after](after-logo-1440.png), [mobile before](before-logo-390.png), [mobile after](after-logo-390.png) and the enlarged [desktop](logo-enlarged-1440.png) and [mobile](logo-enlarged-390.png) comparisons. Chromium verified the original wordmark and home link with visible keyboard focus. The portrait retains its original Vouge crop at the measured widths.

## Motion and interaction

- **Reference entrance.** The TEC-170 recording shows the loader around 0s, headline and card around 1s, and the later copy, year and accent resolving between 2s and 3s. The rail runs through the clip. Broad pointer dots become apparent at about 31–36s, followed by the call-button hover at about 38–44s. The supplied MP4 has no visible portrait; the live Chromium recording shows the reference portrait and green light flecks. The live desktop GSAP timeline reported headline 0 ms delay / 1600 ms / `power3.out`, year 700 ms / 1950 ms / `ease1`, supporting copy 1500 ms / 970 ms / `power3.out`, and the hero accent character tween 1300 ms / 1500 ms / `power3.out` (800 ms duration on tablet and mobile). The live card declared a 500 ms `zoomIn` delay. A soft lower edge is visible in the staged frames, with no standalone CSS mask animation exposed on the panel.
- **Vouge entrance.** Dev used one translate/fade keyframe. The revision begins the two headline lines at 80/175 ms for 680 ms, then sharpens the year at 270 ms for 720 ms and supporting copy at 360/460 ms for 650 ms. The card starts at 500 ms for 620 ms and serves as the lower accent. The lower-edge gradient fades from 120 ms for 780 ms. The easing is `cubic-bezier(.2,.65,.3,1)`. The CSS starts with the hero, avoiding a loading screen. The focusable Contact card becomes readable immediately on focus.
- **Rail.** The live reference runs upward with linear easing. Its GSAP tween reports 30 timeline seconds and a 1515 px repeated strip. The TEC-102 wall-clock replay recorded about 48 seconds per cycle with the reference running under Chromium. Vouge dev moved its 810 px strip at about 17 px/s. The revised 26-second loop moves the strip at about 31 px/s, close to the audit's observed wall-clock rate. The desktop recording includes a complete loop. The two copies meet within one pixel on either side of the repeat boundary sampled 16 ms apart. Pause and resume remain available.
- **Pointer.** The paired 1440 px sweeps use (340,290) → (990,470) in 36 steps and back to (340,540) in seven steps. See [slow before](before-slow-1440.png), [slow after](after-slow-1440.png), [fast before](before-fast-1440.png) and [fast after](after-fast-1440.png). The new dots are distributed along the recent path and clear on exit. In a separate stop check the summed canvas alpha declined from 91,422 to 60,548 to 33,495 across successive samples and then reached zero. A separate green fleck layer responds over the portrait. The original CSS tilt settles after exit and the portrait remains visible with WebGL disabled.
- **Contact.** Avista changes the button's foreground with a roughly 500 ms sliding treatment. Vouge retains its shorter 280 ms arrow movement and original high-contrast button. Chromium checked hover, visible keyboard focus and Enter at 1440 px, and touch navigation to the Contact heading at 768 and 390 px.
- **Reduced motion.** Chromium verified the final headline and the service names without loops or pointer animation at all three widths. Chromium measured zero layout shift, horizontal overflow or logo/menu overlap at 320, 390, 620, 621, 768 and 1440 px. Local browser tests used the real frontend, blocked external requests, and did not exercise a form submission. API mocked; no real API/database used.

The implementation uses the existing Vouge assets and original code. Avista media appears in reference evidence only. Production use of the existing portrait and any substitute artwork requires rights verification and owner approval. Final copy, availability and guarantee claims, and direct contact details remain TEC-170 release dependencies.
