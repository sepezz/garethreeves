**Gareth Reeves Editorial: website review, 5 September 2026**

This report records the findings before implementation. The code and copy have since been updated; see [README.md](./README.md) for verification and deployment details and [CONTENT_NOTES.md](./CONTENT_NOTES.md) for the factual checks that remain.

The site has a useful foundation: restrained colours, readable body text, reusable components and a straightforward enquiry form. The main opportunity is to make it sound like Gareth explaining his work to a prospective client. At present, the About page uses first person, while the home page, blog and form messages repeatedly describe him from the outside. Several passages also sound like draft instructions for building the site.

I reviewed all four pages, their shared components, theme, Substack integration, Netlify functions and configuration, HTML, package configuration and local assets. I inspected the local site at 1280 × 720, 390 × 844 and 320 × 740, checked light and dark appearances, and ran the production build. This report concerns the local code, rather than a verified deployed website. No application source was edited and no enquiry was submitted. Running the build refreshed the generated files in `dist`, including its tracked HTML file.

The priorities below distinguish confirmed defects from editorial recommendations and facts that Gareth needs to confirm. “High” means address before presenting this as a finished professional website; “medium” means the next improvement pass; “low” means useful maintenance or refinement.

1. **High — make Gareth the speaker throughout.**

   The opening “Academic editor/proofreader who turns draft work…” reads like a description of someone else. The process cards say “Works”, “Provides” and “Returns”, the blog says “Recent posts from Gareth Reeves”, and the success message promises that “Gareth will get back to you”. These undermine the personal voice established on About. Use “I”, “my” and “you” in explanatory prose. Neutral interface labels such as “Home”, “Proofreading” and “Request a quote” are fine. Preserve genuine client quotations in the client’s voice.

   References: [home introduction](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:85), [process cards](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:278), [blog introduction](/Users/richardhanney/Documents/websites/garethreeves/src/pages/BlogPage.tsx:173), [success message](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:149).

