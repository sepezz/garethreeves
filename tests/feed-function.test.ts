// @vitest-environment node
import { expect, it, vi } from "vitest";
import { handler } from "../netlify/functions/substack-feed.cjs";

it("only proxies bounded XML from the configured feed", async () => {
  const response = (content: string, type: string) => new Response(content, { headers: { "Content-Type": type } });
  const fetch = vi.fn()
    .mockResolvedValueOnce(response("<rss/>", "application/xml; charset=utf-8"))
    .mockResolvedValueOnce(response("<html/>", "text/html"))
    .mockResolvedValueOnce(response("x".repeat(1024 * 1024 + 1), "text/xml"));
  vi.stubGlobal("fetch", fetch);
  const result = await handler();
  expect(result.statusCode).toBe(200);
  expect(result.headers["X-Content-Type-Options"]).toBe("nosniff");
  expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/^https:.*\/feed$/), expect.objectContaining({ redirect: "error" }));
  expect((await handler()).statusCode).toBe(502);
  expect((await handler()).statusCode).toBe(502);
});
