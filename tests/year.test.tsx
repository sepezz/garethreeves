import { act, render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { CopyrightYear } from "../src/App";

it("hydrates last year's HTML intact and advances across midnight without a reload", () => {
  vi.useFakeTimers();
  const root = document.createElement("div");
  root.id = "root";
  root.dataset.year = "2026";
  root.textContent = "2026";
  const text = root.firstChild;
  document.body.append(root);
  try {
    vi.setSystemTime(new Date(2027, 11, 31, 23, 59, 59));
    render(<CopyrightYear />, { container: root, hydrate: true });
    expect(root.firstChild).toBe(text);
    expect(root.textContent).toBe("2027");
    act(() => { vi.advanceTimersByTime(1000); });
    expect(root.textContent).toBe("2028");
  } finally {
    vi.useRealTimers();
  }
});
