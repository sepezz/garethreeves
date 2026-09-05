import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
const require = createRequire(import.meta.url);
const { getPublicationUrl } = require("./netlify/lib/substack.cjs") as { getPublicationUrl: (value?: string) => string };

// A plain Vite preview cannot deliver Netlify enquiries. Never show false success locally.
const localFormGuard = (): Plugin => {
  const install = (server: { middlewares: { use: (handler: (req: { method?: string; url?: string }, res: { statusCode: number; end: (body: string) => void }, next: () => void) => void) => void } }): void => {
    server.middlewares.use((req, res, next) => {
      if (req.method === "POST" && ["/", "/enquiry-sent.html"].includes(req.url || "")) {
        res.statusCode = 503;
        res.end("Form delivery is only available on the deployed Netlify site.");
      } else next();
    });
  };
  return { name: "local-form-guard", configureServer: install, configurePreviewServer: install };
};

// Mirror the Netlify page rewrites: Vite's SPA fallback would hydrate Home
// against a different route when refreshing /about or /contact.
const prerenderedPreview = (): Plugin => ({
  name: "prerendered-preview",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.url || !["GET", "HEAD"].includes(req.method || "")) return next();
      const url = new URL(req.url, "http://localhost");
      const pathname = url.pathname.replace(/\/+$/, "") || "/";
      if (["/about", "/blog", "/contact", "/privacy"].includes(pathname)) {
        req.url = pathname + "/index.html" + url.search;
      } else if (pathname !== "/" && !pathname.startsWith("/api/") && req.headers.accept?.includes("text/html")) {
        const output = resolve(server.config.root, server.config.build.outDir);
        const file = resolve(output, "." + pathname);
        if (!file.startsWith(output + "/") || !existsSync(file)) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(req.method === "HEAD" ? undefined : readFileSync(resolve(output, "404.html")));
          return;
        }
      }
      next();
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const publication = getPublicationUrl(env.SUBSTACK_PUBLICATION_URL);
  const siteUrl = (env.VITE_SITE_URL || env.URL || "").replace(/\/$/, "");
  if (siteUrl && !/^https?:\/\/[^/]+$/.test(siteUrl)) throw new Error("VITE_SITE_URL must be an HTTP(S) origin");
  return {
    plugins: [react(), localFormGuard(), prerenderedPreview()],
    define: {
      "import.meta.env.VITE_SUBSTACK_PUBLICATION_URL": JSON.stringify(publication),
      "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl),
    },
    ssr: { noExternal: [/^@mui\//, /^@emotion\//] },
    server: {
      proxy: Object.fromEntries([["feed", "/feed"], ["archive", "/archive"]].map(([name, path]) => [
        "/api/substack-" + name, { target: publication, changeOrigin: true, secure: true, rewrite: () => path, proxyTimeout: 8000 },
      ])),
    },
  };
});
