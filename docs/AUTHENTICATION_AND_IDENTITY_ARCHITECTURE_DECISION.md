# BeyondChat — Authentication and Identity Architecture Decision

**Status:** Proposed decision for founder and technical-lead review; not yet approved for implementation.  
**Decision owner:** Justus Okoro, Founder & Product Lead.  
**Technical review:** Maddie, proposed Technical Co-Founder & Development Lead; appointment and approval subject to mutual agreement.  
**Scope:** Lagos invite-only pilot; adults 18+; Friendship and Companionship modes only.  
**Decision date:** 31 December 2026.

## 1. Decision summary

**Recommendation:** Adopt **Neon Managed Better Auth** as the preferred authentication provider for the first BeyondChat pilot, subject to Maddie's technical review and a focused integration proof of concept.

This recommendation is based on the already-selected Neon Postgres platform, the need to keep the pilot's operating burden and cost low, and the current availability of managed email/password, email OTP, magic-link and phone-number authentication. Neon Managed Better Auth stores its managed identity records in the `neon_auth` schema and supports isolated authentication state per Neon branch.

This is a recommendation, not an approved production configuration. No Neon project, auth service, credentials, email sender, domain, age-assurance provider or production identity flow has been provisioned.

**Do not implement account screens or migrations until the technical review and proof-of-concept exit criteria in this document are met.**

## 2. Product and architecture constraints

The identity layer must support:

- One account across Friendship, Dating, Companionship and Communities; only Friendship and Companionship are enabled in the first pilot.
- Explicit, separate connection-mode preferences and visibility. Authentication identity must not imply or grant a connection mode.
- Adults-only onboarding with a documented age-assurance process. A date-of-birth field or checkbox alone is not accepted as proof of age.
- Free essential one-to-one messaging after a mutual connection; no coin or per-message authentication gates.
- User-controlled account recovery, session visibility/revocation, account export and deletion requests.
- Least-privilege staff access, auditable privileged actions and a clear separation between ordinary members and safety personnel.
- Minimal collection and retention of identity and age-assurance data.
- Mobile-first operation on low-bandwidth connections and common Android browsers.
- No use of private conversations for model training without lawful basis, clear disclosure and appropriate user choice.

## 3. Provider evaluation

| Option | Advantages | Trade-offs and risks | Assessment |
|---|---|---|---|
| **Neon Managed Better Auth** | Identity/session records reside in the selected Neon Postgres platform; managed service; database branching also isolates auth state; current support for email/password, email OTP, magic links and phone number; low initial infrastructure burden. | Neon-specific; only available in Neon AWS regions; supported Better Auth plugins are a subset; Organization plugin is partial; MFA is on the roadmap rather than currently available in Managed Better Auth; production email sender and trusted domains require setup. | **Preferred for pilot**, conditional on region, RLS integration, revocation, email deliverability and exit-path validation. |
| Self-managed Better Auth | Open-source Better Auth control, broad plugin ecosystem and ability to run within the app's hosting boundary; avoids dependence on Neon-hosted auth service. | Team owns auth deployment, secrets, upgrades, database schema migration, email delivery, rate limiting, monitoring and incident response. Greater operational burden. | Fallback if Managed Better Auth cannot meet a required control or data-region requirement. |
| Clerk | Mature Next.js integration, prebuilt auth UI, session and user-management features, export and API/webhook options. | Separate identity vendor and data-processing relationship; app must safely map Clerk subject IDs to internal accounts; recurring vendor dependency and plan/usage terms require review. | Credible alternative if managed UX, support or controls outweigh database-centric identity. |
| Auth.js / custom framework integration | Flexible provider integration and control over application-specific flows. | Not a complete managed identity and account operations product by itself; more lifecycle, session, recovery and operational work remains with the team. | Not preferred for a small pilot team without a demonstrated need. |

### Why Neon Managed Better Auth is the recommendation

