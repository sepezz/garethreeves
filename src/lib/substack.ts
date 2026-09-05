import { PUBLICATION_URL } from "../constants/site";
export type BlogAccessLevel = "free" | "paid" | "unknown";
export type BlogPost = {
  title: string; excerpt: string; url: string; publishedAt: string; publishedLabel: string;
  tags: string[]; imageUrl?: string; accessLevel: BlogAccessLevel;
};
const CACHE_MS = 5 * 60 * 1000;
const cache = new Map<string, { savedAt: number; posts: BlogPost[] }>();

const safeUrl = (value: string): string | undefined => {
  try {
    const url = new URL(value, PUBLICATION_URL);
    return /^(https?:)$/.test(url.protocol) && !url.username && !url.password ? url.href : undefined;
  } catch { return undefined; }
};
const normalisePostUrl = (value: string): string => {
  const safe = safeUrl(value);
  if (!safe) return "";
  const url = new URL(safe);
  return url.origin + url.pathname.replace(/\/+$/, "");
};
const textOf = (element: Element, tag: string): string => element.getElementsByTagName(tag)[0]?.textContent?.trim() || "";
const parseHtml = (html: string): Document => new DOMParser().parseFromString(html, "text/html");
const cleanExcerpt = (text: string): string => {
  const cleaned = text.replace(/\s+/g, " ").replace(/\s*read more\s*$/i, "").trim();
  if (cleaned.length <= 220) return cleaned;
  return cleaned.slice(0, 220).replace(/\s+\S*$/, "").trimEnd() + "…";
};

export const parseArchiveAccess = (html: string): Map<string, BlogAccessLevel> => {
  const access = new Map<string, BlogAccessLevel>();
  const document = parseHtml(html);
  for (const article of document.querySelectorAll('[role="article"][aria-label^="Post preview for "]')) {
    const href = article.querySelector('a[data-testid="post-preview-title"]')?.getAttribute("href");
    if (!href) continue;
    const key = normalisePostUrl(href);
    if (key) access.set(key, article.querySelector("svg.lucide-lock") ? "paid" : "free");
  }
  // Missing/changed archive markup must not hide usable RSS posts.
  return access;
};

export const parseSubstackFeed = (xml: string, access = new Map<string, BlogAccessLevel>()): BlogPost[] => {
  const document = new DOMParser().parseFromString(xml, "text/xml");
  if (document.querySelector("parsererror") || !document.querySelector("rss, feed")) throw new Error("Unreadable feed");
  return Array.from(document.getElementsByTagName("item")).flatMap((item): BlogPost[] => {
    const title = textOf(item, "title");
    const link = textOf(item, "link") || textOf(item, "guid");
    const url = link ? safeUrl(link) : undefined;
    if (!title || !url) return [];
    const content = parseHtml(textOf(item, "content:encoded") || textOf(item, "description"));
    const excerpt = cleanExcerpt(content.body.textContent || "") || cleanExcerpt(parseHtml(textOf(item, "description")).body.textContent || "");
    const enclosure = item.getElementsByTagName("enclosure")[0];
    const enclosureUrl = enclosure?.getAttribute("type")?.startsWith("image/") ? enclosure.getAttribute("url") : undefined;
    const imageSource = enclosureUrl || content.querySelector("img[src]")?.getAttribute("src");
    const imageUrl = imageSource ? safeUrl(imageSource) : undefined;
    const rawDate = textOf(item, "pubDate") || textOf(item, "published");
    const date = new Date(rawDate);
    const validDate = !Number.isNaN(date.getTime());
    return [{
      title, excerpt, url, imageUrl,
      publishedAt: validDate ? date.toISOString() : "",
      publishedLabel: validDate ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }).format(date) : "",
      tags: Array.from(new Set(Array.from(item.getElementsByTagName("category")).map((tag) => tag.textContent?.trim()).filter((tag): tag is string => Boolean(tag)))).slice(0, 3),
      accessLevel: access.get(normalisePostUrl(url)) || "unknown",
    }];
  });
};

const fetchText = async (url: string, timeoutMs: number, signal?: AbortSignal): Promise<string> => {
  const controller = new AbortController();
  const abort = (): void => controller.abort();
  if (signal?.aborted) controller.abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("Unable to load posts");
    return await response.text();
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
};

export const clearPostCache = (): void => cache.clear();

export const fetchSubstackPosts = async (feedUrl = "/api/substack-feed", archiveUrl = "/api/substack-archive", signal?: AbortSignal): Promise<BlogPost[]> => {
  const key = feedUrl + "|" + archiveUrl;
  const cached = cache.get(key);
  if (cached && Date.now() - cached.savedAt < CACHE_MS) return cached.posts;
  const archive = fetchText(archiveUrl, 4000, signal).then(parseArchiveAccess).catch(() => new Map<string, BlogAccessLevel>());
  const xml = await fetchText(feedUrl, 10000, signal);
  const posts = parseSubstackFeed(xml, await archive);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  cache.set(key, { savedAt: Date.now(), posts });
  return posts;
};
