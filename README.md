# Gareth Reeves Editorial

Personal proofreading website built with React, TypeScript and Material UI. Netlify hosts the static pages, processes the contact form and proxies Gareth’s Substack RSS feed. The production build prerenders the ten public pages and a not-found page; React hydrates them for navigation and interactions.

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

Netlify’s `URL` environment variable supplies the production origin for canonical links, structured identity metadata and the sitemap. To override it (or build outside Netlify), copy `.env.example` to `.env` and set `VITE_SITE_URL` to the public HTTPS origin. With no origin, local builds deliberately omit canonical links and sitemap URLs rather than inventing a domain. The wide social preview lives in public/social-preview.png. The footer reads the year embedded at build time and updates it in the browser after hydration and on New Year’s Day.

`SUBSTACK_PUBLICATION_URL` is one shared HTTPS publication origin for the browser, development proxies and Netlify functions. Changing it requires a new build and updating the function environment. The writing page initially shows two selected essays. The separate feed module reads only RSS and caches parsed posts for five minutes. The Netlify function accepts up to 1 MiB of XML within eight seconds from the fixed publication feed, with no redirects. Post links must belong to the configured HTTPS origin. Netlify resizes Substack CDN covers on supported deployments, with direct images as a fallback.

Netlify runs the tests before building. The final prerender process uses production mode to match client style generation. On a deployment preview, check the enforced and report-only security policies, the image resizing service and immutable caching of fingerprinted assets. Check navigation and forms in both themes. A plain Vite preview does not apply hosting headers.

Netlify needs **form detection enabled** and **email notifications configured** in its dashboard. The static declaration in `index.html` is the form schema. Keep it in sync with `ContactFields` and the form controls whenever fields change; the regression test checks this. The honeypot is declared in static HTML and included in the submitted body. A non-JavaScript submission uses the same fields and the static thank-you page.

## Content and privacy

The confirmed positioning is a proofreader with a PhD in English literature. The copy does not advertise copyediting or developmental editing, infer medical/financial qualifications, or present placeholder projects as a portfolio. Article counts and the ambiguous CISI qualification were removed rather than assigned an invented role or title.

CIEP membership, training, logo use, testimonial attribution and the optional style sheet were confirmed on 20 December 2026. The owner should still verify actual access and retention practices for enquiries in Netlify and email. The build and tests do not deploy or send enquiries.

Appearance is the only preference stored locally. The default follows the operating system; choosing System clears the explicit preference. Enquiry drafts stay in React memory across routes, including a visit to Privacy, and are never saved in browser storage. A refresh discards the draft. Successful submission clears it; a failed or timed-out submission preserves it.

Tests include the year boundary, navigation, draft retention, submission feedback, the static form schema and honeypot, inaccessible storage, feed limits, URL checks, caching and cancellation. Check the generated metadata and sitemap after changing routes.

## Service pages and search

The service copy, paths and breadcrumb labels live in `src/constants/services.ts`. The service list supplies the routes, titles, descriptions and sitemap entries. Keep Netlify's explicit service rewrites in sync when changing paths. The build and in-browser navigation share the same structured data generator.

For a Search Console URL-prefix property using HTML verification, set the optional Netlify build variable `GOOGLE_SITE_VERIFICATION` to the content value from Google's verification tag. Leave it unset if using domain verification or another method. After publishing, verify ownership in the intended account and submit the [production sitemap](https://garethreeves.com/sitemap.xml). The build does not contact Google.
