import "server-only";

import { neon } from "@neondatabase/serverless";

function getDatabaseUrl(): string {
  const value = process.env.DATABASE_URL;

  if (!value) {
    throw new Error("DATABASE_URL is not configured");
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("DATABASE_URL must be a valid PostgreSQL connection URL");
  }

  if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") {
    throw new Error("DATABASE_URL must use the postgres or postgresql protocol");
  }

  return value;
}

/**
 * HTTP-based Neon client for short, independent application queries.
 * Use DATABASE_URL_UNPOOLED only for migration tooling and operations
 * that require a direct, session-oriented connection.
 */
export function getSql() {
  return neon(getDatabaseUrl());
}
