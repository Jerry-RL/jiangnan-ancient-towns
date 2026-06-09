import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpotPageView } from "@/components/SpotPageView";
import { getAllSpotParams, getSpotBySlug } from "@/data/towns";
import { getMergedSpotContent } from "@/lib/cms/merge";

type SpotPageProps = {
  params: Promise<{ town: string; spotId: string }>;
};

export const generateStaticParams = () => getAllSpotParams();

export const generateMetadata = async ({
  params,
}: SpotPageProps): Promise<Metadata> => {
  const { town: townSlug, spotId } = await params;
  const result = getSpotBySlug(townSlug, spotId);
  if (!result) return { title: "景点未找到" };

  const { town, spot } = result;
  return {
    title: `${spot.name} | ${town.name} · 国家5A级景区`,
    description: spot.description,
  };
};

export default async function SpotPage({ params }: SpotPageProps) {
  const { town: townSlug, spotId } = await params;
  const result = getSpotBySlug(townSlug, spotId);
  if (!result) notFound();

  const mergedContent = getMergedSpotContent(townSlug, result.spot);

  return (
    <SpotPageView
      town={result.town}
      spot={result.spot}
      mergedContent={mergedContent}
    />
  );
}
