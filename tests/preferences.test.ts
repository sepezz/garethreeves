import { describe, expect, it, vi } from "vitest";
import { readThemePreference, saveThemePreference, THEME_KEY } from "../src/lib/preferences";
describe("Appearance preferences", () => {
  it("defaults to the system without saving a resolved light/dark value", () => {
    expect(readThemePreference()).toBe("system");
    expect(window.localStorage.getItem(THEME_KEY)).toBeNull();
    saveThemePreference("dark");
    expect(readThemePreference()).toBe("dark");
    saveThemePreference("system");
    expect(readThemePreference()).toBe("system");
    expect(window.localStorage.getItem(THEME_KEY)).toBeNull();
  });
  it("handles unavailable storage without throwing", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("disabled"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("disabled"); });
    expect(readThemePreference()).toBe("system");
    expect(() => saveThemePreference("light")).not.toThrow();
  });
});
