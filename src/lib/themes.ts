export type ThemeId =
  | "ink-paper"
  | "cinnabar"
  | "celadon"
  | "night-canal"
  | "minimal";

export type Theme = {
  id: ThemeId;
  name: string;
  description: string;
  preview: string;
};

export const themes: Theme[] = [
  {
    id: "ink-paper",
    name: "水墨宣纸",
    description: "宣纸墨色，晨雾午暖暮金夜深",
    preview: "#f7f4ef",
  },
  {
    id: "cinnabar",
    name: "朱砂金韵",
    description: "朱砂金韵，随日照由淡转浓",
    preview: "#faf0e8",
  },
  {
    id: "celadon",
    name: "青瓷雅韵",
    description: "青瓷翠色，朝夕冷暖各有层次",
    preview: "#eef5f5",
  },
  {
    id: "night-canal",
    name: "夜色水乡",
    description: "水巷夜色，晨昏皆浸灯火光",
    preview: "#1a2332",
  },
  {
    id: "minimal",
    name: "素雅留白",
    description: "极简留白，昼夜黑白反转",
    preview: "#ffffff",
  },
];

export const DEFAULT_THEME: ThemeId = "ink-paper";

export const THEME_STORAGE_KEY = "jiangnan-theme";
