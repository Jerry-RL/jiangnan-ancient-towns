import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TownPage } from "@/components/TownPage";
import { getTownBySlug } from "@/data/towns";

const town = getTownBySlug("hexia");

export const metadata: Metadata = {
  title: "河下古镇 | 运河漕运千年古镇 · 国家5A级景区",
  description:
    "河下古镇官方门户。吴承恩故居、状元楼、淮扬美食，探索运河漕运与科举文化之乡。",
};

export default function HexiaPage() {
  if (!town) notFound();
  return <TownPage town={town} />;
}
