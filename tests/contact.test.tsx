import fs from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Link, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { ContactProvider } from "../src/components/ContactProvider";
import { ContactForm } from "../src/components/ContactForm";
import { emptyContact, encodeContact } from "../src/lib/contact";

const renderContact = () => render(<MemoryRouter><ContactProvider><Link to="/privacy">Privacy</Link><Link to="/">Return to form</Link><Routes><Route path="/" element={<ContactForm />} /><Route path="/privacy" element={<p>Privacy information</p>} /></Routes></ContactProvider></MemoryRouter>);
const fillRequired = () => {
  fireEvent.change(screen.getByLabelText(/Your name/), { target: { value: "Test reader" } });
  fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "reader@example.test" } });
  fireEvent.change(screen.getByLabelText(/About your project/), { target: { value: "A proofreading enquiry." } });
};
describe("Enquiry form", () => {
  it("keeps the static Netlify fields and encoded payload in agreement, including a filled honeypot", () => {
    const document = new DOMParser().parseFromString(fs.readFileSync("index.html", "utf8"), "text/html");
    const form = document.querySelector("form")!;
    const staticFields = Array.from(form.querySelectorAll("[name]")).map((input) => input.getAttribute("name")).sort();
    const encoded = new URLSearchParams(encodeContact({ ...emptyContact, sample: "A & B + C", "bot-field": "bot value" }));
    expect([...encoded.keys()].sort()).toEqual(staticFields);
    expect(form.getAttribute("data-netlify-honeypot")).toBe("bot-field");
    expect(encoded.get("bot-field")).toBe("bot value");
    expect(encoded.get("sample")).toBe("A & B + C");
  });
  it("preserves the draft when a visitor opens Privacy and returns", () => {
    renderContact();
    fillRequired();
    fireEvent.change(screen.getByLabelText(/Writing sample/), { target: { value: "My unpublished text" } });
    fireEvent.click(screen.getByRole("link", { name: "Privacy", exact: true }));
    fireEvent.click(screen.getByRole("link", { name: "Return to form" }));
    expect((screen.getByLabelText(/Writing sample/) as HTMLTextAreaElement).value).toBe("My unpublished text");
    expect(window.localStorage.length).toBe(0);
  });
  it("retains text on failure and clears it only after a successful response", async () => {
    const fetch = vi.fn().mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true });
    vi.stubGlobal("fetch", fetch);
    renderContact();
    fillRequired();
    fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
    await screen.findByRole("alert");
    expect((screen.getByLabelText(/About your project/) as HTMLTextAreaElement).value).toBe("A proofreading enquiry.");
    fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
    await screen.findByRole("status");
    await waitFor(() => expect((screen.getByLabelText(/Your name/) as HTMLInputElement).value).toBe(""));
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

it("identifies whitespace in the form before attempting delivery", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  renderContact();
  fillRequired();
  const name = screen.getByLabelText(/Your name/);
  fireEvent.change(name, { target: { value: "   " } });
  fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
  expect(document.activeElement).toBe(name);
  expect(screen.getByText("Please enter your name.")).toBeTruthy();
  expect(fetch).not.toHaveBeenCalled();
});

it("focuses uncertain delivery feedback and keeps the sample", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("Timed out", "AbortError")));
  renderContact();
  fillRequired();
  const sample = screen.getByLabelText(/Writing sample/) as HTMLTextAreaElement;
  fireEvent.change(sample, { target: { value: "A fictional sample" } });
  fireEvent.click(screen.getByRole("button", { name: "Send enquiry" }));
  const alert = await screen.findByRole("alert");
  expect(document.activeElement).toBe(alert);
  expect(alert.textContent).toContain("can’t confirm");
  expect(sample.value).toBe("A fictional sample");
});
