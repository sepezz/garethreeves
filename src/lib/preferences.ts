export type ThemePreference = "system" | "light" | "dark";
export const THEME_KEY = "theme-preference";

export const readThemePreference = (): ThemePreference => {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
};

export const saveThemePreference = (value: ThemePreference): void => {
  try {
    if (value === "system") window.localStorage.removeItem(THEME_KEY);
    else window.localStorage.setItem(THEME_KEY, value);
  } catch {
    // A preference should never prevent someone from using the site.
  }
};
