# TEC-175 homepage footer evidence

Captured November 22, 2026 in Chromium 159.0.8154.6, device scale 1. Baseline commit `28366aa84921bfa8eafc799b2812e2dd1fd60e3b` ends at the hero and has no footer, so the baseline files show the bottom of that page. Reference and implementation files frame the footer from its top in the settled state. The baseline used the development server and may show its indicator. The final Vouge captures used the local production build.

| Browser viewport | Live reference footer | Vouge baseline | Vouge footer |
| --- | --- | --- | --- |
| 1440 × 900 | [Reference](reference-1440.jpg) | [Before](before-1440.jpg) | [After](after-1440.jpg) |
| 768 × 1024 | [Reference](reference-768.jpg) | [Before](before-768.jpg) | [After](after-768.jpg) |
| 390 × 844 | [Reference](reference-390.jpg) | [Before](before-390.jpg) | [After](after-390.jpg) |

The last layout adjustment is limited to viewports at or below 600 px. The mobile screenshot and recording were refreshed, and the desktop, tablet, baseline and reference captures still represent their corresponding states.

The live Avista footer measured 767.66 px, 1042.31 px and 1308.88 px high at the respective widths. The [TEC-102 audit](../tec-102/README.md) identifies the [live Onepage route](https://themexriver.com/wp/avista/home-01-onepage/) and its original recordings. The [fresh reference recording](reference-interaction.webm) captures entrance from the preceding section and footer link/button hover states. The Vouge [desktop recording](after-interaction.webm) and [mobile recording](after-interaction-mobile.webm) cover the reveal, form feedback and back-to-top.

Vouge uses the official orange/red artwork, local navigation, orange controls with dark text, and CSS gradients behind the brand and legal row. The gradient is smoother than the reference artwork. Tablet places the contact pill beside the lower link groups. Mobile gives the newsletter the full first row, keeps link groups in two columns, gives the email pill its own row, and stacks the legal row. The expanding page offsets differ because the baseline ends after the hero and the live reference has more preceding sections.

API mocked; no real API/database used. The newsletter is a browser-only demo. The application browser checks rejected API and external requests and used synthetic email addresses. The contact address, social destinations, and Privacy Policy preview are labeled demo content.
