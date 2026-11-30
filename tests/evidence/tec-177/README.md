# TEC-177 Contact evidence

The [Avista Contact reference](https://themexriver.com/wp/avista/contact-us/) was captured on 2026-11-22. The [TEC-102 audit](../tec-102/README.md) covered the wider theme. The Contact pass observed scroll, CTA hover, and textarea focus without submitting the reference form.

| Viewport | Reference | Before | After |
| --- | --- | --- | --- |
| 1440 × 900 | [Cards](reference-1440.jpg), [form](reference-form-1440.jpg) | [Route](before-1440.jpg) | [Route](after-1440.jpg), [form](after-form-1440.jpg), [success](after-success-1440.jpg) |
| 768 × 1024 | [Cards](reference-768.jpg), [form](reference-form-768.jpg) | [Route](before-768.jpg) | [Route](after-768.jpg), [form](after-form-768.jpg) |
| 390 × 844 | [Cards](reference-390.jpg), [form](reference-form-390.jpg) | [Route](before-390.jpg) | [Route](after-390.jpg), [form](after-form-390.jpg) |

Local route screenshots start at scroll position zero. The reference cards used scroll offsets of 549, 533, and 522 px in viewport order to align the assistance heading. The scrolled form stills align the inquiry heading approximately 125 px from the viewport top. The reference form measured 550.5, 656, and 326 CSS px wide. The desktop form sits beside the supporting cards and moves below them at tablet and mobile widths. The mobile assistance and profile cards stack in both designs.

The before screenshots show `59ae08a53abd0e8b66cc9caf37c467f696b01392`. The after screenshots and scenarios use a production build of `92a4ddcef62146d90f91e4f0a77c91296ac5dd50`. The evidence commit adds only captures and these notes.

Chromium blocked all unexpected traffic and exercised required-field errors, corrective retry, optional inputs, pending controls, duplicate submit protection, success and reset, CTA navigation and focus, touch submission, hover motion, preview tilt, and reduced motion. The form is a local demo and made no API, database, or mail requests.

## Submission review

TEC-177 accepts client-side validation and demo success when there is no approved backend. On the production build of `c45bff5c0b9c478e66ffd5e20b89d6e765c84283`, Chromium passed at 1440, 768 and 390 px. Synthetic invalid input focused the affected field, corrected input reached the pending state, duplicate submission was ignored, and demo success reset the form. The browser intercepted traffic and allowed only local page and asset requests. No real API, database or mail was used.

The [PR submission finding](https://github.com/Techters-Marketing/vouge-web-design/pull/15#discussion_r4659958981) describes release work covered by [TEC-114](https://linear.app/techters-marketing/issue/TEC-114), which is archived. Production submission still requires an approved recipient and request contract, server error and retry behavior, spam protection, and separate delivery verification.

This review repair changes only the evidence notes. The application source, assets and screenshots match the browser-tested revision, so the original before and after captures still represent their respective states.