1. It aligns with the chosen Neon Postgres platform and reduces the number of separate systems to operate.
2. Its documented Free plan currently includes up to 60,000 monthly active authenticating users per project; this is a provider limit, not a forecast or a guarantee of total free hosting.
3. Authentication state branches with the database, which can simplify isolated preview and CI environments.
4. The required initial sign-in choices can be kept simple without implementing password/session cryptography ourselves.

### Conditions that could reverse this recommendation

- The required Neon AWS region is unavailable or unsuitable after data-residency and transfer review.
- The technical lead cannot establish secure server-side identity-to-database authorization and tested RLS.
- The required session revocation, account lifecycle, export/deletion, or abuse controls cannot be met.
- A required sign-in, MFA or identity assurance capability is unavailable or not mature enough.
- Actual email deliverability, provider terms, limits or total operating cost are unacceptable.
- A qualified privacy/legal review identifies an unacceptable processing or transfer risk.

## 4. Proposed sign-in methods and account lifecycle

### Pilot sign-in

**Preferred first method:** verified email using email OTP or magic link. Choose one primary flow after a mobile usability and deliverability test. Do not offer multiple methods merely to increase choice.

**Password sign-in:** may be enabled only if the team has a clear recovery, password reset, credential-stuffing and breach-response plan.

**Phone OTP:** defer. It adds SMS delivery cost, SIM-swap and number-recycling risks, regional delivery dependencies and abuse exposure. If later introduced, phone number must not be treated as verified legal identity or proof of age.

**Social login:** defer until a provider-specific need is validated. Production OAuth requires BeyondChat-owned OAuth credentials; shared development credentials must not be used for end users.

### Lifecycle requirements

1. Registration: create the provider identity and an internal account mapping using a server-trusted identity subject.
2. Email ownership: require verified email before enabling discovery or messaging.
3. Onboarding: collect only the minimum required account and profile data; record acceptance of versioned Terms, Privacy Notice and Community Standards.
4. Age assurance: complete the separately approved age gate before profile publication or discovery eligibility.
5. Sign-in: use provider-managed, secure sessions; never implement custom password hashing or home-grown session tokens.
6. Recovery: use verified recovery channels, rate limits, anti-enumeration responses and notifications for sensitive changes.
7. Session management: show active sessions/devices where supported; provide sign-out-current-session and revoke-other-sessions/all-sessions actions.
8. Sensitive changes: require fresh authentication for email/phone changes, credential changes, account deletion and other high-risk actions.
9. Suspension: block new sessions and sensitive actions; revoke active sessions as part of enforcement.
10. Deletion: revoke sessions and disable the identity, then execute the approved data deletion/retention workflow. Provider identity deletion alone is not proof that all application data has been handled.
11. Export: provide a verified, access-controlled export of applicable account data.
12. Mode changes: never change Friendship, Dating or Companionship preferences merely because the user authenticates or changes profile details.

## 5. Session and cookie security requirements

The proof of concept must verify the exact behavior of the chosen Managed Better Auth SDK and Next.js integration. Target requirements:

- Use provider-issued, opaque server-validated sessions; no access token or session secret in localStorage, sessionStorage, URLs, analytics or logs.
- Browser session cookies must be Secure in production, HttpOnly, appropriately SameSite, narrowly scoped and protected against cross-site request forgery according to the provider's supported integration.
- Do not widen cookie domain scope to unrelated subdomains without a documented need.
- Keep authentication and account-management endpoints HTTPS-only in production.
- Set explicit session lifetime and idle/renewal policy after threat review; document absolute expiry and recovery behavior.
- Start with session cookie caching disabled unless the technical lead demonstrates a safe need. Better Auth documents that cached session data can delay cross-device revocation until the cache expires.
- If caching is enabled later, set a short maximum age and force a database-backed session check for sensitive operations.
- Revoke sessions after account suspension, credential recovery, suspected takeover and account deletion.
- Do not rely on a route middleware/proxy check as the only authorization boundary. Re-check identity and authorization in each server action, route handler and data-access function.
- Do not trust a user ID supplied in request JSON, query parameters, headers or client state when determining the current actor.

