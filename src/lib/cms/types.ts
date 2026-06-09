export type CmsImage = {
  src: string;
  alt: string;
  caption?: string;
  sourceUrl?: string;
};

export type CmsSpotContent = {
  description?: string;
  richParagraphs?: string[];
  images?: CmsImage[];
  sourceUrl?: string;
  sourceTitle?: string;
  scrapedAt?: string;
};

export type CmsTownContent = {
  description?: string;
  history?: string;
  richParagraphs?: string[];
  images?: CmsImage[];
  sourceUrl?: string;
  sourceTitle?: string;
  scrapedAt?: string;
  spots?: Record<string, CmsSpotContent>;
};

export type CmsScrapeLog = {
  id: string;
  time: string;
  success: number;
  failed: number;
  message: string;
};

export type CmsStore = {
  version: number;
  updatedAt: string | null;
  lastScrapedAt: string | null;
  towns: Record<string, CmsTownContent>;
  scrapes: CmsScrapeLog[];
};
