# TEC-176 homepage About review

Captured November 22, 2026 in Chromium. Before uses dev commit `5994f10c887877daedd28b91cef84c060db9c136` with default settings. After uses this evidence commit with `VOUGE_REVIEW_TEAM=true` in local development. The reference stills show the [live Avista homepage](https://themexriver.com/wp/avista/). The [TEC-102 audit](../tec-102/README.md) documents the One Page reference and its motion.

| CSS viewport | Avista scroll Y | Vouge scroll Y (before and after) | Section top in viewport | Captures |
| --- | ---: | ---: | ---: | --- |
| 1920 × 1080 | 715 | 728 | 108 px | [Reference](reference-1920.jpg) · [Before](before-1920.jpg) · [After](after-1920.jpg) |
| 1440 × 900 | 733 | 746 | 90 px | [Reference](reference-1440.jpg) · [Before](before-1440.jpg) · [After](after-1440.jpg) |
| 768 × 1024 | 705 | 718 | 102 px | [Reference](reference-768.jpg) · [Before](before-768.jpg) · [After](after-768.jpg) |
| 390 × 844 | 940 | 913 | −45 px | [Reference](reference-390.jpg) · [Before](before-390.jpg) · [After](after-390.jpg) |
| 320 × 780 | | 961 | −45 px | [Before](before-320.jpg) · [After](after-320.jpg) |

- The preview has three columns at 1600 and 1920 px. It has two at 1599, 1440 and 768 px and one at 390 and 320 px. At 1920 px both Vouge and Avista use column widths of approximately 670, 482 and 482 px. The sample quote uses Vouge copy and styling in place of Avista’s demo ratings and portraits. The mark and quote are side by side on desktop, reflow vertically at 768 px, and precede Values at phone sizes.
- The four portraits use fixed layer order 4 through 1. At scroll Y 26 they start at scale 0.7. At Y 372 they stagger from about 0.98 to 0.71 and reproduce those exact transforms on reverse scroll. All four settle at scale 1 at Y 728. Reduced motion presents the settled stack without transforms. [Entry](team-entry-1920.jpg) · [Intermediate](team-mid-1920.jpg) · [Reverse](team-reverse-1920.jpg) · [Reduced motion](team-reduced-motion-1920.jpg)
- At the matched mobile offsets, the label cleared the header and the heading top moved from approximately 88 to 112 px. The 24 px inset and opaque header surface keep the label readable on entry and prevent text bleeding between controls as it scrolls past. Checked incremental down and up scroll, the About heading fragment, Page Down and Page Up, touch drawer opening, focus wrapping, Escape focus restoration and the Get started link to `/contact` at both phone widths. No horizontal overflow was detected at the tested sizes.
- Application verification used the real local frontend. Browser routing rejected external and application API requests. API mocked; no real API/database used. This section requires no API.
- Public release of the Expert Team portraits requires approved Vouge team photos and usage rights. Public social proof requires verified and approved Vouge feedback or ratings and rights to any associated imagery.
