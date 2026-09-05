const DEFAULT_PUBLICATION_URL = "https://garethareeves.substack.com";

const getPublicationUrl = (value = process.env.SUBSTACK_PUBLICATION_URL || DEFAULT_PUBLICATION_URL) => {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SUBSTACK_PUBLICATION_URL must be an HTTPS publication origin");
  }
  return url.origin;
};

const proxySubstack = async (path, contentType) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(getPublicationUrl() + path, {
      signal: controller.signal,
      headers: { Accept: contentType },
    });
    if (!response.ok) return { statusCode: 502, headers: { "Cache-Control": "no-store" }, body: "The publication is temporarily unavailable." };
    return {
      statusCode: 200,
      headers: { "Content-Type": contentType + "; charset=utf-8", "Cache-Control": "public, max-age=300", "Netlify-CDN-Cache-Control": "public, max-age=300, stale-while-revalidate=600" },
      body: await response.text(),
    };
  } catch {
    return { statusCode: 502, headers: { "Cache-Control": "no-store" }, body: "The publication could not be loaded." };
  } finally {
    clearTimeout(timeout);
  }
};
module.exports = { getPublicationUrl, proxySubstack };
