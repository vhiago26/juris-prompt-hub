const PREFIX = "jurisprompt";

export type ThemeMode = "light" | "dark";

export function loadTheme(): ThemeMode {
  return localStorage.getItem(`${PREFIX}-theme`) === "dark" ? "dark" : "light";
}

export function saveTheme(theme: ThemeMode): void {
  localStorage.setItem(`${PREFIX}-theme`, theme);
}

export function loadSet(key: "favorites" | "checklists"): Set<string> {
  try {
    const parsed = JSON.parse(localStorage.getItem(`${PREFIX}-${key}`) ?? "[]") as string[];
    return new Set(parsed);
  } catch {
    return new Set();
  }
}

export function saveSet(key: "favorites" | "checklists", values: Set<string>): void {
  localStorage.setItem(`${PREFIX}-${key}`, JSON.stringify([...values]));
}
