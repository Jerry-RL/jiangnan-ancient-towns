import type { TimePeriod } from "@/lib/time-of-day";
import type { TownSlug } from "@/lib/media";

export type HomeTimeContent = {
  tagline: string;
  headlineAccent: string;
  description: string;
  exploreCta: string;
  aboutCta: string;
  verticalText: string;
  aboutDescription: string;
};

export type TownTimeContent = {
  slogan: string;
  tip: string;
  ctaLabel: string;
  ticketNote: string;
};

const homeContent: Record<TimePeriod, HomeTimeContent> = {
  morning: {
    tagline: "江南 · 晨雾 · 初醒",
    headlineAccent: "晨光诗意",
    description:
      "薄雾笼罩水巷，早市炊烟袅袅。周庄、乌镇、河下在晨曦中缓缓苏醒，是感受原生态水乡生活的最佳时刻。",
    exploreCta: "晨游古镇",
    aboutCta: "晨光导览",
    verticalText: "烟笼寒水",
    aboutDescription:
      "清晨的江南古镇最为静谧。建议7点前入园，看阳光穿透薄雾洒向石板路，听摇橹船划过水面的欸乃声。",
  },
  noon: {
    tagline: "江南 · 暖阳 · 正浓",
    headlineAccent: "正午漫游",
    description:
      "日头正暖，古镇生机盎然。茶馆飘香、游船穿梭、非遗市集热闹开张，三座千年古镇迎来一天中最鲜活的时光。",
    exploreCta: "日间畅游",
    aboutCta: "游玩攻略",
    verticalText: "日暖风和",
    aboutDescription:
      "中午时分适合深度游览沈厅、木心美术馆等室内景点，避开日晒；品尝万三蹄、淮扬美食正当时。",
  },
  evening: {
    tagline: "江南 · 斜阳 · 归舟",
    headlineAccent: "暮色如画",
    description:
      "夕阳熔金，粉墙黛瓦染上暖橘色。双桥、西栅水巷在斜阳下化作一幅水墨长卷，是摄影与漫步的黄金时刻。",
    exploreCta: "赏暮色",
    aboutCta: "黄昏路线",
    verticalText: "斜照水乡",
    aboutDescription:
      "傍晚推荐登桥远眺或乘摇橹船看落日，14:00–18:00是古镇光影最美的时段，西栅夜游可在此时提前入园。",
  },
  night: {
    tagline: "江南 · 灯火 · 夜泊",
    headlineAccent: "夜色阑珊",
    description:
      "华灯初上，水乡换上一袭霓裳。周庄夜游、西栅灯火、河下古街红灯高挂，千年古镇在夜色中焕发别样风情。",
    exploreCta: "夜游水乡",
    aboutCta: "夜游指南",
    verticalText: "灯影桨声",
    aboutDescription:
      "夜间推荐体验水乡灯会、西栅夜景与乌镇戏剧节街头演出。注意安全，建议提前预订夜游门票与临水民宿。",
  },
};

const townContent: Record<TownSlug, Record<TimePeriod, TownTimeContent>> = {
  zhouzhuang: {
    morning: {
      slogan: "晨雾双桥，欸乃渔歌",
      tip: "建议 07:00 前入园，晨雾中的双桥最美",
      ctaLabel: "晨游周庄",
      ticketNote: "早晨推荐日游票 + 摇橹船",
    },
    noon: {
      slogan: "日暖万三，沈厅探幽",
      tip: "中午参观沈厅、张厅等室内古宅",
      ctaLabel: "日间游览",
      ticketNote: "日游门票含主要景点",
    },
    evening: {
      slogan: "斜阳南湖，归舟唱晚",
      tip: "傍晚登南湖桥赏落日熔金",
      ctaLabel: "赏暮色",
      ticketNote: "15:00 后可购夜游票",
    },
    night: {
      slogan: "灯影水巷，夜游周庄",
      tip: "夜游水巷看灯火映波，别有意境",
      ctaLabel: "夜游周庄",
      ticketNote: "夜游票 16:00 后入园",
    },
  },
  wuzhen: {
    morning: {
      slogan: "晨市东栅，烟火人间",
      tip: "早晨东栅早市体验原汁原味水乡生活",
      ctaLabel: "晨游东栅",
      ticketNote: "东栅 07:00 开园",
    },
    noon: {
      slogan: "蓝印晒场，戏剧之镇",
      tip: "中午参观宏源泰染坊、木心美术馆",
      ctaLabel: "日间漫游",
      ticketNote: "东西栅联票一日有效",
    },
    evening: {
      slogan: "夕阳西栅，枕水人家",
      tip: "傍晚西栅临水街巷光影最佳",
      ctaLabel: "西栅黄昏",
      ticketNote: "西栅门票含夜游",
    },
    night: {
      slogan: "灯火运河，戏剧之夜",
      tip: "西栅夜景与戏剧节街头演出不容错过",
      ctaLabel: "西栅夜游",
      ticketNote: "西栅开放至 22:00",
    },
  },
  hexia: {
    morning: {
      slogan: "晨钟古街，淮扬早茶",
      tip: "早晨古文楼早茶、茶馓是地道体验",
      ctaLabel: "晨游河下",
      ticketNote: "古镇街区免费开放",
    },
    noon: {
      slogan: "状元故里，漕运文脉",
      tip: "中午参观吴承恩故居、漕运博物馆",
      ctaLabel: "文化游览",
      ticketNote: "景点联票 ¥50",
    },
    evening: {
      slogan: "斜阳运河，进士故里",
      tip: "傍晚沿运河漫步，古街夕阳如画",
      ctaLabel: "运河黄昏",
      ticketNote: "景点 17:30 闭园",
    },
    night: {
      slogan: "红灯古街，淮扬夜味",
      tip: "夜间古街灯笼高挂，品尝淮扬夜宵",
      ctaLabel: "夜游河下",
      ticketNote: "街区全天开放",
    },
  },
};

export const getHomeTimeContent = (period: TimePeriod): HomeTimeContent =>
  homeContent[period];

export const getTownTimeContent = (
  slug: TownSlug,
  period: TimePeriod,
): TownTimeContent => townContent[slug][period];
