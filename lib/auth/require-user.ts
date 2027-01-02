import "server-only";

import { getAuth } from "@/lib/auth/server";

export type AuthenticatedPrincipal = {
  userId: string;
};

export type AuthenticationResult =
  | {
      ok: true;
      principal: AuthenticatedPrincipal;
    }
  | {
      ok: false;
      reason: "unauthenticated" | "unavailable";
    };

export async function requireAuthenticatedUser(): Promise<AuthenticationResult> {
  try {
    const { data, error } = await getAuth().getSession();

    if (error) {
      return { ok: false, reason: "unavailable" };
    }

    const userId = data?.user?.id;

    if (typeof userId !== "string" || userId.length === 0) {
      return { ok: false, reason: "unauthenticated" };
    }

    return {
      ok: true,
      principal: { userId },
    };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}
