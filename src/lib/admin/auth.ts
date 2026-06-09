import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "admin_token";
const TOKEN_TTL = "8h";

const getSecret = (): Uint8Array => {
  const secret =
    process.env.ADMIN_JWT_SECRET ?? "jiangnan-dev-secret-change-me";
  return new TextEncoder().encode(secret);
};

export const getAdminCredentials = () => ({
  username: process.env.ADMIN_USERNAME ?? "admin",
  password: process.env.ADMIN_PASSWORD ?? "jiangnan2024",
});

export const verifyAdminLogin = (
  username: string,
  password: string,
): boolean => {
  const creds = getAdminCredentials();
  return username === creds.username && password === creds.password;
};

export const createAdminToken = async (username: string): Promise<string> => {
  return new SignJWT({ role: "admin", username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(getSecret());
};

export const verifyAdminToken = async (token: string): Promise<boolean> => {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload.role === "admin";
  } catch {
    return false;
  }
};

export const getSessionFromCookies = async (): Promise<boolean> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  return verifyAdminToken(token);
};

export const setAdminCookie = async (token: string): Promise<void> => {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
};

export const clearAdminCookie = async (): Promise<void> => {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
};
