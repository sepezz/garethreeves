# Content decisions and publication checks

The user confirmed that Gareth is a proofreader with a PhD in English literature. Other editorial services cannot be inferred from the degree.

Implemented decisions:

- Proofreading is the sole advertised service. More substantial rewriting and changes to argument or structure are outside the advertised offer.
- Removed the placeholder portfolio and its nine dummy links.
- Removed the unqualified Reuters/peer-reviewed publication counts, CISI diploma wording and subject-expertise badges. These can return once Gareth’s role, qualification title and relevant experience are known.
- Retained Cambridge, Word/Track Changes, the existing CIEP membership/training statement and the exact two-word testimonial from the original source. No higher CIEP membership grade, additional training date, longer quote or client project detail has been invented.
- Used a simple agreed-brief/quote/review process. No fixed response time, rate, guaranteed availability or error-free result is promised.
- Replaced the map with a short location statement. A portrait can be added if Gareth supplies a suitable photograph.

Gareth should confirm before public deployment:

1. The retained CIEP membership and course statement is current and accurate. If it cannot be confirmed, remove the CIEP panel from About.
2. The testimonial is genuine and permission covers the attribution used. Remove it if permission is uncertain; do not manufacture a longer quotation.
3. The proposed enquiry workflow and optional style-sheet provision match his practice.
4. The privacy notice reflects who can access enquiry records, his retention/deletion criteria, email notifications, service-provider arrangements and applicable transfer safeguards. The text uses retention criteria rather than inventing a duration, but those criteria still need to match actual practice. It is a draft for owner review, not a certification of legal compliance.

Deployment checks that require the existing Netlify account:

- Enable form detection, confirm the recognised fields include `sample` and `bot-field`, and configure notifications to Gareth’s intended inbox.
- Verify the production origin used for canonical links and the sitemap.
- Send an explicitly authorised test enquiry and confirm both Netlify receipt and mailbox delivery. A successful build or client test is not evidence of delivery.
- Check direct URLs, the custom 404, API redirects and the form without JavaScript on the deployed site.

These account and factual checks do not require inventing new content, changing hosting providers or sending an unsolicited message.

## Completed verification

- Type checking, the production build and all 13 regression tests pass. The dependency audit reports zero known vulnerabilities.
- Checked desktop and narrow mobile layouts, light and dark appearance, mobile navigation, direct page loads, and preserving a draft when opening Privacy and returning. Fixed the wrapped mobile privacy link and the local preview’s page-refresh handling during these checks.
- The live writing feed loads. Automated tests cover archive failure, changed markup, request cancellation/timeouts and unknown access labels.
- Checked the generated HTML for all five pages and the not-found page. Verified canonical links, social metadata, identity data and the five-entry sitemap using a temporary test origin, then rebuilt without that test origin. Local preview returns the correct pages and a real HTTP 404.
- Initial JavaScript decreased from approximately 450.33 kB to 417.81 kB; the 15.24 kB writing-feed chunk loads separately. Removed the unused 468.57 kB map and stopped tracking installed dependencies and generated files.
- No public deployment or real enquiry submission has been performed.
