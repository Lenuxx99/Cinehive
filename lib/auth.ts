import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

const jwtSecret: string = JWT_SECRET;

export type JwtPayload = {
  userId: number | null;
  name: string;
};

export function createToken(payload: JwtPayload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: "365d" });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, jwtSecret) as JwtPayload;
  } catch {
    return null;
  }
}