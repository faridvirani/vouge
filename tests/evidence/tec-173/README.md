# TEC-173 homepage hero verification

Captured in Chromium on November 22, 2026. Local screenshots use scroll Y=0, a 900 CSS px viewport height and settled content. Before is `e7272b4fc724e54fa1fa25f513635f0f15c8833f`. After is the revision containing this evidence. The recordings include the hero entrance and the full navigation open, Services expand, and close sequence. The local browser blocked external requests. API mocked; no real API/database used.

| Width | Avista hero and navigation | Vouge settled | Vouge menu recordings | Open and Services-expanded |
| --- | --- | --- | --- | --- |
| 1440 px | [Hero](../tec-172/reference-1440.png), [navigation](../tec-102/1440/detail/interactions.webm) | [Before](before-1440.png), [after](after-1440.png) | [Before](before-menu-1440.webm), [after](after-menu-1440.webm) | [Open](after-open-1440.png), [Services](after-services-1440.png) |
| 768 px | [Hero](../tec-172/reference-768.png), [navigation](../tec-102/768/detail/interactions.webm) | [Before](before-768.png), [after](after-768.png) | [Before](before-menu-768.webm), [after](after-menu-768.webm) | [Open](after-open-768.png), [Services](after-services-768.png) |
| 390 px | [Hero](../tec-172/reference-390.png), [navigation](../tec-102/390/detail/interactions.webm) | [Before](before-390.png), [after](after-390.png) | [Before](before-menu-390.webm), [after](after-menu-390.webm) | [Open](after-open-390.png), [Services](after-services-390.png) |

The Avista phone still is downscaled in the source evidence. Its comparison uses the recorded CSS measurements from [TEC-172](../tec-172/README.md). The Vouge 390 px capture uses a 390 CSS px layout viewport and shows the complete hero stack.

## Logo, panel and layout

| Width | Normal zoom | Enlarged to 2× |
| --- | --- | --- |
| 1440 px | [Before](before-logo-1440.png), [after](after-logo-1440.png) | [Before](before-logo-2x-1440.png), [after](after-logo-2x-1440.png) |
| 390 px | [Before](before-logo-390.png), [after](after-logo-390.png) | [Before](before-logo-2x-390.png), [after](after-logo-2x-390.png) |

The white cutout now covers the complete wordmark and returns to the panel edge along a continuous curve. The warm rim and bottom highlight remain visible after the entrance settles. The top-center badge and its Contact tab stop are gone. The mobile service band remains as a short static list of the five services. The tablet and desktop rail keeps its pause and resume control.

Positions below are viewport-relative CSS px. The menu and headline values are right edges of the controls group and the headline box. The portrait measurements describe the layer before tilt transforms.

| Width | Menu right / headline right | Card left/top before → after | Avista card left/top | Vouge portrait width before → after | Hero bottom before → after |
| --- | --- | --- | --- | --- | --- |
| 1440 | 1368 / 1368 | 558/470 → 558/445 | 558/445 | 680 → 680 | 824 → 824 |
| 768 | 730 / 730 | 385/394 → 385/430 | 377/430 | 340 → 756 | 808 → 808 |
| 390 | 374 / 374 | 23/422 → 23/478 | 19/478 | 256 → 382 | 859 → 856 |

The portrait fills the tablet and phone hero and uses cover cropping with a different focal point for each layout. The tablet year strip stays to the left of the face. The mobile rail and year strip give way to the single-column stack, with a dark scrim behind the light copy. The desktop retains its side portrait with a shorter fade into the amber panel. Vouge’s copy, wordmark and card use their own proportions, which accounts for the remaining horizontal differences.

Chromium checked 320, 350, 351, 560, 575, 576, 620, 621, 768, 1000, 1001, 1199, 1200, 1319, 1320 and 1440 px. No horizontal overflow, logo and controls overlap, card clipping or card and headline text overlap was observed. The portrait layer matched the hero bounds through 1000 px. At 1000/1001 px the headline stays at y=237 and the card at y=460 as the portrait switches compositions. At 620/621 px the service list changes from a bottom band to a vertical rail and the content switches grids. At 320 px the copy wraps and the card fits from x=16 to x=304. [320 px full stack](after-320.png)

## Navigation and pointer motion

The refreshed tablet and phone recordings show Shift+Tab from the drawer close button wrapping to Contact and Tab returning to the close button, with Services both collapsed and expanded. The settled before/after images remain applicable because the repair changes keyboard focus behavior only.

- Avista desktop computed a 500 ms transition with `cubic-bezier(.23,1,.32,1)`. Vouge reveals the white inline bar leftward with that timing. The CTA bounding box and hamburger/close button position remain fixed. The drawer moves in from the right in 500 ms with `ease-in-out`, matching the live off-canvas transform. Both drawers measure 450 px at 768 px and fill the viewport at 390 px. The drawer contains the Vouge wordmark and the approved links.
- The recordings show opening, open, Services-expanded and closing states. Chromium exercised the drawer at 1199 px and the inline bar at 1200 px, including Services expansion. While open, resizing from 1440 to 390 kept Services expanded and moved focus to the drawer close button. Escape collapsed Services first, then returned focus to the opener. The close button and backdrop also returned focus. During closing, the navigation is inert and hidden from assistive technology. Reduced motion removes the transitions. The card’s Schedule a call link reached the Contact heading with keyboard input and touch. [Resize and pointer recording](resize-and-pointer.webm)
- The [live Avista Onepage](https://themexriver.com/wp/avista/home-01-onepage/) dot measured 12 px after scaling, with a settled center at the pointer and under 1 px residual offset 450 ms after a jump. It stays visible beyond the hero. Vouge uses a 12 px decorative dot that eases toward the pointer and clears at the hero edge. The browser checked initial idle, approach, stop at (960, 440), exit, touch and reduced motion. The dot ignores pointer events and is painted behind controls and focus outlines. The original grain, particle and portrait responses still run with eligible mouse input. [Avista stop](reference-cursor-stop-1440.png), [Vouge stop](cursor-stop-1440.png)

## Release dependencies

TEC-170’s hero copy and generated review portrait still require owner approval for production. Direct call and email destinations and any future guarantee or availability claims require approved details. Avista assets appear in reference evidence. Rights to reuse the original Avista portrait in production remain unconfirmed. [TEC-170 implementation and dependency notes](https://github.com/Techters-Marketing/vouge-web-design/pull/5)