## 6. Identity-to-application account boundary

Keep authentication separate from the BeyondChat domain model.

Proposed logical records (not final SQL):

- **Account:** internal stable UUID, lifecycle status, timestamps and minimal platform metadata.
- **AuthIdentity:** internal account ID, provider key, provider subject ID, verified identifier metadata and link timestamps. Unique constraint on provider + subject.
- **ConsentRecord:** account, policy type, policy version, action, timestamp and applicable purpose/legal-basis metadata.
- **AgeAssuranceRecord:** account, outcome/status, assurance method/category, provider reference where necessary, checked timestamp, expiry/recheck state and appeal/review state. Do not store raw ID images, full ID numbers, face templates or biometric payloads in the application database by default.
- **AccountSessionMetadata:** only if the product needs an application-level device/session list not safely provided by the identity service; avoid duplicating session secrets.
- **PrivacyRequest:** verified export/deletion request, workflow state, completion evidence and approved retention exceptions.

The provider subject must be resolved on the server and mapped to an internal account. The client cannot create or change this mapping. Never use editable user profile fields or provider user metadata as staff authorization claims.

### Database authorization and RLS

- Keep the Managed Better Auth `neon_auth` schema separate from application-owned schemas and do not alter provider-managed tables.
- Application tables must have explicit ownership and membership predicates, least-privilege grants and RLS enabled before user data is introduced.
- Determine and test the supported Neon Auth JWT/identity propagation mechanism for PostgreSQL RLS. Do not invent Supabase helpers such as `auth.uid()`; do not trust client-settable Postgres session variables.
- If secure database-side identity propagation is not demonstrated, use server-only database access with explicit verified identity predicates while keeping RLS as defense in depth; document the exact trust boundary.
- Use both `USING` and `WITH CHECK` for updates where applicable.
- Staff roles must be assigned through a restricted, audited administrative path and must never be editable by a member.
- Moderator access must be case-scoped. Authentication as staff is not blanket permission to browse private conversations.
- Test cross-account reads/writes, forged IDs, stale sessions, privilege escalation and blocked-account access with least-privilege roles.

## 7. Authorization roles and trust boundaries

Authentication answers “who is signed in?” Authorization answers “what may this actor do to this resource?” They must remain separate.

Minimum logical roles:

- **Anonymous:** public landing/help content only.
- **Member:** own account/profile/preferences and permitted discovery/connection/messaging resources.
- **Case reviewer:** assigned moderation cases and minimum evidence required for those cases.
- **Senior safety reviewer:** approved escalation and appeal scope, logged.
- **Safety administrator:** restricted policy/assignment/role administration; sensitive access is justified and audited.
- **System process:** narrowly scoped service identity for background work; no shared human credentials.

No public registration path may assign staff roles. No UI visibility rule substitutes for server-side authorization. Every privileged action records actor, action, target, purpose/case reference, timestamp and outcome without copying secrets or message bodies into the audit payload.

## 8. Age assurance and privacy

BeyondChat is adults-only. The age-assurance design is a separate safety and privacy decision; an authentication provider's verified email or phone does not establish adulthood.

Before selecting a method, document:
- applicable Nigerian legal requirements and any rules for the specific service and processing context;
- whether the service must process data relating to children and what age/consent verification duties apply;
- accuracy, false-accept and false-reject rates, accessibility and appeal handling;
- necessity and proportionality of each data element;
- provider location, subprocessors, retention, deletion, security controls and international transfers;
- whether an age-band/over-18 outcome can be returned without retaining identity documents or biometric data;
- fallback and manual-review process for inconclusive results.

