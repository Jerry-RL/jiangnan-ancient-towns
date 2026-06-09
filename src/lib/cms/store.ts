import fs from "fs";
import path from "path";
import type { CmsStore, CmsTownContent } from "@/lib/cms/types";

const CMS_PATH = path.join(process.cwd(), "data", "cms-store.json");

const emptyStore = (): CmsStore => ({
  version: 1,
  updatedAt: null,
  lastScrapedAt: null,
  towns: {},
  scrapes: [],
});

export const readCmsStore = (): CmsStore => {
  try {
    if (!fs.existsSync(CMS_PATH)) {
      return emptyStore();
    }
    const raw = fs.readFileSync(CMS_PATH, "utf-8");
    return JSON.parse(raw) as CmsStore;
  } catch {
    return emptyStore();
  }
};

export const writeCmsStore = (store: CmsStore): void => {
  store.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(CMS_PATH), { recursive: true });
  fs.writeFileSync(CMS_PATH, JSON.stringify(store, null, 2), "utf-8");
};

export const getCmsTown = (townSlug: string): CmsTownContent | undefined =>
  readCmsStore().towns[townSlug];

export const updateCmsTown = (
  townSlug: string,
  patch: Partial<CmsTownContent>,
): CmsStore => {
  const store = readCmsStore();
  const current = store.towns[townSlug] ?? {};
  store.towns[townSlug] = { ...current, ...patch };
  writeCmsStore(store);
  return store;
};
