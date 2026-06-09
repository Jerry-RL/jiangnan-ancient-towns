import type { Town } from "@/data/towns";
import { TownPageView } from "@/components/TownPageView";
import {
  getMergedTownFields,
  getMergedTownRichContent,
} from "@/lib/cms/merge";

type TownPageProps = {
  town: Town;
};

export const TownPage = ({ town }: TownPageProps) => {
  const fields = getMergedTownFields(town);
  const townRich = getMergedTownRichContent(town.slug);
  const enrichedTown: Town = { ...town, ...fields };

  return <TownPageView town={enrichedTown} townRich={townRich} />;
};
