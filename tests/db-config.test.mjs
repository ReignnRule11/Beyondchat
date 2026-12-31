import test from "node:test";
import assert from "node:assert/strict";
import { getDatabaseUrl } from "../lib/database-url.mjs";

test("accepts a PostgreSQL connection URL", () => {
  const url = "postgresql://user:pass@host-pooler.region.aws.neon.tech/db";
  assert.equal(getDatabaseUrl({ DATABASE_URL: url }), url);
});

test("rejects a missing connection URL", () => {
  assert.throws(() => getDatabaseUrl({}), /not configured/);
});

test("rejects malformed connection URLs", () => {
  assert.throws(() => getDatabaseUrl({ DATABASE_URL: "not-a-url" }), /valid PostgreSQL/);
});

test("rejects non-PostgreSQL protocols", () => {
  assert.throws(
    () => getDatabaseUrl({ DATABASE_URL: "https://example.com" }),
    /postgres or postgresql/,
  );
});
