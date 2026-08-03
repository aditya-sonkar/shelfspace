import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "shelfspace_super_secret_jwt_key_2026";
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 days in seconds

export interface JWTPayload {
  userId: string;
  email: string;
  name: string;
}

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}
