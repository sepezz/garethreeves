# Gareth Reeves Editorial

Personal proofreading website built with React, TypeScript and Material UI. Netlify hosts the static pages, processes the contact form and proxies Gareth’s Substack feeds. The production build prerenders the five public pages and a not-found page; React hydrates them for navigation and interactions.

## Develop and verify

Use Node 22 (`.nvmrc`), then:

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
npm run preview
```

The dev and preview commands explicitly select `vite.config.ts`. Type checking does not emit a competing JavaScript configuration. Dependencies, compiled output, build caches and Finder metadata are not tracked in Git.

Contact submissions intentionally fail in a plain Vite dev/preview server: a local HTTP 200 must not be mistaken for delivery. Tests mock the delivery boundary and never email anyone. Use an authorised Netlify deployment test to confirm delivery to Gareth.

## Deployment

Keep the existing Netlify site. `netlify.toml` declares Node 22, `npm run build`, the `dist` publish directory, functions and routes. There is no need to move hosting providers. Direct page requests use generated HTML. Unknown paths serve `404.html` with a 404 status; API redirects take precedence.

Netlify’s `URL` environment variable supplies the production origin for canonical links, structured identity metadata and the sitemap. To override it (or build outside Netlify), copy `.env.example` to `.env` and set `VITE_SITE_URL` to the public HTTPS origin. With no origin, local builds deliberately omit canonical links and sitemap URLs rather than inventing a domain. The existing brand icon supplies a small square social preview.

`SUBSTACK_PUBLICATION_URL` is one shared HTTPS publication origin for the browser, development proxies and Netlify functions. Changing it requires a new build and updating the function environment. The browser’s blog code is loaded separately, caches parsed posts for five minutes, bounds requests, and still displays RSS posts if the optional archive metadata cannot be read. Unknown access is never labelled free. The full archive remains on Substack.

Netlify needs **form detection enabled** and **email notifications configured** in its dashboard. The static declaration in `index.html` is the form schema. Keep it in sync with `ContactFields` and the form controls whenever fields change; the regression test checks this. The honeypot is declared in static HTML and included in the submitted body. A non-JavaScript submission uses the same fields and the static thank-you page.

## Content and privacy

The confirmed positioning is a proofreader with a PhD in English literature. The copy does not advertise copyediting or developmental editing, infer medical/financial qualifications, or present placeholder projects as a portfolio. Article counts and the ambiguous CISI qualification were removed rather than assigned an invented role or title.

Before publishing, review the remaining factual items in [CONTENT_NOTES.md](./CONTENT_NOTES.md), particularly the existing CIEP statement and actual enquiry-retention practices. No deployment or email submission is performed by the build or test scripts.

Appearance is the only preference stored locally. The default follows the operating system; choosing System clears the explicit preference. Enquiry drafts stay in React memory across routes, including a visit to Privacy, and are never saved in browser storage. A refresh discards the draft. Successful submission clears it; a failed or timed-out submission preserves it.

The tests cover direct navigation and history, draft preservation and submission outcomes, static form fields and honeypot encoding, inaccessible storage, archive failure/changed markup, request cancellation/timeouts, safe post URLs and unknown access badges. The pre-rendered output should also be checked after changing route metadata or the production build.
