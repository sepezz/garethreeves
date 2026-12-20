# Content decisions and publication checks

The user confirmed that Gareth is a proofreader with a PhD in English literature. Other editorial services cannot be inferred from the degree.

Implemented decisions:

- Proofreading is the sole advertised service. More substantial rewriting and changes to argument or structure are outside the advertised offer.
- Removed the placeholder portfolio and its nine dummy links.
- Removed the unqualified Reuters/peer-reviewed publication counts, CISI diploma wording and subject-expertise badges. These can return once Gareth’s role, qualification title and relevant experience are known.
- Retained Cambridge, Word/Track Changes, the existing CIEP membership/training statement and the exact two-word testimonial from the original source. No higher CIEP membership grade, additional training date, longer quote or client project detail has been invented.
- Used a simple agreed-brief/quote/review process. No fixed response time, rate, guaranteed availability or error-free result is promised.
- Replaced the map with a short location statement. A portrait can be added if Gareth supplies a suitable photograph.

## December 2026 update

The user supplied the Entry-Level Member badge and confirmed current CIEP membership, training and logo use, permission for the attributed testimonial and the optional style sheet. The writing page uses RSS only, and the two selected essays provide a static fallback. Earlier verification notes below describe the September version.

The privacy notice still uses general retention criteria. Verify how access and deletion work in Netlify and email before promising a specific period. The owner should check the actual providers, notifications, applicable transfer safeguards and retention rules for declined and accepted work.

Deployment checks that require the existing Netlify account:

- Enable form detection, confirm the recognised fields include `sample` and `bot-field`, and configure notifications to Gareth’s intended inbox.
- Verify the production origin used for canonical links and the sitemap.
- Send an explicitly authorised test enquiry and confirm both Netlify receipt and mailbox delivery. A successful build or client test is not evidence of delivery.
- Check direct URLs, the custom 404, API redirects and the form without JavaScript on the deployed site.

These account and factual checks do not require inventing new content, changing hosting providers or sending an unsolicited message.

## Editorial design review — September 2026

- Added self-hosted Newsreader typography, a simpler wordmark, fine rules in place of service cards, and a footer appearance selector.
- Updated the favicon to an outlined Newsreader G (weight 500, optical size 12) in warm cream on the existing dark green. `public/favicon.svg` is the scalable source; PNG, multi-size ICO and opaque Apple touch icon fallbacks match it. Versioned icon links refresh previously cached favicons.
- Moved the existing, unchanged testimonial into the introduction. The user has no additional testimonials and does not want the old portrait used.
- Added the verified thesis title, *Education or Exile: Individualism and Social Utility, 1870–1914*, from [Durham’s indexed thesis](https://etheses.durham.ac.uk/id/eprint/16177/1/Revised_thesis_2025.pdf). The existing repository link is retained; its certificate could not be validated by the browser during this review.
- Selected Gareth’s published essays on [Brideshead Revisited](https://garethareeves.substack.com/p/modern-library-top-100-brideshead) and [The Adventures of Augie March](https://garethareeves.substack.com/p/modern-library-top-100-the-adventures) from his Modern Library Top 100 series for the homepage. These are fixed selections, not a latest-posts feed. The full writing page still uses the live feed.
- These changes are for local review; the user requested no commit or push.

## Completed verification

- Type checking, the production build and all 13 regression tests pass. The dependency audit reports zero known vulnerabilities.
- Checked desktop and narrow mobile layouts, light and dark appearance, mobile navigation, direct page loads, and preserving a draft when opening Privacy and returning. Fixed the wrapped mobile privacy link and the local preview’s page-refresh handling during these checks.
- The live writing feed loads. Automated tests cover archive failure, changed markup, request cancellation/timeouts and unknown access labels.
- Checked the generated HTML for all five pages and the not-found page. Verified canonical links, social metadata, identity data and the five-entry sitemap using a temporary test origin, then rebuilt without that test origin. Local preview returns the correct pages and a real HTTP 404.
- Initial JavaScript decreased from approximately 450.33 kB to 417.81 kB; the 15.24 kB writing-feed chunk loads separately. Removed the unused 468.57 kB map and stopped tracking installed dependencies and generated files.
- No public deployment or real enquiry submission has been performed.

## Service pages

Gareth accepts clients across the UK and is based in Cambridge. Fees and return dates are agreed per project. The Services FAQs make no fixed pricing, turnaround, confidentiality or retention commitments. The four service pages include guidance on preparing a document for proofreading.

## Resources

The six first-person guides in src/constants/resources.ts are drafts for Gareth’s approval before deployment. Keep fees individual to each project. Omit published prices, industry benchmarks, example costs and links to rate tables. The examples are illustrative and do not describe clients. Add actual publication dates only once known.

The HTML checklist reads src/constants/checklist.json. After editing it, run `python3 scripts/checklist.py` with ReportLab installed and check the one-page PDF in public/. Keep each item to one line.
