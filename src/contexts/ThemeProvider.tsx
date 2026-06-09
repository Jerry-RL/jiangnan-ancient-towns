"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type Theme,
  type ThemeId,
  themes,
} from "@/lib/themes";
import {
  TIME_MODE_STORAGE_KEY,
  TIME_OVERRIDE_STORAGE_KEY,
  getTimePeriod,
  msUntilNextPeriod,
  SSR_DEFAULT_TIME_PERIOD,
  type TimeMode,
  type TimePeriod,
  TIME_PERIODS,
  getTimePeriodInfo,
  type TimePeriodInfo,
} from "@/lib/time-of-day";
import { applyThemeTokens } from "@/lib/apply-theme-tokens";

type ThemeContextValue = {
  themeId: ThemeId;
  theme: Theme;
  themes: Theme[];
  setTheme: (id: ThemeId) => void;
  timePeriod: TimePeriod;
  timeInfo: TimePeriodInfo;
  timePeriods: typeof TIME_PERIODS;
  timeMode: TimeMode;
  setTimeMode: (mode: TimeMode) => void;
  setTimePeriod: (period: TimePeriod) => void;
  /** 已从 localStorage / 系统时间完成同步 */
  hydrated: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(DEFAULT_THEME);
  const [timePeriod, setTimePeriodState] = useState<TimePeriod>(
    SSR_DEFAULT_TIME_PERIOD,
  );
  const [timeMode, setTimeModeState] = useState<TimeMode>("auto");
  const [hydrated, setHydrated] = useState(false);

  const syncApply = useCallback((period: TimePeriod, theme: ThemeId) => {
    applyThemeTokens(theme, period);
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    const storedMode = localStorage.getItem(TIME_MODE_STORAGE_KEY) as TimeMode | null;
    const storedOverride = localStorage.getItem(
      TIME_OVERRIDE_STORAGE_KEY,
    ) as TimePeriod | null;

    const theme =
      storedTheme && themes.some((t) => t.id === storedTheme)
        ? storedTheme
        : DEFAULT_THEME;
    setThemeIdState(theme);

    const mode = storedMode === "manual" ? "manual" : "auto";
    setTimeModeState(mode);

    const period =
      mode === "manual" && storedOverride
        ? storedOverride
        : getTimePeriod();
    setTimePeriodState(period);
    syncApply(period, theme);
    setHydrated(true);
  }, [syncApply]);

  useEffect(() => {
    if (!hydrated) return;

    syncApply(timePeriod, themeId);

    if (timeMode !== "auto") return;

    const tick = () => {
      const next = getTimePeriod();
      setTimePeriodState(next);
      syncApply(next, themeId);
    };

    const schedule = () => {
      const delay = msUntilNextPeriod();
      return window.setTimeout(() => {
        tick();
        timerId = schedule();
      }, delay);
    };

    let timerId = schedule();
    const intervalId = window.setInterval(tick, 60_000);

    return () => {
      clearTimeout(timerId);
      clearInterval(intervalId);
    };
  }, [hydrated, timeMode, timePeriod, themeId, syncApply]);

  const setTheme = useCallback(
    (id: ThemeId) => {
      setThemeIdState(id);
      localStorage.setItem(THEME_STORAGE_KEY, id);
      syncApply(timePeriod, id);
    },
    [timePeriod, syncApply],
  );

  const setTimeMode = useCallback(
    (mode: TimeMode) => {
      setTimeModeState(mode);
      localStorage.setItem(TIME_MODE_STORAGE_KEY, mode);
      if (mode === "auto") {
        localStorage.removeItem(TIME_OVERRIDE_STORAGE_KEY);
        const period = getTimePeriod();
        setTimePeriodState(period);
        syncApply(period, themeId);
      }
    },
    [themeId, syncApply],
  );

  const setTimePeriod = useCallback(
    (period: TimePeriod) => {
      setTimePeriodState(period);
      setTimeModeState("manual");
      localStorage.setItem(TIME_MODE_STORAGE_KEY, "manual");
      localStorage.setItem(TIME_OVERRIDE_STORAGE_KEY, period);
      syncApply(period, themeId);
    },
    [themeId, syncApply],
  );

  const theme = useMemo(
    () => themes.find((t) => t.id === themeId) ?? themes[0],
    [themeId],
  );

  const timeInfo = useMemo(
    () => getTimePeriodInfo(timePeriod),
    [timePeriod],
  );

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        theme,
        themes,
        setTheme,
        timePeriod,
        timeInfo,
        timePeriods: TIME_PERIODS,
        timeMode,
        setTimeMode,
        setTimePeriod,
        hydrated,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
};

export const useTimeOfDay = () => {
  const {
    timePeriod,
    timeInfo,
    timeMode,
    setTimeMode,
    setTimePeriod,
    themeId,
    hydrated,
  } = useTheme();
  return {
    timePeriod,
    timeInfo,
    timeMode,
    setTimeMode,
    setTimePeriod,
    themeId,
    hydrated,
  };
};
