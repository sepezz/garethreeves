const DEFAULT_PUBLICATION_URL = "https://garethareeves.substack.com";

const getPublicationUrl = (value = process.env.SUBSTACK_PUBLICATION_URL || DEFAULT_PUBLICATION_URL) => {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SUBSTACK_PUBLICATION_URL must be an HTTPS publication origin");
  }
  return url.origin;
};

const headers = {
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; sandbox",
  "Referrer-Policy": "no-referrer",
};

const proxySubstack = async () => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(getPublicationUrl() + "/feed", {
      signal: controller.signal,
      redirect: "error",
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    });
    const type = response.headers.get("content-type") || "";
    if (!response.ok || !response.body || !/^(application\/(rss\+xml|xml)|text\/xml)(;|$)/i.test(type)) {
      throw new Error("Expected XML");
    }
    const chunks = [];
    let bytes = 0;
    for await (const chunk of response.body) {
      bytes += chunk.length;
      if (bytes > 1024 * 1024) throw new Error("Feed too large");
      chunks.push(chunk);
    }
    return {
      statusCode: 200,
      headers: {
        ...headers,
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "Netlify-CDN-Cache-Control": "public, max-age=300, stale-while-revalidate=600",
      },
      body: Buffer.concat(chunks).toString("utf8"),
    };
  } catch {
    controller.abort();
    return { statusCode: 502, headers: { ...headers, "Content-Type": "text/plain", "Cache-Control": "no-store" }, body: "The publication could not be loaded." };
  } finally {
    clearTimeout(timeout);
  }
};
module.exports = { getPublicationUrl, proxySubstack };
