import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionFromCookies } from "@/lib/admin/auth";
import { readCmsStore, writeCmsStore } from "@/lib/cms/store";
import type { CmsSpotContent, CmsTownContent } from "@/lib/cms/types";

export const GET = async () => {
  if (!(await getSessionFromCookies())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  return NextResponse.json(readCmsStore());
};

const updateSchema = z.object({
  townSlug: z.string(),
  data: z.record(z.string(), z.unknown()).optional(),
  spotId: z.string().optional(),
  spotData: z.record(z.string(), z.unknown()).optional(),
});

export const PUT = async (request: Request) => {
  if (!(await getSessionFromCookies())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  try {
    const body = updateSchema.parse(await request.json());
    const store = readCmsStore();
    const current = store.towns[body.townSlug] ?? {};

    if (body.data) {
      store.towns[body.townSlug] = {
        ...current,
        ...(body.data as CmsTownContent),
      };
    }

    if (body.spotId && body.spotData) {
      const townEntry = store.towns[body.townSlug] ?? {};
      const spots = townEntry.spots ?? {};
      spots[body.spotId] = {
        ...spots[body.spotId],
        ...(body.spotData as CmsSpotContent),
      };
      store.towns[body.townSlug] = { ...townEntry, spots };
    }

    writeCmsStore(store);
    return NextResponse.json({ ok: true, store });
  } catch {
    return NextResponse.json({ error: "更新失败" }, { status: 400 });
  }
};
