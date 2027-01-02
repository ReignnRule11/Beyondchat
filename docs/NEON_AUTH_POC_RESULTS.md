# BeyondChat — Neon Managed Better Auth POC Results

**Status:** Local authentication POC implemented and tested.
**Scope:** Disposable development environment; not approved for production.
**Date:** 31 December 2026.

## 1. Implemented

- Installed `@neon/auth`.
- Added server-side Neon Auth client.
- Added browser-side Auth client.
- Added Next.js authentication API route.
- Implemented passwordless Email OTP sign-in and sign-out.
- Added a local authentication POC screen.
- Added server-side authenticated-principal validation.
- Added a temporary diagnostic identity endpoint.
- Kept authentication secrets in ignored local environment configuration.

## 2. Verified test results

| Test | Result | Evidence |
|---|---|---|
| Email OTP sign-in | PASS | Successful test sign-in |
| Session persistence after refresh | PASS | Session remained authenticated |
| Sign-out | PASS | Session endpoint returned null |
| Unauthenticated identity request | PASS | HTTP 401 |
| Unauthenticated forged identity request | PASS | HTTP 401 |
| Authenticated identity request | PASS | HTTP 200; server session identity |
| Authenticated forged identity request | PASS | HTTP 200; same server identity; client ID ignored |
| ESLint | PASS | No warnings |
| TypeScript | PASS | `tsc --noEmit` |
| Existing automated tests | PASS | 4/4 |
| Production build | PASS | Next.js Webpack build |

## 3. Security behavior demonstrated

The authenticated principal is derived from the server-side Neon Auth session.
A client-supplied `userId` query parameter is not used to establish identity.

The identity diagnostic endpoint returns `Cache-Control: no-store`.
Unauthenticated requests are rejected.

## 4. Deferred and unverified

The following are explicitly outside the completed evidence:

- Database connection and schema provisioning.
- Account-owned application tables.
- Cross-account database read/write isolation.
- Database RLS identity propagation and policy enforcement.
- Staff-role authorization and privilege escalation tests.
- Session revocation and replay testing across independent sessions.
- Production email delivery, production configuration and deployment approval.
- Full 18-case runbook completion.

Database authorization and RLS remain pending until a separate database test environment is configured.

## 5. Release boundary

This POC is not production-ready authentication.
The diagnostic identity endpoint returns 404 outside development and must be removed before production use.
Do not enable public registration as part of this POC.

## 6. Decision

The local authentication and server-side identity-derivation portion of the POC is verified.
Database authorization remains a separate pending workstream.
