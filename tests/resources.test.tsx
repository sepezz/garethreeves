import { fireEvent, render, screen, within } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { expect, it } from "vitest";
import App from "../src/App";
import { checklistPath, checklistPdf, guides, resourcePath, serviceFor, socialPreview } from "../src/constants/resources";
import { structuredData } from "../src/lib/structuredData";

it.each(guides)("links to $title and changes the metadata on navigation", guide => {
  window.history.replaceState({}, "", resourcePath);
  render(<BrowserRouter><App /></BrowserRouter>);
  const meta = document.createElement("meta");
  meta.setAttribute("property", "og:type");
  document.head.append(meta);
  const main = within(screen.getByRole("main"));
  fireEvent.click(main.getByRole("link", { name: guide.title }));
  expect(main.getByRole("article").textContent).toContain(guide.lead);
  expect(document.title).toContain(guide.title);
  expect(meta.content).toBe("article");
  expect(main.getByRole("complementary").textContent).toContain("Durham University");
  const related = within(main.getByRole("navigation", { name: "Related pages" }));
  const others = guides.filter(item => guide.related.includes(item.path));
  expect(others).toHaveLength(2);
  expect(others).not.toContain(guide);
  for (const other of others) {
    expect(related.getByRole("link", { name: other.title }).getAttribute("href")).toBe(other.path);
  }
  const origin = "https://example.org";
  expect(structuredData(guide.path, origin)["@graph"]).toMatchObject([
    { "@type": "Person", name: "Gareth Reeves" },
    { "@type": "Article", headline: guide.title, image: origin + socialPreview(guide.path).image, author: { "@id": origin + "/#gareth" }, url: origin + guide.path },
    { "@type": "BreadcrumbList" },
  ]);
  fireEvent.click(main.getByRole("link", { name: serviceFor(guide).name }));
  expect(meta.content).toBe("website");
  expect(main.getByRole("link", { name: guide.title }).getAttribute("href")).toBe(guide.path);
  meta.remove();
});

it("provides a printable download and a working web checklist", () => {
  window.history.replaceState({}, "", checklistPath);
  render(<BrowserRouter><App /></BrowserRouter>);
  const boxes = screen.getAllByRole("checkbox");
  expect(boxes).toHaveLength(15);
  fireEvent.click(boxes[0]);
  expect(screen.getAllByRole("checkbox", { checked: true })).toHaveLength(1);
  expect(screen.getByRole("link", { name: /Download checklist/ }).getAttribute("href")).toBe(checklistPdf);
});
