import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFoundPage, pages, SITE_URL } from "../constants/site";

export const RouteEffects = (): null => {
  const { pathname: rawPathname, hash, key } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  useEffect(() => {
    const page = pages[pathname as keyof typeof pages] || notFoundPage;
    document.title = page.title;
    for (const [selector, content] of [
      ['meta[name="description"]', page.description],
      ['meta[property="og:title"]', page.title],
      ['meta[property="og:description"]', page.description],
      ['meta[name="twitter:title"]', page.title],
      ['meta[name="twitter:description"]', page.description],
    ]) document.querySelector(selector)?.setAttribute("content", content);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (SITE_URL && page !== notFoundPage) {
      const url = SITE_URL + pathname;
      if (canonical) canonical.href = url;
      else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = url;
        document.head.append(link);
      }
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    } else canonical?.remove();

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (page === notFoundPage) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex";
    } else robots?.remove();

    const frame = requestAnimationFrame(() => {
      let target: HTMLElement | null = null;
      try { target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch { /* Invalid fragment: use main. */ }
      const main = document.getElementById("main-content");
      (target || main)?.focus({ preventScroll: true });
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo({ top: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
};
