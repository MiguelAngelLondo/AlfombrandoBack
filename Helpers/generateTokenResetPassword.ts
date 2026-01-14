import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "defaultsecret";

export function verifyToken(token: string) {
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return { valid: true, payload };
  } catch (error) {
    return { valid: false, error };
  }
}

export function generateResetToken(userId: number) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "15m" });
}
