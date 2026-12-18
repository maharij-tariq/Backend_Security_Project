import crypto from "crypto";
import { EncryptJWT, jwtDecrypt } from "jose";

const getEncKey = () => {
  const secret = process.env.JWT_ENC_SECRET;
  if (!secret) {
    throw new Error("JWT_ENC_SECRET is missing in environment variables");
  }
  return crypto.createHash("sha256").update(secret).digest();
};

export async function encryptPayload(payload, expiresIn = "1d") {
  return await new EncryptJWT(payload)
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .encrypt(getEncKey());
}

export async function decryptPayload(token) {
  const { payload } = await jwtDecrypt(token, getEncKey());
  return payload;
}
