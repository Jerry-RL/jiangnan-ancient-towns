/** 本地图片路径 — 始终可用，不依赖外网 */
export const IMAGES = {
  homeHero: "/images/home-hero.svg",
  waterCanal: "/images/water-canal.svg",
  ancientHouse: "/images/ancient-house.svg",
  nightScene: "/images/night-scene.svg",
  museum: "/images/museum.svg",
  bridge: "/images/bridge.svg",
  placeholder: "/images/placeholder.svg",
  zhouzhuangHero: "/images/zhouzhuang-hero.svg",
  wuzhenHero: "/images/wuzhen-hero.svg",
  hexiaHero: "/images/hexia-hero.svg",
} as const;

export type ImageKey = keyof typeof IMAGES;
