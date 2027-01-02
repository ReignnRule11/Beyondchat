import { getAuth } from "@/lib/auth/server";

type AuthRouteContext = {
  params: Promise<{ path: string[] }>;
};

function createHandler(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
) {
  return async (request: Request, context: AuthRouteContext) => {
    const handlers = getAuth().handler();
    return handlers[method](request, context);
  };
}

export const GET = createHandler("GET");
export const POST = createHandler("POST");
export const PUT = createHandler("PUT");
export const PATCH = createHandler("PATCH");
export const DELETE = createHandler("DELETE");
