# TEC-207 homepage scroll verification

Baseline source `90dee9597a46ec1eaf571cc7123fc427e701ea7c`. Updated source `51a50f822311920fd022b16c7cf75e43f6fdc721`. Both were served with `next start` after building with Node 22 and the repository lockfile. The browser was Chromium 153.0.8010.0 at 1440 × 900, 768 × 1024 and 390 × 844 CSS px. The comparison used the [live Avista One Page](https://themexriver.com/wp/avista/home-01-onepage/) and the [TEC-102 audit captures](../tec-102/README.md).

API mocked; no real API/database used. Application network was restricted to the local builds. The navigation test intercepted the known Google Maps iframe with synthetic HTML and rejected other unexpected requests.

## Reproduction and changes

Vouge's native desktop wheel delivered the isolated 160 px delta in one visible jump. Avista used Lenis and spread the delta across several frames. Vouge also measured and updated each effect in separate animation frame callbacks. A style write could invalidate style before another effect's geometry read, and off-range effects repeatedly attempted to write identical clamped values.

The homepage now eases pixel-mode, vertical desktop wheel input over 200 ms. A direction change discards the remaining distance in the previous direction. Touch, compact layouts, modified or non-pixel wheel input, nested scrollers and reduced-motion scrolling use the browser's native behavior. The section effects use a shared animation-frame callback that reads all geometry before updating styles. The compact drawer locks document scrolling and restores focus without changing the page position.

Avista's desktop easing has a longer tail and its audited header does not stick. Vouge retains the sticky header and its existing responsive compositions. Production excludes the Portfolio demo, so its scroll-linked lettering is checked separately in the development preview. Asset reuse rights remain tracked in TEC-102. This change adds no application images or fonts.

## Capture states

Desktop stills begin at the Working Process pin entrance (y=6326) and capture the first rendered frame available immediately after a 450 px wheel step. The baseline arrived at y=6776. The changed capture was still settling at y=6632. The different offsets illustrate the same input at an intermediate frame. Working Process progress at matched offsets was verified separately.

Tablet and mobile stills use the same sequence at each width. Scroll to the Working Process entrance, tap the compact menu, send a 480 px wheel delta at the left edge and close with Escape. The browser's tap automation can adjust the page when bringing the sticky menu toggle into view. The browser regression separately asserted that opening the drawer completes before the wheel and touch inputs, and neither input nor Escape changes the locked position.

| Viewport | Before | After |
| --- | --- | --- |
| 1440 × 900 | [Wheel step](before-1440.jpg) | [Wheel settling](after-1440.jpg) |
| 768 × 1024 | [Drawer dismissed](before-768.jpg) | [Drawer dismissed](after-768.jpg) |
| 390 × 844 | [Drawer dismissed](before-390.jpg) | [Drawer dismissed](after-390.jpg) |

## Browser regression

All three widths passed with normal and reduced motion. Checks covered the initial skip link and focus, Page Down and Home, the Experience anchor and back/forward position restoration, a separate Contact navigation and browser Back restoration, the back-to-top control, and wheel input. On tablet and mobile, wheel and touch attempts left the document position unchanged while the drawer was open. Escape returned focus to the menu button and preserved the locked scroll position. At desktop width, Working Process produced the same progress at +225 px on the way down and back up, advanced at +675 px, and revealed the third card on keyboard focus.

## Chrome Performance

Chrome DevTools Protocol collected main-thread timeline events and page animation-frame intervals. The scripted inputs were a 160 px wheel step, a burst of small trackpad-style pixel deltas with a quick reversal, and a sustained sweep to the footer and back. At 768 and 390 px, the tour sent successive touch swipes through Chromium's touch input pipeline. The trackpad waveform was synthetic. Physical trackpad hardware was unavailable.

The desktop production baseline reached +160 px in one sampled movement. The change reached it over nine position updates and took 167 ms from the first changed sample to the last. The live reference continued to settle beyond the first 500 ms sample window. In the short reversal burst, the updated page moved backward at the first observed update after the turn and settled at +193 px. The immediate reversal dropped the queued forward distance, so this result differs from the baseline's +204 px.

| Width | Baseline long intervals / frames | Updated long intervals / frames | Baseline → updated longest interval |
| --- | --- | --- | --- |
| 1440 | 17 / 1,262 | 0 / 1,306 | 83 → 17 ms |
| 768 | 1 / 290 | 2 / 310 | 33 → 33 ms |
| 390 | 11 / 409 | 0 / 353 | 67 → 17 ms |

All three widths covered the full page in both directions. A follow-up desktop run waited 250 ms at each edge and reached y=10,722 at the footer and y=0 at the hero. The original desktop sample read one pixel before each edge during the final settling frame.
Intervals above 25 ms are counted as long. These are single-run animation-frame samples, which vary with machine load and touch momentum. They do not count compositor-dropped frames. The 1440 trace recorded 403 → 447 ms of style updates, 415 → 471 ms of layout, and 814 → 847 ms of paint over the full recorded sequence. Smoother desktop settling added frame updates, and aggregate trace work did not decrease. No layout-shift entries without recent input were recorded in the updated tours.

The public reference was longer at all widths and included live third-party assets. Use its [audit trail](../tec-102/README.md) and the saved position samples to compare the scroll behavior. The frame counts are descriptive for each run. See [measurement data](measurements.json) for scroll positions, frame intervals and timeline aggregates.

A separate 1600 px development-preview check verified that Team handoff, Partners art, Experience progress and Portfolio lettering returned to their original values after scrolling forward and reversing. Portfolio travel measured 54.25 → 714.25 → 54.25 px at the sampled offsets.
