import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearPostCache, fetchSubstackPosts, parseArchiveAccess, parseSubstackFeed } from "../src/lib/substack";
const postUrl = "https://garethareeves.substack.com/p/example";
const feed = '<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><item><title>A book review</title><link>' + postUrl + '</link><pubDate>Sat, 05 Sep 2026 09:00:00 GMT</pubDate><content:encoded><![CDATA[<p>Read more</p>]]></content:encoded><description><![CDATA[<p>A useful public description.</p>]]></description></item></channel></rss>';
beforeEach(clearPostCache);
describe("Substack feed", () => {
  it("shows the feed when the optional archive request fails, then reuses the cache", async () => {
    const fetch = vi.fn().mockImplementation((url: string) => url.includes("archive")
      ? Promise.reject(new Error("archive unavailable"))
      : Promise.resolve({ ok: true, text: async () => feed }));
    vi.stubGlobal("fetch", fetch);
    const posts = await fetchSubstackPosts();
    expect(posts[0].accessLevel).toBe("unknown");
    expect(posts[0].excerpt).toBe("A useful public description.");
    expect(await fetchSubstackPosts()).toEqual(posts);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
  it("keeps posts when archive markup changes and resolves relative archive links", () => {
    expect(parseArchiveAccess("<html>new format</html>").size).toBe(0);
    const archive = '<div role="article" aria-label="Post preview for Example"><a data-testid="post-preview-title" href="/p/example">Example</a><svg class="lucide-lock"></svg></div>';
    const posts = parseSubstackFeed(feed, parseArchiveAccess(archive));
    expect(posts[0].accessLevel).toBe("paid");
    expect(posts[0].publishedLabel).toBe("5 September 2026");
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
    await expect(fetchSubstackPosts("/feed", "/archive", controller.signal)).rejects.toThrow();
  });
  it("bounds an unresponsive archive without losing the feed", async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal("fetch", vi.fn().mockImplementation((url: string, options: RequestInit) => url.includes("archive")
        ? new Promise((_resolve, reject) => options.signal?.addEventListener("abort", () => reject(new Error("timeout"))))
        : Promise.resolve({ ok: true, text: async () => feed })));
      const request = fetchSubstackPosts();
      await vi.advanceTimersByTimeAsync(4001);
      expect((await request)[0].title).toBe("A book review");
    } finally { vi.useRealTimers(); }
  });
});
