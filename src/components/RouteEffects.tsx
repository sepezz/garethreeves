import { useEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { socialPreview } from "../constants/resources";
import { structuredData } from "../lib/structuredData";
import { notFoundPage, pagePath, pages, SITE_URL } from "../constants/site";

export const RouteEffects = (): null => {
  const navigate = useNavigate();
  const { pathname: rawPathname, hash, key, search } = useLocation();
  const pathname = pagePath(rawPathname);
  const navigation = useNavigationType();
  const positions = useRef(new Map<string, number>());
  useEffect(() => {
    // Keep bookmarks to the former homepage section working.
    if (pathname === "/" && (hash === "#services" || hash === "#process")) {
      navigate({ pathname: "/services/", search, hash: hash === "#process" ? hash : "" }, { replace: true });
      return;
    }
    const page = pages[pathname as keyof typeof pages] || notFoundPage;
    document.title = page.title;
    const preview = socialPreview(pathname);
    for (const [selector, content] of [
      ['meta[property="og:image"]', SITE_URL + preview.image],
      ['meta[name="twitter:image"]', SITE_URL + preview.image],
      ['meta[property="og:image:alt"]', preview.alt],
      ['meta[name="twitter:image:alt"]', preview.alt],
      ['meta[name="description"]', page.description],
      ['meta[property="og:type"]', "article" in page ? "article" : "website"],
      ['meta[property="og:title"]', page.title],
      ['meta[property="og:description"]', page.description],
      ['meta[name="twitter:title"]', page.title],
      ['meta[name="twitter:description"]', page.description],
    ]) document.querySelector(selector)?.setAttribute("content", content);

    const schema = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (SITE_URL && page !== notFoundPage) {
      const url = SITE_URL + pathname;
      const data = schema || document.createElement("script");
      data.type = "application/ld+json";
      data.textContent = JSON.stringify(structuredData(pathname, SITE_URL));
      if (!schema) document.head.append(data);
      if (canonical) canonical.href = url;
      else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = url;
        document.head.append(link);
      }
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    } else {
      canonical?.remove();
      schema?.remove();
      document.querySelector('meta[property="og:url"]')?.setAttribute("content", "");
    }

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (page === notFoundPage) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex";
    } else robots?.remove();

    const restore = navigation === "POP" ? positions.current.get(key) : undefined;
    const record = (): void => { positions.current.set(key, window.scrollY); };
    window.addEventListener("scroll", record, { passive: true });
    const frame = requestAnimationFrame(() => {
      if (restore !== undefined) {
        window.scrollTo({ top: restore });
        return;
      }
      if (navigation === "POP" && !hash) return;
      let target: HTMLElement | null = null;
      try { target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch { /* Invalid fragment: use main. */ }
      const main = document.getElementById("main-content");
      (target || main)?.focus({ preventScroll: true });
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo({ top: 0, behavior: "auto" });
    });
    return () => {
      window.removeEventListener("scroll", record);
      cancelAnimationFrame(frame);
    };
  }, [pathname, hash, key, navigation, search, navigate]);
  return null;
};
