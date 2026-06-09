import type { ThemeId } from "@/lib/themes";
import type { TimePeriod } from "@/lib/time-of-day";
import { getThemeTokens, type ThemeTokens } from "@/lib/theme-time-tokens";

const CSS_VAR_MAP: Record<keyof ThemeTokens, string> = {
  ink: "--ink",
  paper: "--paper",
  cinnabar: "--cinnabar",
  gold: "--gold",
  celadon: "--celadon",
  accentLight: "--accent-light",
  sectionAlt: "--section-alt",
  navBg: "--nav-bg",
  footerBg: "--footer-bg",
  footerText: "--footer-text",
  border: "--border",
  muted: "--muted",
  cardBg: "--card-bg",
  heroOverlay: "--hero-overlay",
  statBg: "--stat-bg",
  statText: "--stat-text",
  latticeStroke: "--lattice-stroke",
};

export const applyThemeTokens = (
  themeId: ThemeId,
  timePeriod: TimePeriod,
): void => {
  if (typeof document === "undefined") return;

  const tokens = getThemeTokens(themeId, timePeriod);
  const root = document.documentElement;

  root.setAttribute("data-theme", themeId);
  root.setAttribute("data-time", timePeriod);

  (Object.keys(CSS_VAR_MAP) as Array<keyof ThemeTokens>).forEach((key) => {
    root.style.setProperty(CSS_VAR_MAP[key], tokens[key]);
  });
};
