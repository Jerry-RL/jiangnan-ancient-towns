import type { TimePeriod } from "@/lib/time-of-day";

const img = (p: string) => `/media/images/${p}`;
const vid = (p: string) => `/media/videos/${p}`;

/** 本地媒体路径（爬取脚本下载后使用，缺失时组件回退 SVG） */
export const MEDIA = {
  home: {
    morning: { image: img("home/morning.svg"), video: vid("home-morning.mp4") },
    noon: { image: img("home/noon.svg"), video: vid("home-noon.mp4") },
    evening: { image: img("home/evening.svg"), video: vid("home-evening.mp4") },
    night: { image: img("home/night.svg"), video: vid("home-night.mp4") },
  },
  zhouzhuang: {
    morning: {
      image: img("zhouzhuang/morning.svg"),
      video: vid("zhouzhuang-morning.mp4"),
    },
    noon: { image: img("zhouzhuang/noon.svg"), video: vid("zhouzhuang-noon.mp4") },
    evening: {
      image: img("zhouzhuang/evening.svg"),
      video: vid("zhouzhuang-evening.mp4"),
    },
    night: {
      image: img("zhouzhuang/night.svg"),
      video: vid("zhouzhuang-night.mp4"),
    },
  },
  wuzhen: {
    morning: { image: img("wuzhen/morning.svg"), video: vid("wuzhen-morning.mp4") },
    noon: { image: img("wuzhen/noon.svg"), video: vid("wuzhen-noon.mp4") },
    evening: {
      image: img("wuzhen/evening.svg"),
      video: vid("wuzhen-evening.mp4"),
    },
    night: { image: img("wuzhen/night.svg"), video: vid("wuzhen-night.mp4") },
  },
  hexia: {
    morning: { image: img("hexia/morning.svg"), video: vid("hexia-morning.mp4") },
    noon: { image: img("hexia/noon.svg"), video: vid("hexia-noon.mp4") },
    evening: { image: img("hexia/evening.svg"), video: vid("hexia-evening.mp4") },
    night: { image: img("hexia/night.svg"), video: vid("hexia-night.mp4") },
  },
  spots: {
    bridge: img("spots/bridge.svg"),
    ancientHouse: img("spots/ancient-house.svg"),
    nightScene: img("spots/night-scene.svg"),
    museum: img("spots/museum.svg"),
    waterCanal: img("spots/water-canal.svg"),
  },
} as const;

export type TownSlug = "zhouzhuang" | "wuzhen" | "hexia";

export const getTownMedia = (
  slug: TownSlug,
  period: TimePeriod,
): { image: string; video: string } => MEDIA[slug][period];

export const getHomeMedia = (
  period: TimePeriod,
): { image: string; video: string } => MEDIA.home[period];
