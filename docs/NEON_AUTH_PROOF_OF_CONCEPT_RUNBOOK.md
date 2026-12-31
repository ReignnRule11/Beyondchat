# BeyondChat — Neon Managed Better Auth Proof-of-Concept Runbook

**Status:** Preparation runbook. No live Neon project has been provisioned and no authentication integration is implemented by this document.  
**Target:** disposable development branch only; never production.  
**Owner:** Justus Okoro. **Technical review:** Maddie — approval still required.  
**Date:** 31 December 2026.

## 1. Objective and safety boundary

Prove whether Neon Managed Better Auth can safely provide the first BeyondChat sign-in flow in the existing Next.js 16 App Router application.

This is a technical proof of concept, not production account onboarding. Use a disposable Neon project/branch and synthetic test accounts only. Do not use real pilot users, personal identity documents, production data, or production credentials.

The proof of concept must not:
- enable authentication on a production branch;
- expose the Auth URL's secret configuration or cookie secret in browser code, Git, screenshots or chat;
- add application profiles, discovery, connections, messages, payments or staff administration;
- treat email verification as proof that a user is an adult;
- treat a route redirect as the sole authorization control;
- claim RLS is secure until identity propagation and negative tests have been demonstrated.

## 2. Current documented integration

Neon's current Next.js App Router guide (checked 31 Dec 2026) specifies:
- Next.js 16 or later;
- package `@neon/auth`;
- `NEON_AUTH_BASE_URL` and a server-only `NEON_AUTH_COOKIE_SECRET`;
- `createNeonAuth` from `@neon/auth/next/server`;
- `createAuthClient` from `@neon/auth/next`;
- `app/api/auth/[...path]/route.ts` exporting the handlers returned by `auth.handler()`;
- `proxy.ts` (Next.js 16 naming) for optional route gating.

Do not substitute older package names or examples from legacy Neon Auth SDK versions.

Official guide: https://neon.com/docs/auth/quick-start/nextjs-api-only

## 3. Provision an isolated Neon environment

1. Sign in to the Neon Console using the venture-controlled account.
2. Create a new disposable project named `beyondchat-auth-poc` or use a separately isolated development project.
3. Before selecting a region, record the AWS regions currently offered, expected latency from Lagos, data-location implications, vendor terms and privacy review questions. Do not assume a region is approved merely because it is available.
4. Confirm the project is in an AWS region. Managed Better Auth is documented for Neon AWS regions only.
5. Do not enable Private Networking or IP Allow on the POC branch; Neon documents these as incompatible with Managed Better Auth requests.
6. Create a branch named `auth-poc` and ensure it contains no production data.
7. Enable Managed Better Auth on that branch only.
8. In the branch's Settings → Better Auth → Project Info, copy its Auth URL into the local environment. Never commit or post credentials.
9. Record the project/branch identifiers and region in the team's private operational record, not in this repository.

Availability reference: https://neon.com/docs/auth/overview

## 4. Configure passwordless email OTP

Use Email OTP as the first candidate flow because the architecture decision defers passwords and phone OTP.

In the Neon Console for the disposable branch:
1. Enable Sign-up and Sign-in with Email.
2. Enable verification at sign-up.
3. Select Verification code as the email verification method.
4. Enable the Email OTP plugin.
5. Keep sign-up enabled for this isolated POC only.
6. Use the default shared SMTP only for development testing. It is not approved for production deliverability.

Neon documents that Email OTP supports passwordless sign-in, verification codes and password reset. Sign-in OTP requests are designed to avoid revealing whether an account exists; verifying an OTP can create an account when sign-up is enabled.

Official guide: https://neon.com/docs/auth/guides/plugins/email-otp

Magic Link is a separate alternative and should only be compared if OTP usability or delivery results justify it: https://neon.com/docs/auth/guides/plugins/magic-link

## 5. Local application setup (Termux)

From the BeyondChat repository, create a feature branch from the merged main branch before changing application code.

Install the official SDK:

```bash
npm install @neon/auth
```

Create a local-only environment file:

```bash
cp .env.example .env.local
```

Add these entries to `.env.local` using the disposable branch's Auth URL and a newly generated cookie secret:

```dotenv
NEON_AUTH_BASE_URL=https://YOUR-DISPOSABLE-BRANCH-AUTH-URL
NEON_AUTH_COOKIE_SECRET=YOUR_RANDOM_SECRET
```

Generate a secret locally; do not paste it into the terminal command history or commit it:

```bash
openssl rand -base64 32
```

Paste the generated value directly into the local `.env.local`. Confirm `.env.local` is ignored by Git. Never put either variable in a `NEXT_PUBLIC_*` variable.

Do not add the actual Auth URL or cookie secret to `.env.example`; it should contain placeholders only.

## 6. Integration files to implement on the feature branch

Implement only after Maddie's review of the SDK and the disposable project configuration.

### Server client

Create `lib/auth/server.ts`:

```ts
import "server-only";

import { createNeonAuth } from "@neon/auth/next/server";

const baseUrl = process.env.NEON_AUTH_BASE_URL;
const cookieSecret = process.env.NEON_AUTH_COOKIE_SECRET;

if (!baseUrl || !cookieSecret || cookieSecret.length < 32) {
  throw new Error("Neon authentication environment is not configured safely.");
}

export const auth = createNeonAuth({
  baseUrl,
  cookies: { secret: cookieSecret },
});
```

### Browser client

Create `lib/auth/client.ts`:

