export type SiteTheme = "noel" | "tet";

export function getTheme(): SiteTheme | null {
  const raw = (process.env.SITE_THEME ?? "").trim().toLowerCase();
  if (raw === "noel" || raw === "christmas" || raw === "xmas") return "noel";
  if (raw === "tet" || raw === "lunar") return "tet";
  return null;
}
