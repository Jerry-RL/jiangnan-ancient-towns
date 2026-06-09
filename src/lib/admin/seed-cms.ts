import { towns } from "@/data/towns";
import { getSpotDetailExtra } from "@/data/spot-details";
import { IMAGES } from "@/lib/images";
import { MEDIA, type TownSlug } from "@/lib/media";
import { readCmsStore, writeCmsStore } from "@/lib/cms/store";
import type { CmsImage, CmsScrapeLog, CmsSpotContent } from "@/lib/cms/types";

export type ScrapeResult = {
  success: number;
  failed: number;
  log: CmsScrapeLog;
};

const spotTagImage: Record<string, string> = {
  地标: MEDIA.spots.bridge,
  古宅: MEDIA.spots.ancientHouse,
  夜景: MEDIA.spots.nightScene,
  夜游: MEDIA.spots.nightScene,
  艺术: MEDIA.spots.museum,
  非遗: MEDIA.spots.waterCanal,
  文脉: MEDIA.spots.ancientHouse,
  人文: MEDIA.spots.ancientHouse,
  古建: MEDIA.spots.ancientHouse,
  美食: MEDIA.spots.waterCanal,
  博物馆: MEDIA.spots.museum,
};

const townHero: Record<TownSlug, string> = {
  zhouzhuang: IMAGES.zhouzhuangHero,
  wuzhen: IMAGES.wuzhenHero,
  hexia: IMAGES.hexiaHero,
};

/** 外网不可达时，用站内已有数据生成 CMS 图文 */
export const seedLocalCmsContent = (): ScrapeResult => {
  const store = readCmsStore();
  let success = 0;

  for (const town of towns) {
    const slug = town.slug as TownSlug;
    const townParagraphs = [
      town.description,
      town.history,
      ...town.landmarks.slice(0, 3).map(
        (l) => `${l.name}（${l.era}）：${l.description}`,
      ),
    ].filter(Boolean);

    const townImages: CmsImage[] = [
      {
        src: townHero[slug],
        alt: `${town.name}风光`,
        caption: town.subtitle,
      },
      {
        src: MEDIA[slug].noon.image,
        alt: `${town.name}日间`,
        caption: "水乡日间风貌",
      },
    ];

    const spots: Record<string, CmsSpotContent> = {};
    for (const spot of town.spots) {
      const extra = getSpotDetailExtra(slug, spot.id);
      const paragraphs = [
        spot.description,
        extra?.story,
        extra?.highlights?.length
          ? `游览亮点：${extra.highlights.join("、")}。`
          : undefined,
      ].filter(Boolean) as string[];

      spots[spot.id] = {
        description: spot.description,
        richParagraphs: paragraphs,
        images: [
          {
            src: spot.image,
            alt: spot.name,
            caption: spot.tag,
          },
          {
            src: spotTagImage[spot.tag] ?? IMAGES.placeholder,
            alt: `${spot.name}景致`,
          },
        ],
        sourceTitle: "站内内容库",
        scrapedAt: new Date().toISOString(),
      };
      success++;
    }

    store.towns[slug] = {
      description: town.description,
      history: town.history,
      richParagraphs: townParagraphs,
      images: townImages,
      sourceTitle: "站内内容库（本地种子）",
      scrapedAt: new Date().toISOString(),
      spots,
    };
    success++;
  }

  store.lastScrapedAt = new Date().toISOString();
  const log: CmsScrapeLog = {
    id: `seed-${Date.now()}`,
    time: new Date().toISOString(),
    success,
    failed: 0,
    message: `本地种子写入完成：${towns.length} 座古镇、${towns.reduce((n, t) => n + t.spots.length, 0)} 个景点`,
  };
  store.scrapes = [log, ...store.scrapes].slice(0, 20);
  writeCmsStore(store);

  return { success, failed: 0, log };
};
