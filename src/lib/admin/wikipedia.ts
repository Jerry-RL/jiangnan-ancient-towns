import fs from "fs";
import path from "path";
import type { CmsImage, CmsScrapeLog, CmsStore } from "@/lib/cms/types";
import { readCmsStore, writeCmsStore } from "@/lib/cms/store";

const UA = "JiangnanAncientTownsCMS/1.0 (educational; contact@example.com)";

type WikiPageResult = {
  title: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source: string };
};

const splitParagraphs = (text: string): string[] =>
  text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 40);

const fetchWikiPage = async (title: string): Promise<WikiPageResult | null> => {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    prop: "extracts|pageimages|info",
    explaintext: "true",
    exintro: "false",
    piprop: "thumbnail",
    pithumbsize: "1200",
    inprop: "url",
  });

  const res = await fetch(`https://zh.wikipedia.org/w/api.php?${params}`, {
    headers: { "User-Agent": UA },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) return null;

  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return null;

  const page = Object.values(pages)[0] as WikiPageResult & { missing?: boolean };
  if (page?.missing) return null;
  return page;
};

const fetchCommonsImages = async (
  query: string,
  limit = 4,
): Promise<CmsImage[]> => {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: query,
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "1200",
  });

  const res = await fetch(
    `https://commons.wikimedia.org/w/api.php?${params}`,
    { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30_000) },
  );
  if (!res.ok) return [];

  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return [];

  const images: CmsImage[] = [];
  for (const page of Object.values(pages) as Array<{
    title: string;
    imageinfo?: Array<{
      url?: string;
      thumburl?: string;
      extmetadata?: { ImageDescription?: { value?: string } };
    }>;
  }>) {
    const info = page.imageinfo?.[0];
    const src = info?.thumburl ?? info?.url;
    if (!src) continue;
    const desc = info?.extmetadata?.ImageDescription?.value
      ?.replace(/<[^>]+>/g, "")
      .slice(0, 120);
    images.push({
      src,
      alt: page.title.replace("File:", ""),
      caption: desc,
      sourceUrl: info?.url,
    });
  }
  return images;
};

const downloadImage = async (
  url: string,
  destRel: string,
): Promise<string | null> => {
  const fullPath = path.join(process.cwd(), "public", destRel);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(60_000),
    });
    if (!res.ok) return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length < 1024) return null;
    fs.writeFileSync(fullPath, buffer);
    return `/${destRel.replace(/\\/g, "/")}`;
  } catch {
    return null;
  }
};

const localizeImages = async (
  images: CmsImage[],
  prefix: string,
): Promise<CmsImage[]> => {
  const out: CmsImage[] = [];
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    const ext = img.src.includes(".png") ? "png" : "jpg";
    const local = await downloadImage(
      img.src,
      `media/cms/${prefix}-${i + 1}.${ext}`,
    );
    out.push({
      ...img,
      src: local ?? img.src,
    });
  }
  return out;
};

type ManifestTown = {
  townSlug: string;
  wikiTitle: string;
  commonsQuery: string;
  label: string;
};

type ManifestSpot = ManifestTown & { spotId: string };

type ContentManifest = {
  towns: ManifestTown[];
  spots: ManifestSpot[];
};

export type ScrapeResult = {
  success: number;
  failed: number;
  log: CmsScrapeLog;
};

export const runRichContentScrape = async (): Promise<ScrapeResult> => {
  const manifestPath = path.join(
    process.cwd(),
    "scripts",
    "content-manifest.json",
  );
  const manifest = JSON.parse(
    fs.readFileSync(manifestPath, "utf-8"),
  ) as ContentManifest;

  const store = readCmsStore();
  let success = 0;
  let failed = 0;
  const errors: string[] = [];

  for (const town of manifest.towns) {
    try {
      const page = await fetchWikiPage(town.wikiTitle);
      if (!page?.extract) {
        failed++;
        errors.push(`${town.label}: 无百科正文`);
        continue;
      }

      const paragraphs = splitParagraphs(page.extract);
      const commonsImages = await fetchCommonsImages(town.commonsQuery, 4);
      const thumb = page.thumbnail
        ? [{ src: page.thumbnail.source, alt: town.label }]
        : [];
      const merged = [...thumb, ...commonsImages].slice(0, 5);
      const localImages = await localizeImages(merged, town.townSlug);

      const current = store.towns[town.townSlug] ?? {};
      store.towns[town.townSlug] = {
        ...current,
        description: paragraphs[0] ?? current.description,
        history: paragraphs.slice(0, 3).join("\n\n"),
        richParagraphs: paragraphs.slice(0, 8),
        images: localImages,
        sourceUrl: page.fullurl,
        sourceTitle: page.title,
        scrapedAt: new Date().toISOString(),
      };
      success++;
    } catch (e) {
      failed++;
      errors.push(`${town.label}: ${(e as Error).message}`);
    }
  }

  for (const spot of manifest.spots) {
    try {
      const page = await fetchWikiPage(spot.wikiTitle);
      if (!page?.extract) {
        failed++;
        errors.push(`${spot.label}: 无百科正文`);
        continue;
      }

      const paragraphs = splitParagraphs(page.extract);
      const commonsImages = await fetchCommonsImages(spot.commonsQuery, 3);
      const localImages = await localizeImages(
        commonsImages,
        `${spot.townSlug}-${spot.spotId}`,
      );

      const townEntry = store.towns[spot.townSlug] ?? {};
      const spots = townEntry.spots ?? {};
      spots[spot.spotId] = {
        description: paragraphs[0],
        richParagraphs: paragraphs.slice(0, 6),
        images: localImages,
        sourceUrl: page.fullurl,
        sourceTitle: page.title,
        scrapedAt: new Date().toISOString(),
      };
      store.towns[spot.townSlug] = { ...townEntry, spots };
      success++;
    } catch (e) {
      failed++;
      errors.push(`${spot.label}: ${(e as Error).message}`);
    }
  }

  store.lastScrapedAt = new Date().toISOString();
  const log: CmsScrapeLog = {
    id: `scrape-${Date.now()}`,
    time: new Date().toISOString(),
    success,
    failed,
    message:
      errors.length > 0
        ? errors.slice(0, 8).join("; ")
        : `成功爬取 ${success} 项图文内容`,
  };
  store.scrapes = [log, ...store.scrapes].slice(0, 20);
  writeCmsStore(store);

  const result: ScrapeResult = { success, failed, log };

  if (success === 0) {
    const { seedLocalCmsContent } = await import("@/lib/admin/seed-cms");
    const seed = seedLocalCmsContent();
    return {
      success: seed.success,
      failed: seed.failed,
      log: {
        ...seed.log,
        message: `维基百科/Wikimedia 不可达，已回退本地种子。${seed.log.message}`,
      },
    };
  }

  return result;
};

export const getCmsStoreForAdmin = (): CmsStore => readCmsStore();