Preferred privacy posture: use a specialist age-assurance provider only if justified by a documented risk/legal assessment; receive a minimal signed outcome (for example, eligible/not eligible plus assurance level and timestamp); do not store source identity documents or biometric templates in BeyondChat. A provider's “age verified” label is not automatically sufficient—validate its method and evidence.

Section 31 of the Nigeria Data Protection Act 2023 addresses children and persons lacking legal capacity, including appropriate age and consent verification mechanisms. The team must obtain qualified Nigerian privacy/legal advice on applicability and implementation; this document is not a legal interpretation or compliance certification.

Dating remains disabled until a separate age-assurance and safety-readiness review is approved.

## 9. Abuse resistance and account security

- Rate-limit sign-up, OTP requests, verification, sign-in, password reset, account recovery, email/phone changes and session creation.
- Apply per-account, per-IP/device and risk-based controls without relying on a single signal.
- Use generic responses where needed to reduce account enumeration.
- Prevent OTP brute force, replay and excessive resend; enforce short expiry and one-time use.
- Detect suspicious registration bursts and credential-stuffing patterns; avoid invasive device fingerprinting without review.
- Notify users about new sign-ins and sensitive account changes where the provider supports it.
- Provide a clear account-compromise recovery path.
- Do not use phone verification as a substitute for age assurance or identity verification.
- Never make irreversible high-impact account sanctions solely from an automated risk score; preserve human review and appeal.

## 10. Data minimization, retention and user rights

Before pilot, approve a data inventory and retention schedule for:
- provider identity and authentication records;
- email/phone verification metadata;
- session and security event metadata;
- age-assurance outcome and provider reference;
- consent and policy versions;
- privacy export/deletion requests;
- moderation records and narrowly scoped safety evidence;
- backups and legal/safety retention exceptions.

Do not log passwords, OTP values, magic links, session cookies, access tokens, identity document images, biometric data or full sensitive report content. Avoid logging full email/phone values unless operationally necessary and access-controlled.

Deletion must coordinate provider identity, internal account, profile/media, discovery actions, connections, messages and receipts, reports, audit records, backups and legal/safety exceptions. Define what is deleted, anonymized, retained and for how long. Do not promise immediate erasure from backups if the actual backup lifecycle does not support it.

## 11. Required proof of concept before provider approval

Create a separate, disposable Neon development branch and test application. Do not use production user data.

The proof of concept must demonstrate:

1. Sign up and verify email using the selected primary flow.
2. Sign in, sign out, refresh and restore a session.
3. Expired, invalid and replayed verification codes/links are rejected.
4. Recovery flow works and does not disclose whether arbitrary emails are registered.
5. Session list/revocation behavior is understood and tested across two browsers/devices.
6. Suspended/deleted account cannot continue protected actions with a stale session.
7. Server-side route handler and Server Action reject anonymous requests.
8. Authenticated User A cannot read or mutate User B's account row by substituting an identifier.
9. A member cannot assign themselves reviewer/admin roles or edit trusted role records.
10. Database RLS/authorization works using the selected identity propagation mechanism, including negative tests.
11. Trusted origins, cookie flags, CSRF behavior and production HTTPS configuration are verified.
12. OTP/email delivery, resend limits, provider errors and low-bandwidth/mobile behavior are tested.
13. Export and deletion workflow boundaries are documented, even if full product deletion is implemented in a later vertical slice.
14. No secrets or sensitive auth values appear in browser bundles, Git, CI logs or telemetry.
15. CI can run deterministic auth integration tests using an isolated Neon branch or a safe disposable test environment.

**Exit criteria:** all critical tests pass; no unresolved critical/high security finding; actual data region and processing terms reviewed; email delivery and recovery are viable; Maddie records technical approval; founder records provider and scope approval.

## 12. Implementation sequence after approval

