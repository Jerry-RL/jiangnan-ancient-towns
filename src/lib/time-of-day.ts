export type TimePeriod = "morning" | "noon" | "evening" | "night";

/** 与 layout.html data-time 一致，保证 SSR 与首屏 hydration 相同 */
export const SSR_DEFAULT_TIME_PERIOD: TimePeriod = "noon";

export type TimePeriodInfo = {
  id: TimePeriod;
  name: string;
  icon: string;
  range: string;
  greeting: string;
};

export const TIME_PERIODS: TimePeriodInfo[] = [
  {
    id: "morning",
    name: "早晨",
    icon: "🌅",
    range: "05:00 – 11:00",
    greeting: "晨光薄雾，水乡初醒",
  },
  {
    id: "noon",
    name: "中午",
    icon: "☀️",
    range: "11:00 – 14:00",
    greeting: "日暖风和，巡游古镇",
  },
  {
    id: "evening",
    name: "傍晚",
    icon: "🌇",
    range: "14:00 – 18:00",
    greeting: "斜阳古法，暮色如归",
  },
  {
    id: "night",
    name: "晚上",
    icon: "🌙",
    range: "18:00 – 05:00",
    greeting: "华灯阑珊，夜泊水乡",
  },
];

export const TIME_MODE_STORAGE_KEY = "jiangnan-time-mode";
export const TIME_OVERRIDE_STORAGE_KEY = "jiangnan-time-override";

export type TimeMode = "auto" | "manual";

/** 根据当前小时返回时段（中国本地时间） */
export const getTimePeriod = (date: Date = new Date()): TimePeriod => {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 14) return "noon";
  if (hour >= 14 && hour < 18) return "evening";
  return "night";
};

export const getTimePeriodInfo = (
  period: TimePeriod,
): TimePeriodInfo =>
  TIME_PERIODS.find((p) => p.id === period) ?? TIME_PERIODS[0];

/** 距离下一个时段切换的毫秒数 */
export const msUntilNextPeriod = (date: Date = new Date()): number => {
  const hour = date.getHours();
  const next = new Date(date);
  next.setSeconds(0, 0);

  if (hour < 5) {
    next.setHours(5, 0, 0, 0);
  } else if (hour < 11) {
    next.setHours(11, 0, 0, 0);
  } else if (hour < 14) {
    next.setHours(14, 0, 0, 0);
  } else if (hour < 18) {
    next.setHours(18, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(5, 0, 0, 0);
  }

  return Math.max(next.getTime() - date.getTime(), 60_000);
};
