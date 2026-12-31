import "server-only";

import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "./database-url.mjs";


/**
 * HTTP-based Neon client for short, independent application queries.
 * Use DATABASE_URL_UNPOOLED only for migration tooling and operations
 * that require a direct, session-oriented connection.
 */
export function getSql() {
  return neon(getDatabaseUrl());
}
