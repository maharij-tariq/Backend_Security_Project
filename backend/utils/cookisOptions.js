const DEFAULT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function cookieOptions({ clear = false, maxAge = DEFAULT_MAX_AGE_MS } = {}) {
  const isProd = process.env.NODE_ENV === "production";
  const domain = process.env.COOKIE_DOMAIN || undefined;

  const opts = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
    ...(domain ? { domain } : {}),
  };

  return clear ? opts : { ...opts, maxAge };
}
