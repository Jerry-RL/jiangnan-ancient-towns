import { NextResponse } from "next/server";
import { clearAdminCookie } from "@/lib/admin/auth";

export const POST = async () => {
  await clearAdminCookie();
  return NextResponse.json({ ok: true });
};