```ts
"use client";

import { createAuthClient } from "@neon/auth/next";

export const authClient = createAuthClient();
```

### Auth API route

Create `app/api/auth/[...path]/route.ts`:

```ts
import { auth } from "@/lib/auth/server";

export const { GET, POST, PUT, PATCH, DELETE } = auth.handler();
```

### Next.js 16 proxy

Create `proxy.ts` only if the SDK's current middleware behavior has been reviewed. Route gating is a user-experience layer, not the security boundary. Every protected server action, route handler and data-access function must independently validate the session and authorize the requested resource.

Do not add a broad matcher that blocks the auth callback or verification routes.

### Email OTP client calls

Use the documented SDK methods:

```ts
await authClient.emailOtp.sendVerificationOtp({
  email,
  type: "sign-in",
});

await authClient.signIn.emailOtp({
  email,
  otp,
});
```

Handle failures without logging OTP values, full authentication URLs, cookies or tokens. Show a neutral “check your email” response after sending a code. Respect provider rate limits and do not add a client-side resend loop.

The Neon Email OTP plugin must be enabled in the branch's Managed Better Auth settings; adding client calls alone does not enable the plugin.

## 7. Proof-of-concept test matrix

Record evidence for each test. Use two synthetic accounts, Account A and Account B, and two separate browser sessions.

| ID | Test | Pass condition |
|---|---|---|
| AUTH-01 | Request OTP for a new synthetic email | Generic success response; delivery observed in test inbox |
| AUTH-02 | Verify correct OTP | Session established; account exists |
| AUTH-03 | Use wrong, expired and reused OTP | Each rejected; no session created |
| AUTH-04 | Request OTP repeatedly | Provider rate limits are observed; app does not bypass them |
| AUTH-05 | Request OTP for unknown/existing address | Response does not disclose account existence |
| AUTH-06 | Refresh and restore session | Server SDK returns expected signed-in session |
| AUTH-07 | Sign out | Current session no longer authorizes protected server work |
| AUTH-08 | Two independent browsers | Sessions are distinct; revocation behavior is documented |
| AUTH-09 | Revoke session, then replay old cookie | Protected server operation rejects revoked session after documented cache behavior |
| AUTH-10 | Call protected route without a session | Server rejects request |
| AUTH-11 | Substitute Account B's ID while signed in as A | No cross-account read or write |
| AUTH-12 | Attempt client-side staff role assignment | Rejected; no trusted role record changes |
| AUTH-13 | Inspect built client bundle and browser storage | No server secret, OTP, session token or private credential exposed |
| AUTH-14 | Inspect logs and Git diff | No secret, OTP or cookie value recorded |
| AUTH-15 | Simulate missing/malformed environment | App fails safely without leaking configuration |
| AUTH-16 | Test slow mobile network and retry | No duplicate account/session side effects; usable recovery state |
| AUTH-17 | Verify auth origin and cookie behavior | Local trusted origin works; invalid origin is rejected; cookie flags documented |
| AUTH-18 | Verify branch isolation | POC test identities/configuration do not appear in production branch |

## 8. Database authorization / RLS is a separate mandatory gate

Managed Better Auth stores provider-managed identity/session tables in `neon_auth`. Do not modify those tables.

Do not invent a PostgreSQL helper, JWT claim, request header or session variable to identify the current user. Before enabling RLS for application data, Maddie must establish from current Neon documentation and a working test:

1. how a verified Managed Better Auth session is conveyed to the database;
2. whether the mechanism is cryptographically verified and cannot be set by a browser/client;
3. how the database derives the current application account ID;
4. how connection pooling affects per-request identity context;
5. how `USING` and `WITH CHECK` policies behave for reads, inserts and updates;
6. how least-privilege roles prevent a user from bypassing policies.

If a trusted database-side identity mechanism is not demonstrated, keep application database access server-only and enforce explicit ownership predicates in a centralized data-access layer. Do not claim RLS protection in that fallback. Treat the lack of database identity propagation as an open architecture risk, not a reason to trust client-supplied IDs.

## 9. What this POC does not approve

- production sign-up or public account creation;
- the final authentication provider or Neon region;
- production SMTP, email templates or deliverability;
- age assurance or adult eligibility;
- staff roles, moderation consoles or organization features;
- production session lifetime, retention or deletion policy;
- production RLS policy or application schema;
- any Dating or Communities launch.

## 10. Exit and approval criteria

The POC is complete only when:
- AUTH-01 through AUTH-18 have recorded results;
- critical and high severity findings are resolved;
- session revocation and cache behavior are understood;
- server-side authorization tests pass;
- the RLS identity propagation decision is evidenced or the server-only fallback is explicitly accepted with its residual risk;
- Neon region, data processing terms and ownership are reviewed;
- production email requirements and costs are understood;
- Maddie records technical approval;
- founder records explicit provider and scope approval.

Until then, keep the work on a feature branch and do not deploy authentication to the public BeyondChat site.

## 11. Official references

- Next.js App Router quickstart: https://neon.com/docs/auth/quick-start/nextjs-api-only
- Managed Better Auth overview and availability: https://neon.com/docs/auth/overview
- Email OTP plugin: https://neon.com/docs/auth/guides/plugins/email-otp
- Magic Link plugin: https://neon.com/docs/auth/guides/plugins/magic-link
- Production checklist: https://neon.com/docs/auth/production-checklist
- Supported plugins: https://neon.com/docs/auth/guides/plugins

---
**Runbook status:** prepared for technical review and disposable-environment provisioning. No live authentication test has been run.
