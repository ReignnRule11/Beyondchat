import "server-only";

import {
  createNeonAuth,
  type NeonAuth,
} from "@neon/auth/next/server";

let authInstance: NeonAuth | undefined;

export function getAuth(): NeonAuth {
  if (authInstance) return authInstance;

  const baseUrl = process.env.NEON_AUTH_BASE_URL;
  const secret = process.env.NEON_AUTH_COOKIE_SECRET;

  if (!baseUrl) {
    throw new Error("Missing NEON_AUTH_BASE_URL");
  }

  if (!secret || secret.length < 32) {
    throw new Error("NEON_AUTH_COOKIE_SECRET must be at least 32 characters");
  }

  const parsedUrl = new URL(baseUrl);

  if (parsedUrl.protocol !== "https:") {
    throw new Error("NEON_AUTH_BASE_URL must use HTTPS");
  }

  authInstance = createNeonAuth({
    baseUrl: parsedUrl.toString(),
    cookies: {
      secret,
      sessionDataTtl: 1,
    },
  });

  return authInstance;
}
