import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createAdminToken,
  setAdminCookie,
  verifyAdminLogin,
} from "@/lib/admin/auth";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const POST = async (request: Request) => {
  try {
    const body = loginSchema.parse(await request.json());
    if (!verifyAdminLogin(body.username, body.password)) {
      return NextResponse.json({ error: "用户名或密码错误" }, { status: 401 });
    }
    const token = await createAdminToken(body.username);
    await setAdminCookie(token);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "请求格式错误" }, { status: 400 });
  }
};
