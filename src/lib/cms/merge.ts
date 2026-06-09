import type { Town, ScenicSpot } from "@/data/towns";
import { getCmsTown } from "@/lib/cms/store";
import type { CmsImage, CmsSpotContent } from "@/lib/cms/types";

export type MergedSpotContent = {
  description: string;
  richParagraphs: string[];
  images: CmsImage[];
  sourceUrl?: string;
};

export const getMergedTownFields = (
  town: Town,
): Pick<Town, "description" | "history"> => {
  const cms = getCmsTown(town.slug);
  if (!cms) return { description: town.description, history: town.history };
  return {
    description: cms.description ?? town.description,
    history: cms.history ?? town.history,
  };
};

export const getMergedSpotContent = (
  townSlug: string,
  spot: ScenicSpot,
): MergedSpotContent => {
  const cms = getCmsTown(townSlug);
  const spotCms: CmsSpotContent | undefined = cms?.spots?.[spot.id];

  const richParagraphs = [
    ...(spotCms?.richParagraphs ?? []),
  ];
  if (richParagraphs.length === 0 && spotCms?.description) {
    richParagraphs.push(spotCms.description);
  }

  return {
    description: spotCms?.description ?? spot.description,
    richParagraphs,
    images: spotCms?.images ?? [],
    sourceUrl: spotCms?.sourceUrl,
  };
};

export const getMergedTownRichContent = (townSlug: string): {
  richParagraphs: string[];
  images: CmsImage[];
  sourceUrl?: string;
} => {
  const cms = getCmsTown(townSlug);
  return {
    richParagraphs: cms?.richParagraphs ?? [],
    images: cms?.images ?? [],
    sourceUrl: cms?.sourceUrl,
  };
};
