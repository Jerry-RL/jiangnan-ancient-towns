import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TownPage } from "@/components/TownPage";
import { getTownBySlug } from "@/data/towns";

const town = getTownBySlug("zhouzhuang");

export const metadata: Metadata = {
  title: "周庄古镇 | 中国第一水乡 · 国家5A级景区",
  description:
    "周庄古镇官方门户。探索双桥、沈厅、张厅等江南水乡胜景，感受九百年水乡文化。",
};

export default function ZhouzhuangPage() {
  if (!town) notFound();
  return <TownPage town={town} />;
}
