"use client";

import { useState } from "react";
import { useTheme } from "@/contexts/ThemeProvider";
import type { ThemeId } from "@/lib/themes";
import type { TimePeriod } from "@/lib/time-of-day";
import { getThemePreviewColor } from "@/lib/theme-time-tokens";

export const ThemeSwitcher = () => {
  const {
    themeId,
    themes,
    setTheme,
    timePeriod,
    timeInfo,
    timePeriods,
    timeMode,
    setTimeMode,
    setTimePeriod,
  } = useTheme();
  const [open, setOpen] = useState(false);

  const currentTheme = themes.find((t) => t.id === themeId);

  const handleToggle = () => setOpen((prev) => !prev);

  const handleSelectTime = (period: TimePeriod) => {
    setTimePeriod(period);
    setOpen(false);
  };

  const handleSelectTheme = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
  };

  const handleFollowTime = () => {
    setTimeMode("auto");
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-2 rounded-sm border border-theme-border bg-theme-nav px-3 py-2 font-serif text-xs tracking-widest text-theme-ink transition-colors hover:border-theme-gold"
        aria-expanded={open}
        aria-label="切换时段与美学风格"
        tabIndex={0}
      >
        <span
          className="h-4 w-4 rounded-full border border-theme-border"
          style={{
            background: getThemePreviewColor(themeId, timePeriod),
          }}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">
          {currentTheme?.name} · {timeInfo.name}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <>
          <div
            className="backdrop-enter fixed inset-0 z-40 bg-black/10"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            className="dropdown-enter absolute right-0 top-full z-50 mt-2 w-80 rounded-sm border border-theme-border bg-theme-paper p-4 shadow-lg"
            role="listbox"
            aria-label="时段与风格列表"
          >
            <p className="mb-1 font-serif text-xs tracking-[0.3em] text-theme-muted">
              时段 · 影响所有美学风格
            </p>
            <p className="mb-3 text-[10px] text-theme-muted">
              当前 {timeInfo.icon} {timeInfo.name}，五种风格均随之变化
            </p>
            <button
              type="button"
              onClick={handleFollowTime}
              onKeyDown={(e) => handleKeyDown(e, handleFollowTime)}
              className={`mb-3 w-full rounded-sm border p-2 text-left text-xs tracking-widest transition-colors ${
                timeMode === "auto"
                  ? "border-theme-cinnabar bg-theme-accent-light text-theme-cinnabar"
                  : "border-theme-border hover:border-theme-gold"
              }`}
              tabIndex={0}
            >
              跟随当前时间（自动）
            </button>
            <ul className="mb-4 grid grid-cols-2 gap-2">
              {timePeriods.map((t) => {
                const isActive = timePeriod === t.id && timeMode === "manual";
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectTime(t.id)}
                      onKeyDown={(e) =>
                        handleKeyDown(e, () => handleSelectTime(t.id))
                      }
                      className={`w-full rounded-sm border p-2 text-left transition-colors ${
                        isActive
                          ? "border-theme-cinnabar bg-theme-accent-light"
                          : "border-theme-border hover:border-theme-gold"
                      }`}
                      tabIndex={0}
                    >
                      <span className="text-sm">{t.icon}</span>
                      <span className="ml-1 font-serif text-xs tracking-widest">
                        {t.name}
                      </span>
                      <p className="mt-0.5 text-[10px] text-theme-muted">
                        {t.range}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mb-2 font-serif text-xs tracking-[0.3em] text-theme-muted">
              美学风格（随时段变色）
            </p>
            <ul className="space-y-2">
              {themes.map((t) => {
                const isActive = t.id === themeId;
                const preview = getThemePreviewColor(t.id, timePeriod);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectTheme(t.id)}
                      onKeyDown={(e) =>
                        handleKeyDown(e, () => handleSelectTheme(t.id))
                      }
                      className={`flex w-full items-center gap-3 rounded-sm border p-2 text-left transition-colors ${
                        isActive
                          ? "border-theme-cinnabar bg-theme-accent-light"
                          : "border-theme-border hover:border-theme-gold"
                      }`}
                      tabIndex={0}
                    >
                      <span
                        className="h-6 w-6 shrink-0 rounded-full border border-theme-border"
                        style={{ background: preview }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-serif text-xs font-bold tracking-widest text-theme-ink">
                          {t.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-theme-muted">
                          {t.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};
