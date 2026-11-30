# TEC-194 homepage browser evidence

Baseline `cd5328a31c60b5ec17396e50895c3d9a75d75789`. The implementation screenshots show source revision `612007b97016573bb1a1434b0fa67b1eaced2ab4`. Chromium loaded the real local homepage in development with the existing synthetic preview data. The browser rejected application API and off-origin requests. No real API or database was used.

[Live Avista Home 01 Onepage](https://themexriver.com/wp/avista/home-01-onepage/) · [TEC-102 audit](../tec-102/README.md)

The comparisons align the hero bottom at 56% of viewport height and the Team, Features and Partners headings at 90, 100 and 100 CSS px from the top. The ribbon container is 190 px from the top in both ribbon stills. Browser scroll samples use corresponding section geometry because content and page heights differ.

| Viewport | Hero rim | Team | Ribbons | Features | Partners |
| --- | --- | --- | --- | --- | --- |
| 1440 × 900 | [Reference](reference-edge-1440.jpg) · [Before](before-edge-1440.jpg) · [After](after-edge-1440.jpg) | [Reference](reference-team-1440.jpg) · [Before](before-team-1440.jpg) · [After](after-team-1440.jpg) | [Reference](reference-ribbons-1440.jpg) · [After](after-ribbons-1440.jpg) | [Reference](reference-features-1440.jpg) · [Before](before-features-1440.jpg) · [After](after-features-1440.jpg) | [Reference](reference-partners-1440.jpg) · [Before](before-partners-1440.jpg) · [After](after-partners-1440.jpg) |
| 768 × 1024 | [Reference](reference-edge-768.jpg) · [Before](before-edge-768.jpg) · [After](after-edge-768.jpg) | [Reference](reference-team-768.jpg) · [Before](before-team-768.jpg) · [After](after-team-768.jpg) | [Reference](reference-ribbons-768.jpg) · [After](after-ribbons-768.jpg) | [Reference](reference-features-768.jpg) · [Before](before-features-768.jpg) · [After](after-features-768.jpg) | [Reference](reference-partners-768.jpg) · [Before](before-partners-768.jpg) · [After](after-partners-768.jpg) |
| 390 × 844 | [Reference](reference-edge-390.jpg) · [Before](before-edge-390.jpg) · [After](after-edge-390.jpg) | [Reference](reference-team-390.jpg) · [Before](before-team-390.jpg) · [After](after-team-390.jpg) | [Reference](reference-ribbons-390.jpg) · [After](after-ribbons-390.jpg) | [Reference](reference-features-390.jpg) · [Before](before-features-390.jpg) · [After](after-features-390.jpg) | [Reference](reference-partners-390.jpg) · [Before](before-partners-390.jpg) · [After](after-partners-390.jpg) |
| 1920 × 1080 | [Reference](reference-edge-1920.jpg) · [Before](before-edge-1920.jpg) · [After](after-edge-1920.jpg) | [Reference](reference-team-1920.jpg) · [Before](before-team-1920.jpg) · [After](after-team-1920.jpg) | [Reference](reference-ribbons-1920.jpg) · [After](after-ribbons-1920.jpg) | [Reference](reference-features-1920.jpg) · [Before](before-features-1920.jpg) · [After](after-features-1920.jpg) | [Reference](reference-partners-1920.jpg) · [Before](before-partners-1920.jpg) · [After](after-partners-1920.jpg) |

The development baseline goes directly from Team Members to Features. The updated ribbons cross at opposing angles, with an orange foreground track and one pause control. The reference previews show third-party artwork and claims. The implementation uses original art, the five Vouge service disciplines and no implied availability or guarantee. The Partners grid keeps its synthetic mark labels. Its artwork now follows the grid on tablet and mobile so the callout remains visible.

## Partners settled artwork

[1440 px](after-launch-1440.jpg) · [768 px](after-launch-768.jpg) · [390 px](after-launch-390.jpg) · [1920 px](after-launch-1920.jpg)

Production enablement still requires approved team and partner content. Reuse of the Avista assets shown in reference captures requires rights clearance. The implementation does not reuse those assets.

## Pointer and motion checks

- The fine-pointer dot showed on the hero, Team, Partners and footer at 1440 and 1920 px. Its computed pointer events were disabled. Tab hid the dot. Touch kept it hidden. [Footer pointer](after-cursor-footer-1440.jpg)
- At 1920 px, four portraits occupied the stack when the grid reached the bottom of the viewport, moved into their cards, and settled by the time the grid reached 21% of viewport height. A fast reverse scroll to the midpoint reproduced all four image rectangles. Reduced motion suppressed the handoff. For comparison, TEC-184 captured [the Avista wide midpoint](../tec-184/reference-mid-1920.jpg). [Entry](after-team-entry-1920.jpg) · [Midpoint](after-team-mid-1920.jpg) · [Settled](after-team-settled-1920.jpg) · [Reverse](after-team-reverse-1920.jpg)
- Hover selected the desktop card, keyboard focus was visible, and a second tap cleared the active card on tablet and mobile. [Keyboard](after-team-keyboard-1440.jpg) · [Tablet tap](after-team-touch-768.jpg) · [Mobile tap](after-team-touch-390.jpg)
- Both tracks paused with Enter and resumed with Space. Chromium reported reverse and normal animation directions. Reduced motion removed both track animations and the pause control. The document width equaled its viewport at all four sizes. [Desktop paused](after-ribbons-paused-1440.jpg) · [Mobile paused](after-ribbons-paused-390.jpg)
- The rocket travel factor was 1.00 on entry, 0.50 at midpoint and 0.00 when settled across the four widths. Reverse returned to 0.50 at the same scene offset. Reduced motion kept the settled composition. The front cloud stays below the main body at settle. TEC-183 captured [Avista midpoint](../tec-183/ref-mid.jpg) and [reverse](../tec-183/ref-reverse.jpg) at matching reference scroll offsets. Vouge uses different scene bounds and a shorter motion range that keeps its art and callout inside the layout. [Desktop midpoint](after-launch-mid-1440.jpg) · [Mobile midpoint](after-launch-mid-390.jpg)

The evidence-only commits leave the captured source and assets unchanged.
