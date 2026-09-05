import fs from "node:fs/promises";
import path from "node:path";
import { render, pages, SITE_URL, notFoundPage } from "../.ssr/entry-server.js";

const shell = await fs.readFile("dist/index.html", "utf8");
const escape = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const setMeta = (html, attr, name, content) => html.replace(new RegExp('(<meta ' + attr + '="' + name + '" content=")[^"]*(")'), (_match, before, after) => before + escape(content) + after);
for (const [route, page] of [...Object.entries(pages), ["/404", notFoundPage]]) {
  let html = shell.replace('<div id="root"></div>', '<div id="root" data-prerendered="true">' + render(route) + "</div>");
  html = html.replace(/<title>.*?<\/title>/, "<title>" + escape(page.title) + "</title>");
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  const is404 = route === "/404";
  if (is404) html = html.replace("</head>", '<meta name="robots" content="noindex" /></head>');
  if (SITE_URL && !is404) {
    const url = SITE_URL + route;
    html = setMeta(html, "property", "og:url", url);
    html = html.replace("</head>", '<link rel="canonical" href="' + escape(url) + '" />\n</head>');
    const person = { "@context": "https://schema.org", "@type": "Person", "@id": SITE_URL + "/#gareth", name: "Gareth Reeves", url: SITE_URL, jobTitle: "Proofreader", hasCredential: { "@type": "EducationalOccupationalCredential", name: "PhD in English literature" }, sameAs: ["https://www.linkedin.com/in/gareth-reeves-phd-63415128/"] };
    html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(person).replace(/</g, "\\u003c") + "</script>\n</head>");
  }
  const image = (SITE_URL || "") + "/apple-touch-icon.png";
  html = html.replace("</head>", '<meta property="og:image" content="' + escape(image) + '" /><meta property="og:image:alt" content="Gareth Reeves Editorial" /><meta property="og:image:width" content="180" /><meta property="og:image:height" content="180" /><meta name="twitter:image" content="' + escape(image) + '" />\n</head>');
  const output = route === "/" ? "dist/index.html" : is404 ? "dist/404.html" : path.join("dist", route.slice(1), "index.html");
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, html);
}
if (SITE_URL) {
  const urls = Object.keys(pages).map((route) => "<url><loc>" + escape(SITE_URL + route) + "</loc></url>").join("");
  await fs.writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + "</urlset>");
}
await fs.writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n" + (SITE_URL ? "Sitemap: " + SITE_URL + "/sitemap.xml\n" : ""));
console.log("Prerendered five pages and an HTTP 404 page" + (SITE_URL ? ", with canonical URLs and sitemap." : ". Set VITE_SITE_URL (or Netlify URL) for canonical URLs and sitemap."));