2. **High — agree the actual service offer, with proofreading prominent.**

   The site gives equal weight to proofreading, copyediting and developmental editing. It also promises work on structure and argument. Gareth should confirm that all three are services he offers. If proofreading is his main service, lead with it and explain additional editing separately. The proofreading description currently omits the word “spelling” and uses “surface-level corrections”, which undersells the service. Describe the checks and deliverables concretely, including any layout, reference or formatting checks only where they are actually included.

   Proofreading and rewriting are different services: the CIEP describes proofreading as a final check and distinguishes it from changing style, rewriting or moving paragraphs. For student work, ask for the institution’s policy before agreeing the scope; permitted assistance varies. [CIEP explanation](https://www.ciep.uk/resource/what-is-proofreading.html), [University of Dundee guidance](https://www.dundee.ac.uk/corporate-information/guidance-proofreading-written-submissions-assessment).

   References: [service descriptions](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:203), [hero promises](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:96).

3. **High — replace or remove the placeholder portfolio.**

   All nine portfolio links point to `#`; none opens a work sample. Labels such as “Monograph sample” are placeholders. “Selected work can be presented by publication type, project scale, and subject area” is a planning note rather than finished copy. This is particularly damaging on a proofreader’s website because the reader is assessing care and reliability.

   Use genuine projects with Gareth’s role, document type, subject and a usable link where disclosure is permitted. An anonymised description of real work is also useful. Keep authored publications separate from work he proofread or edited. If examples are not ready, remove this section until they are.

   References: [placeholder data](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:27), [portfolio introduction](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:369), [dummy links](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:411).

4. **High — give the pages real URLs. Confirmed in the browser.**

   Clicking About changes the screen but leaves the address at `/`. Refreshing returns to Home. The same state-based mechanism drives the other pages, so visitors cannot reliably bookmark or share them and browser history does not represent those page changes. `BrowserRouter` is already installed and mounted, but the app chooses its page using React state.

   Implement routes for Home, About, Blog and Contact, and use proper navigation links. Give each route an appropriate title and description. Configure Netlify’s fallback for these routes after the API rules, and check direct visits, refresh, Back and Forward. A missing route should have a useful not-found state.

   References: [page state](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:83), [navigation handler](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:133), [router wrapper](/Users/richardhanney/Documents/websites/garethreeves/src/main.tsx:8), [Netlify redirects](/Users/richardhanney/Documents/websites/garethreeves/netlify.toml:5).

5. **High — make the sample and quotation process unambiguous.**

   The form requests a 500-word sample but provides only a generic Message field and no attachment control. A visitor can paste it into Message, but that instruction is missing. The simplest fix is to label the field “About your project and sample” and explain where to paste the sample; alternatively provide a separate optional sample field or invite an email attachment. Do not add uploads unless Gareth wants to receive files this way.

   Explain what happens after an enquiry: Gareth reviews the brief and sample, confirms suitability and availability, and supplies a quote. Confirm his actual turnaround and pricing approach before promising them. “You will have a clear sense…” is vague and does not explain the next step. The Contact screen repeats his email address three times; one prominent alternative is enough.

   References: [sample instruction](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:115), [message field](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:219), [Contact introduction](/Users/richardhanney/Documents/websites/garethreeves/src/pages/ContactPage.tsx:20).

6. **High — complete the form’s honeypot wiring and verify deployed delivery.**

   The React form declares a `bot-field` honeypot, but the static form in `index.html` declares neither the honeypot attribute nor its input. The submitted body also omits `bot-field`, so a value entered into it would not reach Netlify through this handler. Synchronise the static declaration, visible form and payload. This is a defect in the intended extra spam protection; it does not establish that Netlify’s other spam filtering is absent.

   The ordinary form fields and URL-encoded submission follow the expected pattern. Separately verify that form detection and email notifications are configured on the deployed site, then carry out an authorised delivery test. Local Vite rendering and an HTTP success status alone do not prove that Gareth received an enquiry. [Netlify form setup](https://docs.netlify.com/manage/forms/setup/), [Netlify honeypot guidance](https://docs.netlify.com/manage/forms/spam-filters/).

   References: [static form](/Users/richardhanney/Documents/websites/garethreeves/index.html:22), [submission body](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:72), [React honeypot](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:178).

7. **High — explain how enquiry information and samples are handled.**

   The site requests names, email addresses and unpublished writing without an accompanying privacy notice or link. Add a short explanation next to the form and a fuller notice linked from the footer. It should accurately describe who handles enquiries, why information is collected, relevant providers such as Netlify, retention, rights and contact details. Gareth must supply the actual practices; do not invent a retention period or an absolute confidentiality promise. The ICO lists the information that should be supplied and currently marks its guidance as under review following legislative changes. [ICO privacy-information guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/).

   References: [form](/Users/richardhanney/Documents/websites/garethreeves/src/components/ContactForm.tsx:173), [footer](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:212).

8. **Medium — substantiate the experience and qualifications.**

   The home page lists a PhD, 20 years in publishing, approximately 30 peer-reviewed articles, more than 100 Reuters articles and a Level 6 CISI diploma. The article counts do not say whether Gareth wrote, edited or proofread the pieces. Specify his role and link to supporting material where available. Confirm the exact qualification name and current CIEP membership wording. “Recent CIEP training” will become stale; use a completion year or remove “Recent”. Describe experience editing medical or financial material precisely rather than leaving visitors to infer a separate professional qualification.

   The About page should explain his background and why it helps clients, with a genuine portrait if Gareth wants one. Its current three short paragraphs and large map tell the reader relatively little about him. The two-word testimonial would be more persuasive with a longer authentic quotation and project context, where permission allows. Keep its wording accurate and make clear that the affiliation identifies the client.

   References: [credentials](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:305), [CIEP panel](/Users/richardhanney/Documents/websites/garethreeves/src/components/CiepMembershipPanel.tsx:40), [About copy](/Users/richardhanney/Documents/websites/garethreeves/src/pages/AboutPage.tsx:53), [testimonial](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:354).

9. **Medium — shorten the opening and reduce repetitive space.**

   At 1280 × 720 the oversized headline takes five lines, and the main introductory paragraph and hero quote button extend below the first viewport. The header quote button remains visible. The home page is about 6,265 pixels tall at this size and about 7,168 pixels tall at 390 pixels wide. Individual short sections consume substantial space because of repeated padding, cards and dividers.

   Use a shorter headline, reduce desktop hero padding, and give the main quote button a stronger filled treatment. Bring a concise credential statement near the introduction. Combine overlapping material about services and process, use a compact three-step process, and move detailed credentials to About. Keep the calm palette and readable body text. Consider a modest serif heading style if Gareth wants a more literary appearance, but a typography overhaul is optional.

   References: [hero spacing](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:77), [heading scale](/Users/richardhanney/Documents/websites/garethreeves/src/theme.ts:26), [section padding](/Users/richardhanney/Documents/websites/garethreeves/src/components/Section.tsx:26).

10. **Medium — simplify navigation and the route to an enquiry.**

    “Request a Quote” goes to the form at the bottom of Home, while “Contact” opens another screen containing the same form. Choose a single destination for quotation enquiries, preferably Contact, and preserve any draft fields when navigating within that flow. Put services ahead of the blog in the information hierarchy. A sensible order is Home, Services, About me, My writing, Contact, with one clearly emphasised quote action. Services can remain a section of Home with a functioning fragment link.

    On About, the full-width mobile social buttons contain only small icons. Visible labels such as “My LinkedIn profile” and “Read my doctoral thesis” would explain their value. Make the map smaller or replace it with a simple location line. Keep the designer credit, but give the footer Gareth’s identity, contact and useful navigation too.

    References: [quote handling](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:148), [navigation order](/Users/richardhanney/Documents/websites/garethreeves/src/components/Header.tsx:29), [About links](/Users/richardhanney/Documents/websites/garethreeves/src/pages/AboutPage.tsx:80).

11. **Medium — repair keyboard access and page structure.**

    The clickable brand is an `h6` with an `onClick` handler, no link and no tab stop. Keyboard users cannot activate it as a Home link. The rendered pages have no `main` or `nav` landmarks. Navigation lacks `aria-current`; the menu trigger lacks an expanded-state relationship. Blog post titles look like headings but render as anchors without heading elements. The testimonial is marked as a heading instead of a quotation.

    Use a real brand link, a labelled navigation region, a main region and a skip link. Mark the active route, expose the menu state, and move focus appropriately after page changes. Render blog titles as headings containing links, and the testimonial as a quotation with attribution. Respect reduced-motion preferences for smooth scrolling and transitions. The existing labelled icon buttons, native form controls and email input type are useful foundations.

    References: [brand](/Users/richardhanney/Documents/websites/garethreeves/src/components/Header.tsx:95), [menu trigger](/Users/richardhanney/Documents/websites/garethreeves/src/components/Header.tsx:173), [app layout](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:203), [blog title](/Users/richardhanney/Documents/websites/garethreeves/src/components/BlogPostCard.tsx:131), [scroll behaviour](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:187).

12. **Medium — increase contrast for small secondary text.**

    The light theme reduces already-muted text further with opacity. Using the browser’s computed colours and compositing the backgrounds, the additional-credentials caption is approximately 3.17:1, the training line 3.89:1 and the footer 3.29:1. These are below the 4.5:1 AA threshold for text at these sizes. Remove unnecessary opacity and check both themes. The transparent sticky header also changes appearance over images; a more opaque background would make its readability steadier. [W3C text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

    References: [training and credential opacity](/Users/richardhanney/Documents/websites/garethreeves/src/components/CiepMembershipPanel.tsx:52), [footer opacity](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:226), [header background](/Users/richardhanney/Documents/websites/garethreeves/src/components/Header.tsx:76).

13. **Medium — keep the blog available if the archive scrape fails.**

    The blog successfully loaded during this review, and “View more” increased the displayed cards from six to twelve. However, the code requires both RSS and archive requests to succeed, and requires the archive to match particular Substack HTML selectors. A failed request or markup change throws away an otherwise usable feed. This is a confirmed failure path in the code, not an observed live outage.

    Make archive enrichment optional, show feed posts when access metadata is unavailable, and keep a direct link to Gareth’s writing. Add bounded request timeouts and a sensible retry path. Existing proxy responses already have a five-minute cache header; consider retaining parsed results during navigation to avoid repeated loading and parsing. For a larger improvement, parse/cache a compact post summary response on the server instead of sending a full archive page to every reader.

    References: [archive selectors](/Users/richardhanney/Documents/websites/garethreeves/src/lib/substack.ts:119), [coupled requests](/Users/richardhanney/Documents/websites/garethreeves/src/lib/substack.ts:171), [feed proxy](/Users/richardhanney/Documents/websites/garethreeves/netlify/functions/substack-feed.cjs:5), [archive proxy](/Users/richardhanney/Documents/websites/garethreeves/netlify/functions/substack-archive.cjs:5).

14. **Medium — correct blog labels and remove implementation language.**

    `BlogPostCard` explicitly maps `unknown` access to “Free”. Hide the badge or use a neutral label when status is unverified. In `BlogPage`, the second `posts.length > 0` branch is unreachable because the same condition has already been handled. Remove it. Several current cards display only “Read more” as the excerpt; omit such filler or use an available public description. Do not imply the site contains a complete archive: “View more” reveals more entries already returned by the feed.

    Replace the explanations about automatic cards, archives and RSS with a short first-person introduction to what Gareth writes. For example: “I write about books and reading on Substack. You can browse my latest posts below.” Use neutral error wording such as “My latest posts couldn’t be loaded. You can still read my writing on Substack.” Do not change imported article wording merely to make the website’s introductory voice consistent.

    References: [unknown becomes free](/Users/richardhanney/Documents/websites/garethreeves/src/components/BlogPostCard.tsx:45), [unreachable branch](/Users/richardhanney/Documents/websites/garethreeves/src/pages/BlogPage.tsx:273), [technical introduction](/Users/richardhanney/Documents/websites/garethreeves/src/pages/BlogPage.tsx:173).

15. **High for repository maintenance — stop tracking installed dependencies.**

    Git tracks 40,120 files under `node_modules`, even though that directory is now in `.gitignore`. Adding an ignore rule does not untrack existing files. The repository also tracks selected build output, TypeScript build-information files, generated Vite configuration files and Finder metadata. This adds substantial noise and makes clean builds and reviews harder.

    Remove generated dependencies and build artefacts from the Git index while retaining the local files as needed. Keep the dependency manifest and lockfile, install reproducibly with `npm ci`, and build during deployment. Review the resulting cleanup diff; history rewriting is unnecessary for this routine correction.

    Evidence: `git ls-files` reported 40,165 tracked files in total. Reference: [current ignore rules](/Users/richardhanney/Documents/websites/garethreeves/.gitignore:1).

16. **Medium — remove competing Vite configurations and make deployment explicit.**

    Both `vite.config.ts` and generated `vite.config.js` are present. The installed Vite version checks the JavaScript filename before the TypeScript filename. Their current settings match, but editing TypeScript and starting development without recompiling can use stale JavaScript settings. Configure one source of truth and prevent generated configuration files being written beside it, or explicitly select the TypeScript config.

    `netlify.toml` specifies the publish directory and functions but no build command. That may be configured in Netlify’s dashboard; it cannot be established from the repository. Put the intended build command and supported runtime in versioned configuration and verify a clean deployment. The tracked `dist/index.html` references a JavaScript bundle that is not itself tracked, so publishing a checkout without building would be incomplete.

    References: [TypeScript build settings](/Users/richardhanney/Documents/websites/garethreeves/tsconfig.node.json:1), [TypeScript Vite config](/Users/richardhanney/Documents/websites/garethreeves/vite.config.ts:1), [generated config](/Users/richardhanney/Documents/websites/garethreeves/vite.config.js:1), [Netlify build settings](/Users/richardhanney/Documents/websites/garethreeves/netlify.toml:1).

17. **Medium — improve loading efficiency without a wholesale rewrite.**

    The production build passed in about five seconds. It transformed 11,556 modules and emitted approximately 450.33 kB of JavaScript, or 142.67 kB gzipped. Transformed-module count is build work, not the number of modules delivered to visitors. Some icon imports use the top-level MUI barrel; use the existing direct-import style consistently to reduce development/build work. Do not assume this alone produces a matching reduction in production bundle size. [MUI import guidance](https://mui.com/material-ui/guides/minimizing-bundle-size/).

    The England map is 468.57 kB, or 143.49 kB gzipped, and is larger than the entire JavaScript bundle before compression. It is lazy-loaded on About, so this is primarily an About-page cost. Optimise or simplify the SVG and reserve its aspect ratio to reduce layout movement. Lazy-load the Blog page and its parsing code if keeping React. Shared components, system fonts and existing lazy image loading are already sensible choices.

    References: [barrel icon import](/Users/richardhanney/Documents/websites/garethreeves/src/pages/HomePage.tsx:1), [eager page imports](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:16), [map rendering](/Users/richardhanney/Documents/websites/garethreeves/src/pages/AboutPage.tsx:140).

18. **Medium — improve search and sharing information.**

    The only document title is “Gareth Reeves Editorial”, and there is one generic description. There are no canonical links, social-sharing metadata, sitemap or structured identity information in the reviewed source. Use a descriptive home title such as “Gareth Reeves | Academic proofreader in Cambridge”, then distinct titles for real routes. Add a suitable sharing image and description. A sitemap should list genuine routes once they exist. `lang="en-GB"` would express the intended variety more precisely; the current `en` is valid rather than a spelling error.

    The initial HTML contains an empty application root and a hidden form, so the main content depends on JavaScript. Consider prerendering the core service and biography pages if search visibility and fast initial content are priorities. There is no need to introduce a large new application framework merely for these four pages.

    Reference: [HTML metadata and application root](/Users/richardhanney/Documents/websites/garethreeves/index.html:2).

19. **Low — fix theme preference handling and consolidate small maintenance issues.**

    On first mount the app saves its resolved system theme as a stored preference. The system-theme change listener then sees a stored value and ignores later OS changes. Persist only an explicit user choice, or model “system”, “light” and “dark” separately. Guard storage access so unavailable storage cannot prevent rendering. The visible theme toggle itself worked during inspection.

    The configurable Substack publication URL, development proxy targets and serverless source URLs can disagree because they are defined separately. Consolidate their configuration. Extract repeated card-grid styling where it materially reduces duplication; avoid adding memoisation or abstraction to every small component. Add brief setup/deployment documentation and a small set of meaningful checks for routing, the form payload and degraded blog loading. The package currently has no lint or test scripts. Dependency security advisories were not audited as part of this review.

    References: [theme persistence](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:88), [system theme listener](/Users/richardhanney/Documents/websites/garethreeves/src/App.tsx:97), [Substack configuration](/Users/richardhanney/Documents/websites/garethreeves/src/lib/substack.ts:38), [package scripts](/Users/richardhanney/Documents/websites/garethreeves/package.json:6).

The UK copy pass found relatively few obvious spelling errors. The more substantial problems are viewpoint, vague phrasing, inconsistent capitalisation and unfinished text. “Enquiry”, “labelled” and “copyediting” are appropriate. Serial commas are a legitimate UK house-style choice and should not be removed simply because the site is British. Use sentence case consistently for buttons and headings, preserve formal qualification/course names accurately, and use lower case for ordinary subject names such as “history” and “English literature”. Avoid promising flawless or guaranteed publication-ready work.

| Current wording | Suggested wording or action |
| --- | --- |
| Freelance Academic Editing | Academic proofreading, if this is the agreed lead service |
| Academic editor/proofreader who turns draft work into polished and precise prose. | I help you prepare your writing for submission or publication. |
| Careful editorial support for books, theses, journal articles, reports, and specialist writing. | I proofread books, theses, journal articles, reports and specialist writing. |
| How the work is handled | How I work |
| Track Changes workflow with clear comments | I use Track Changes and comments in Microsoft Word. |
| Practical feedback, optional style sheet, and careful subject handling | I explain my suggestions clearly and provide a style sheet where agreed. |
| Editing at the level your draft requires. | How I can help |
| A final-stage review for grammar, punctuation, consistency, and surface-level corrections. | I check spelling, grammar, punctuation and consistency before you submit or publish your work. |
| The core focus is academic writing in English Literature and History… | I specialise in academic writing in English literature and history… |
| Works in Microsoft Word… | I work in Microsoft Word… |
| Provides feedback… | I provide feedback… |
| Returns an edited document… | I return your document… |
| Request a Quote / Send Enquiry | Request a quote / Send enquiry |
| Thanks - your enquiry has been sent successfully. Gareth will get back to you soon. | Thank you for your enquiry. Your message has been sent, and I’ll be in touch soon. |
| You can also email directly at | You can also email me at |
| Writing from Substack. | My writing |
| Recent posts from Gareth Reeves appear here automatically… | I write about books and reading on Substack. Browse my latest posts below. |
| Posts appear automatically from Gareth’s Substack archive and RSS feed. | Delete; this explains implementation rather than the writing. |
| We couldn’t connect to Substack. | My latest posts couldn’t be loaded. |
| Open the Substack source | Read my writing on Substack |
| Careful editorial work for serious writing. | About me, or a more personal introduction to Gareth’s background |
| Thesis | Read my doctoral thesis |

A possible opening, based on the identity and services described in the current site, is:

> **I help you prepare your writing for submission or publication.**
>
> I’m Gareth Reeves, a freelance proofreader based in Cambridge. I work with academics, authors and professionals on books, theses, journal articles, reports and specialist writing.
>
> I check spelling, grammar, punctuation and consistency, while respecting your meaning and voice.
>
> **Request a quote** · **About me**

If Gareth confirms that copyediting and developmental editing are part of his offer, add a short, distinct explanation of each. A proposed process is: send a brief and sample; agree the service, fee and deadline; receive a document with tracked changes and comments. This is proposed website copy and needs to match Gareth’s actual working practice.

The remaining content decisions are factual: Gareth’s exact services, the permitted scope for assessed work, his CIEP membership wording and training date, his role in the cited publications, authorised portfolio examples and testimonial wording, and his pricing, delivery and information-handling practices. These should be settled before turning the draft wording into published promises.

Implementation should start with the personal introduction, service definitions, portfolio and quotation flow; then fix routes, form wiring and accessibility; then tidy repository/build configuration and improve blog resilience and loading. The responsive layout broadly held together at the inspected phone widths. The production build and blog pagination passed, but this review does not verify production email delivery, every external destination, or a complete accessibility/security certification.
