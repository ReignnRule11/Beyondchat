import { requireAuthenticatedUser } from "@/lib/auth/require-user";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const result = await requireAuthenticatedUser();

  if (!result.ok) {
    const unavailable = result.reason === "unavailable";

    return Response.json(
      {
        error: unavailable
          ? "Authentication service unavailable"
          : "Unauthorized",
      },
      {
        status: unavailable ? 503 : 401,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  const url = new URL(request.url);

  return Response.json(
    {
      authenticated: true,
      userId: result.principal.userId,
      identitySource: "server-session",
      clientUserIdIgnored: url.searchParams.has("userId"),
    },
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
