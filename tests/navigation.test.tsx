import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "../src/App";
describe("Pages and navigation", () => {
  it("opens a deep URL, uses real links and returns to the correct page on Back", async () => {
    window.history.replaceState({}, "", "/about");
    const first = render(<BrowserRouter><App /></BrowserRouter>);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("I’m Gareth Reeves.");
    const quote = screen.getAllByRole("link", { name: "Request a quote" })[0];
    expect(quote.getAttribute("href")).toBe("/contact");
    fireEvent.click(quote);
    await waitFor(() => expect(window.location.pathname).toBe("/contact"));
    expect(screen.getByRole("main")).toBeTruthy();
    await waitFor(() => expect(document.title).toBe("Request a proofreading quote | Gareth Reeves"));
    window.history.back();
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("I’m Gareth Reeves."));
    first.unmount();
    render(<BrowserRouter><App /></BrowserRouter>);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("I’m Gareth Reeves.");
  });
  it("gives a useful not-found page and treats a trailing slash as the same route", async () => {
    window.history.replaceState({}, "", "/missing-page");
    const first = render(<BrowserRouter><App /></BrowserRouter>);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("I can’t find that page.");
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex"));
    first.unmount();
    window.history.replaceState({}, "", "/about/");
    render(<BrowserRouter><App /></BrowserRouter>);
    await waitFor(() => expect(document.title).toBe("About me | Gareth Reeves"));
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
  });
});
