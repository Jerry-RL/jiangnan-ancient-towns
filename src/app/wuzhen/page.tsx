import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TownPage } from "@/components/TownPage";
import { getTownBySlug } from "@/data/towns";

const town = getTownBySlug("wuzhen");

export const metadata: Metadata = {
  title: "乌镇 | 最后的枕水人家 · 国家5A级景区",
  description:
    "乌镇景区官方门户。西栅夜景、木心美术馆、乌镇戏剧节，体验千年水乡与当代文化的交融。",
};

export default function WuzhenPage() {
  if (!town) notFound();
  return <TownPage town={town} />;
}
