import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/admin/auth";
import { runRichContentScrape } from "@/lib/admin/wikipedia";

export const POST = async () => {
  if (!(await getSessionFromCookies())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  try {
    const result = await runRichContentScrape();
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: (e as Error).message ?? "爬取失败" },
      { status: 500 },
    );
  }
};
