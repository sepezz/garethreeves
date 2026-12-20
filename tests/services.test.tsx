import { fireEvent, render, screen, within } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { expect, it } from "vitest";
import App from "../src/App";
import { services } from "../src/constants/services";
import { pages } from "../src/constants/site";
import { structuredData } from "../src/lib/structuredData";

it("links all services from the overview and exposes the FAQs", () => {
  window.history.replaceState({}, "", "/services/");
  render(<BrowserRouter><App /></BrowserRouter>);
  const main = within(screen.getByRole("main"));
  for (const service of services) {
    expect(main.getByRole("link", { name: service.name }).getAttribute("href")).toBe(service.path);
  }
  const question = main.getByText("Do you work with writers outside Cambridge?");
  fireEvent.click(question);
  expect(question.getAttribute("aria-expanded")).toBe("true");
  const next = main.getByRole("button", { name: "How long will it take?" });
  fireEvent.click(next);
  expect(question.getAttribute("aria-expanded")).toBe("false");
  expect(next.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(next);
  expect(main.queryAllByRole("button", { expanded: true })).toHaveLength(0);
  expect(main.getByText(/accept proofreading enquiries from across the UK/)).toBeTruthy();
});

it.each(services)("matches the page, breadcrumb and service metadata for $name", service => {
  window.history.replaceState({}, "", service.path);
  render(<BrowserRouter><App /></BrowserRouter>);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(service.name);
  expect(document.title).toBe(pages[service.path as keyof typeof pages].title);
  const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
  expect(trail.querySelector("[aria-current]")?.textContent).toBe(service.name);
  expect(document.querySelector("header [aria-current]")?.textContent).toBe("Services");
  const origin = "https://example.test";
  expect(structuredData(service.path, origin)["@graph"]).toMatchObject([
    { "@type": "Person", name: "Gareth Reeves" },
    { "@type": "Service", name: service.name, areaServed: { name: "United Kingdom" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { position: 1, item: origin + "/" },
      { position: 2, item: origin + "/services/" },
      { position: 3, item: origin + service.path },
    ] },
  ]);
});
