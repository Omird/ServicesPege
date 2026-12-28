import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const cookieName = "servicespege_admin";
function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error("AUTH_SECRET must contain at least 32 characters.");
  return new TextEncoder().encode(value);
}
export async function createSession(adminId: string) {
  const token = await new SignJWT({ adminId }).setProtectedHeader({ alg: "HS256" })
    .setIssuedAt().setExpirationTime("7d").sign(secret());
  const jar = await cookies();
  jar.set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function getSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.adminId === "string" ? payload.adminId : null;
  } catch { return null; }
}
export async function destroySession() {
  const jar = await cookies();
  jar.delete(cookieName);
}
