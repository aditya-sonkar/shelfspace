import { NextRequest } from "next/server";
import { verifyToken, JWTPayload } from "./jwt";

export function getAuthUser(req: NextRequest): JWTPayload | null {
  const tokenFromCookie = req.cookies.get("token")?.value;
  if (tokenFromCookie) {
    const payload = verifyToken(tokenFromCookie);
    if (payload) return payload;
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const tokenFromHeader = authHeader.substring(7);
    const payload = verifyToken(tokenFromHeader);
    if (payload) return payload;
  }

  return null;
}
