import fs from "node:fs/promises";
import path from "node:path";
import { render, pages, SITE_URL, notFoundPage, structuredData, socialPreview } from "../.ssr/entry-server.js";

const shell = await fs.readFile("dist/index.html", "utf8");
// Start the heading font before layout. Only Home uses italics in its main heading.
const assets = await fs.readdir("dist/assets");
const fontPreload = (style) => {
  const file = assets.find(name => name.startsWith("newsreader-latin-wght-" + style + "-") && name.endsWith(".woff2"));
  return file ? '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' + file + '" />' : "";
};
const escape = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const setMeta = (html, attr, name, content) => html.replace(new RegExp('(<meta ' + attr + '="' + name + '" content=")[^"]*(")'), (_match, before, after) => before + escape(content) + after);
for (const [route, page] of [...Object.entries(pages), ["/404", notFoundPage]]) {
  let html = shell.replace('<div id="root"></div>', '<div id="root" data-prerendered="true" data-year="' + new Date().getFullYear() + '">' + render(route) + "</div>");
  html = html.replace('<meta charset="UTF-8" />', match => match + fontPreload("normal") + (route === "/" ? fontPreload("italic") : ""));
  html = html.replace(/<title>.*?<\/title>/, "<title>" + escape(page.title) + "</title>");
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  html = setMeta(html, "property", "og:type", page.article ? "article" : "website");
  const is404 = route === "/404";
  if (route === "/" && process.env.GOOGLE_SITE_VERIFICATION) {
    html = html.replace("</head>", '<meta name="google-site-verification" content="' + escape(process.env.GOOGLE_SITE_VERIFICATION) + '" />\n</head>');
  }
  if (is404) html = html.replace("</head>", '<meta name="robots" content="noindex" /></head>');
  if (SITE_URL && !is404) {
    const url = SITE_URL + route;
    html = setMeta(html, "property", "og:url", url);
    html = html.replace("</head>", '<link rel="canonical" href="' + escape(url) + '" />\n</head>');
    html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(structuredData(route, SITE_URL)).replace(/</g, "\\u003c") + "</script>\n</head>");
  }
  const preview = socialPreview(route);
  const image = (SITE_URL || "") + preview.image;
  await fs.access(path.join("dist", preview.image));
  html = html.replace("</head>", '<meta property="og:image" content="' + escape(image) + '" /><meta property="og:image:alt" content="' + escape(preview.alt) + '" /><meta name="twitter:image:alt" content="' + escape(preview.alt) + '" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta name="twitter:image" content="' + escape(image) + '" />\n</head>');
  const output = route === "/" ? "dist/index.html" : is404 ? "dist/404.html" : path.join("dist", route.slice(1), "index.html");
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, html);
}
if (SITE_URL) {
  const urls = Object.keys(pages).map((route) => "<url><loc>" + escape(SITE_URL + route) + "</loc></url>").join("");
  await fs.writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + "</urlset>");
}
await fs.writeFile("dist/robots.txt", "User-agent: *\nAllow: /\n" + (SITE_URL ? "Sitemap: " + SITE_URL + "/sitemap.xml\n" : ""));
console.log("Prerendered " + Object.keys(pages).length + " pages and an HTTP 404 page" + (SITE_URL ? ", with canonical URLs and sitemap." : ". Set VITE_SITE_URL (or Netlify URL) for canonical URLs and sitemap."));
