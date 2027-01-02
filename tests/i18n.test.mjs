import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

import {
  formatDate,
  formatTime,
  formatNumber,
  formatCurrency,
} from "../lib/i18n/format.ts";

const require = createRequire(import.meta.url);
const messages = require("../messages/en.json");

const sourceFiles = {
  Home: ["app/page.tsx"],
  Auth: [
    "app/auth/sign-in/page.tsx",
    "app/auth/sign-in/sign-in-form.tsx",
  ],
  Metadata: ["app/layout.tsx"],
};

async function readSources(files) {
  return Promise.all(
    files.map((file) => readFile(new URL(`../${file}`, import.meta.url), "utf8")),
  );
}

function translationKeys(source) {
  return [...source.matchAll(/\bt\("([^"]+)"/g)].map((match) => match[1]);
}

test("English catalog contains non-empty string messages", () => {
  assert.deepEqual(Object.keys(messages).sort(), [
    "Auth",
    "Home",
    "Metadata",
  ]);

  for (const [namespace, entries] of Object.entries(messages)) {
    assert.ok(Object.keys(entries).length > 0, `${namespace} is empty`);

    for (const [key, value] of Object.entries(entries)) {
      assert.equal(typeof value, "string", `${namespace}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${namespace}.${key} is empty`);
    }
  }
});

test("every application translation reference exists in its catalog", async () => {
  for (const [namespace, files] of Object.entries(sourceFiles)) {
    const sources = await readSources(files);

    for (const source of sources) {
      for (const key of translationKeys(source)) {
        assert.ok(
          Object.hasOwn(messages[namespace], key),
          `Missing catalog key: ${namespace}.${key}`,
        );
      }
    }
  }
});

test("every catalog key is used by the application", async () => {
  for (const [namespace, files] of Object.entries(sourceFiles)) {
    const sources = await readSources(files);
    const usedKeys = new Set(sources.flatMap(translationKeys));

    for (const key of Object.keys(messages[namespace])) {
      assert.ok(
        usedKeys.has(key),
        `Unused catalog key: ${namespace}.${key}`,
      );
    }
  }
});

test("only English is enabled and remains the default locale", async () => {
  const config = await readFile(
    new URL("../lib/i18n/config.ts", import.meta.url),
    "utf8",
  );

  assert.match(config, /defaultLocale\s*=\s*"en"/);
  assert.match(config, /supportedLocales\s*=\s*\[defaultLocale\]\s*as const/);
});

test("ICU email parameter is declared and supplied", async () => {
  assert.match(messages.Auth.codeRequestedFor, /\{email\}/);

  const form = await readFile(
    new URL("../app/auth/sign-in/sign-in-form.tsx", import.meta.url),
    "utf8",
  );

  assert.match(form, /t\("codeRequestedFor",\s*\{\s*email\s*\}\)/);
});

test("date formatting respects the explicit timezone", () => {
  const instant = new Date("2027-01-02T23:30:00.000Z");

  const utc = formatDate(instant, "en", "UTC");
  const lagos = formatDate(instant, "en", "Africa/Lagos");

  assert.notEqual(utc, lagos);
  assert.equal(
    utc,
    new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(instant),
  );
});

test("time formatting respects the explicit timezone", () => {
  const instant = new Date("2027-01-02T23:30:00.000Z");

  const utc = formatTime(instant, "en", "UTC");
  const lagos = formatTime(instant, "en", "Africa/Lagos");

  assert.notEqual(utc, lagos);
});

test("number formatting delegates to the requested locale", () => {
  assert.equal(
    formatNumber(12345.67, "en"),
    new Intl.NumberFormat("en").format(12345.67),
  );
});

test("currency formatting uses the requested currency", () => {
  assert.equal(
    formatCurrency(1250, "en", "NGN"),
    new Intl.NumberFormat("en", {
      style: "currency",
      currency: "NGN",
    }).format(1250),
  );
});

test("invalid timezone and currency are rejected", () => {
  assert.throws(
    () => formatDate(Date.now(), "en", "Invalid/Timezone"),
    RangeError,
  );

  assert.throws(
    () => formatCurrency(100, "en", "INVALID"),
    RangeError,
  );
});
