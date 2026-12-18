# JWE Auth API (Node.js + Express + Mongoose + jose)

Encrypted JWT (**JWE**) authentication using **direct AES-256-GCM** (`alg: "dir"`, `enc: "A256GCM"`) with `httpOnly` cookies so token payloads (`id`, `role`) stay confidential in the browser.

## Features
- 5-part JWE tokens (`header.encryptedKey.iv.ciphertext.tag`) via `jose`
- Deterministic 32-byte encryption key derived from `JWT_ENC_SECRET` using SHA-256
- `httpOnly` cookie storage with environment-aware `secure` and `sameSite` flags
- Protected route decryption in `authMiddleware` (`req.user`)

## Environment Variables
Create a `.env` file:

```env
PORT=5003
MONGO_URI=your-mongodb-connection-string
JWT_ENC_SECRET=your-strong-secret-key
NODE_ENV=development


