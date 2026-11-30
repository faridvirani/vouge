# TEC-193 portfolio preview evidence

Base revision `1386f70ed2c1dcc4789881fa8c444550e35b0171`. The implementation screenshots were captured from the source in this PR. Chromium used 1440×900, 768×1024 and 390×844 CSS-pixel viewports with touch enabled for the smaller widths. Application API and off-origin requests were rejected. No real API or database was used.

## Reference review before implementation

I recorded the [live Avista Home 01 Onepage portfolio](https://themexriver.com/wp/avista/home-01-onepage/) in Chromium and reviewed [sequential frames from the recording](reference-video-frames.jpg) alongside browser geometry and the [TEC-102 audit](../tec-102/README.md). The recording shows the entrance, four-card sequence, summary, exit into Experience and the return to the gallery. The live reference and implementation mid-scroll images both use an offset of +480 px from their section tops. Entrance images use −140 px for the reference and −130 px for Vouge to show each section boundary.

- At 1440 px, the reference cards measure 560, 498, 560 and 648 px wide in visual order. The right column starts 270 px below the left. The cards move upward with normal page scroll. The headline and lettering pin near the top, then leave as the summary enters. After pinning, the lettering top moves from viewport y=239 to y=279 over the first 960 px of section scroll. Its box narrows from 1,205 to 662 px as it scales down. Cards occlude the lettering and sometimes the main heading. Images show subtle pointer motion inside rounded clipping.
- At 768 px and 390 px, the reference disables pinning. The desktop source columns stack left-column cards first. At 390 px, card boxes are 366 px wide, but their tall image frames crop the art.
- The Vouge desktop heading pins at viewport y=90 while both columns pass over it, then releases at the gallery boundary as the summary enters. The lettering travels and scales independently behind the cards. At 768 px and 390 px the heading scrolls normally and the cards follow the reference’s source order: Nimo, Deloite, Company Logo, Topaap. The first three images use 312 px frames and Topaap uses a 390 px frame, with centered cover cropping from the original WebPs. The summary uses the approved copy and links to `/services`.

## Viewport comparisons

| Width | Live reference | Base | Implementation |
| --- | --- | --- | --- |
| 1440 | [Entrance](reference-1440.jpg), [scroll](reference-scroll-1440.jpg) | [Before](before-1440.jpg) | [Entrance](after-1440.jpg), [scroll](scroll-1440.jpg), [pin release](release-1440.jpg), [summary with focus](summary-1440.jpg) |
| 768 | [Entrance](reference-768.jpg), [scroll](reference-scroll-768.jpg) | [Before](before-768.jpg) | [Entrance](after-768.jpg), [scroll](scroll-768.jpg), [summary with focus](summary-768.jpg) |
| 390 | [Entrance](reference-390.jpg), [scroll](reference-scroll-390.jpg) | [Before](before-390.jpg) | [Entrance](after-390.jpg), [early scroll](scroll-early-390.jpg), [scroll](scroll-390.jpg), [summary with focus](summary-390.jpg) |

Compared with the entrance position, the lettering moved downward in document coordinates by 471, 248 and 232 px at the +480 px scroll offset at 1440, 768 and 390 px respectively. It returned to its original position when scrolling back. Switching to reduced motion kept the lettering fixed in document coordinates and disabled the heading pin. All four original WebP assets decoded at each width. All cards fit and the homepage had zero horizontal overflow at all three widths. The Services CTA displayed focus and opened `/services` via Enter on desktop and touch on tablet and mobile. Desktop pointer hover scaled the image within its frame. The before captures still represent the original PR base because the repair changes only the preview and its evidence. The reference captures still represent the live Avista states measured before coding. All implementation captures were refreshed for the repair. The Next.js development indicator identifies the isolated preview used for these captures.

The block-393 decision authorizes the four demo images from Avista's October 2025 uploads (`p1-img-1.webp` through `p1-img-4.webp`) for this preview. Each card is labeled “Demo project” and has no link. Production reuse needs confirmed publication rights. The preview follows the existing development-only pattern so its original images stay out of production builds.