1. Record the approved provider and region decision, plus account ownership and billing.
2. Create a disposable Neon development project/branch; enable Managed Better Auth only after project and region review.
3. Configure the minimum sign-in method, trusted development origin, app name and a test email route.
4. Implement server-side auth client and route handler according to the current official Next.js quickstart.
5. Add sign-up/sign-in/verify/recovery screens with accessible loading, error and resend states.
6. Add verified identity-to-internal-account mapping and account lifecycle status.
7. Implement protected server data-access functions and RLS/authorization proof.
8. Add session list/revocation and sensitive-change reauthentication.
9. Add the age-assurance adapter only after provider/legal decision; do not make a checkbox a production substitute.
10. Add export/deletion orchestration and privacy audit evidence.
11. Complete security, accessibility, abuse and mobile-network tests before any invite is issued.

Keep implementation in small reviewable pull requests. Do not add matchmaking, messages, payments or public communities in the authentication PR.

## 13. Cost, ownership and portability

- Neon Managed Better Auth currently documents a Free plan allowance of up to 60,000 monthly active authenticating users per project. The free database compute/storage limits and email-provider limits still apply; total service cost is not guaranteed to be zero.
- A custom email provider is required for production email verification links and is recommended for deliverability and higher sending limits. Budget for domain, email delivery, support and abuse prevention.
- Assign ownership of the Neon organization/project, Vercel project, email sender domain, OAuth applications, API credentials and recovery contacts to the venture—not an individual contractor's personal workspace where avoidable.
- Keep provider subject mapping and application account IDs explicit so a future provider migration is possible.
- Document export, migration and deletion procedures before real users are onboarded.
- Review current vendor terms, data processing addendum, subprocessors, region availability, breach notice terms and support commitments before production use.

## 14. Decisions still requiring explicit approval

| Decision | Proposed default | Approval needed |
|---|---|---|
| Authentication provider | Neon Managed Better Auth | Founder + technical lead |
| Initial sign-in method | Email OTP or magic link; choose one after test | Technical lead + founder |
| Password login | Defer unless research/usability requires it | Technical lead |
| Phone OTP | Defer | Founder + technical lead |
| Social OAuth | Defer; use venture-owned credentials if later enabled | Founder + technical lead |
| Session duration/cache | Explicit short-lived cache disabled initially; final expiry set after testing | Technical lead |
| Neon region | AWS region selected only after data-location/latency/privacy review | Founder + technical lead + privacy adviser |
| Age-assurance provider/method | Undecided; separate privacy/legal/risk assessment | Founder + qualified adviser |
| Staff role provisioning | Restricted server-side administrative process with audit | Technical lead + safety owner |
| Retention and deletion schedule | Undecided pending data inventory/legal review | Founder + privacy adviser |
| Account owner and billing | Venture-controlled accounts and recovery | Founders |

## 15. References

Official product and technical references checked for this decision (31 December 2026):

- Neon Managed Better Auth overview: https://neon.com/docs/auth/overview
- Neon Managed Better Auth Next.js quickstart: https://neon.com/docs/auth/quick-start/nextjs-api-only
- Neon Managed Better Auth production checklist: https://neon.com/docs/auth/production-checklist
- Neon Managed Better Auth supported plugins: https://neon.com/docs/auth/guides/plugins
- Neon Managed Better Auth OAuth provider setup: https://neon.com/docs/auth/guides/setup-oauth
- Neon plans and Managed Better Auth limits: https://neon.com/docs/introduction/plans
- Better Auth session management: https://better-auth.com/docs/concepts/session-management
- Better Auth rate limiting: https://better-auth.com/docs/concepts/rate-limit
- Clerk Next.js authentication: https://clerk.com/docs/quickstarts/nextjs
- Nigeria Data Protection Act 2023, section 31 (official NDPC-hosted PDF): https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf

---
**Approval record:** No provider, region, age-assurance vendor, legal interpretation or production identity configuration is approved by this draft alone. Maddie and the founder must review and record explicit decisions before implementation.
