export function getDatabaseUrl(env = process.env) {
  const value = env.DATABASE_URL;

  if (!value) {
    throw new Error("DATABASE_URL is not configured");
  }

  let parsed;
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
