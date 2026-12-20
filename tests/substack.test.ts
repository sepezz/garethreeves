import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearPostCache, fetchSubstackPosts, parseSubstackFeed } from "../src/lib/substack";
const postUrl = "https://garethareeves.substack.com/p/example";
const feed = '<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><item><title>A book review</title><link>' + postUrl + '</link><pubDate>Sat, 05 Sep 2026 09:00:00 GMT</pubDate><content:encoded><![CDATA[<p>Read more</p>]]></content:encoded><description><![CDATA[<p>A useful public description.</p>]]></description></item></channel></rss>';
beforeEach(clearPostCache);
describe("Substack feed", () => {
  it("uses just one RSS request and reuses the cache", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, text: async () => feed });
    vi.stubGlobal("fetch", fetch);
    const posts = await fetchSubstackPosts();
    expect(posts[0].excerpt).toBe("A useful public description.");
    expect(posts[0].publishedLabel).toBe("5 September 2026");
    expect(await fetchSubstackPosts()).toEqual(posts);
    expect(fetch).toHaveBeenCalledTimes(1);
  });
  it("preserves paragraph boundaries and limits hosts", () => {
    const xml = feed.replace("<p>Read more</p>", "<p>One.</p><p>Two.</p>");
    expect(parseSubstackFeed(xml)[0].excerpt).toBe("One. Two.");
    expect(parseSubstackFeed(xml.replace(postUrl, "https://example.com/p/post"))).toHaveLength(0);
  });
  it("rejects invalid feeds and unsafe post/image URLs", () => {
    expect(() => parseSubstackFeed("<html>not RSS</html>")).toThrow();
    expect(parseSubstackFeed(feed.replace(postUrl, "javascript:alert(1)"))).toHaveLength(0);
    const imageFeed = feed.replace("<p>Read more</p>", '<img src="javascript:alert(1)"><p>A real excerpt.</p>');
    expect(parseSubstackFeed(imageFeed)[0].imageUrl).toBeUndefined();
  });
  it("does not publish or cache results after a request is cancelled", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => feed }));
    const controller = new AbortController();
    controller.abort();
    await expect(fetchSubstackPosts("/feed", controller.signal)).rejects.toThrow();
  });
  it("bounds an unresponsive feed", async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal("fetch", vi.fn((_url, { signal }) => new Promise((_resolve, reject) =>
        signal.addEventListener("abort", () => reject(new Error("timeout"))))));
      const rejection = expect(fetchSubstackPosts()).rejects.toThrow("timeout");
      await vi.advanceTimersByTimeAsync(10001);
      await rejection;
    } finally { vi.useRealTimers(); }
  });
});
