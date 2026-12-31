import test from "node:test";
import assert from "node:assert/strict";

function validateDatabaseUrl(value) {
  if (!value) throw new Error("DATABASE_URL is not configured");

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

test("accepts a PostgreSQL connection URL", () => {
  const url = "postgresql://user:pass@host-pooler.region.aws.neon.tech/db";
  assert.equal(validateDatabaseUrl(url), url);
});

test("rejects a missing connection URL", () => {
  assert.throws(() => validateDatabaseUrl(undefined), /not configured/);
});

test("rejects malformed connection URLs", () => {
  assert.throws(() => validateDatabaseUrl("not-a-url"), /valid PostgreSQL/);
});

test("rejects non-PostgreSQL protocols", () => {
  assert.throws(() => validateDatabaseUrl("https://example.com"), /postgres or postgresql/);
});
