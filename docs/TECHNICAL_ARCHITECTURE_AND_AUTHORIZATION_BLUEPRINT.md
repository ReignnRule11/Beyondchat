# BeyondChat — Technical Architecture and Authorization Blueprint

**Status:** Proposed implementation blueprint; requires founder and technical-lead approval before schema or application code is committed.  
**Scope:** Lagos invite-only pilot, adults 18+, Friendship and Companionship active; global-ready foundations for later modes and locales.  
**Architecture posture:** Modular monolith, mobile-first PWA, security-first data boundaries. This document is not a claim that infrastructure or production functionality exists.

## 1. Repository and implementation baseline

The repository currently contains product, GTM, research, UX-flow, safety and globalization documentation. The default branch has no `package.json`; no application framework, dependency lockfile, Neon project configuration, migrations, test suite or deployed application was found in the inspected paths.

Therefore:
- Do not treat Next.js, Neon, Vercel or any authentication provider as already installed or configured.
- Treat Next.js + TypeScript + Neon Postgres + Vercel as the selected direction, with authentication provider and supporting services still requiring technical review.
- Before implementation, inspect the complete repository tree, confirm the intended deployment and data-region requirements, and obtain technical-lead approval.
- Create a minimal runnable vertical slice before expanding feature breadth.

## 2. Proposed system shape

Use a modular monolith with clear domain boundaries. Avoid microservices until measured scale or team boundaries justify the operational cost.

Logical components:
1. **PWA presentation:** responsive mobile-first interface, accessible components, locale-aware rendering, no privileged secrets.
2. **Application/API boundary:** validates input, authenticates requests, enforces authorization and rate limits, and coordinates domain operations.
3. **Identity and account:** authentication provider integration, session lifecycle, account status and age-assurance outcome metadata.
4. **Profile and preferences:** profile fields, mode-specific preferences, visibility, interests and language preferences.
5. **Discovery and connections:** eligible-candidate selection, explicit mode context, interest/pass actions and mutual-connection creation.
6. **Messaging:** conversation membership, message persistence, delivery events and abuse controls.
7. **Trust and safety:** blocks, reports, moderation cases, scoped evidence access, sanctions and appeals.
8. **Operations:** audit events, health/error monitoring, backup/recovery, support workflows and privacy requests.
9. **Localization assets:** versioned message catalogs and locale metadata. These are application assets or controlled deployment artifacts, not editable user profile content.

A request must not be trusted merely because it originated from the PWA. Every sensitive operation is authorized at the server/database boundary.

## 3. Candidate technology decisions

| Concern | Candidate | Decision status / validation |
|---|---|---|
| Web application | Next.js + TypeScript | Candidate; confirm current stable versions, supported Node version and deployment constraints. |
| UI styling | Tailwind CSS or similarly lightweight system | Candidate; accessibility and bundle size must be tested on target Android devices. |
| Database | **Neon Postgres** | Selected by founder; confirm project region, plan, backup/recovery, branching, pooling and operational ownership before provisioning. |
| Authentication | Separate authentication service/provider; Neon Auth/Better Auth may be evaluated | Not yet selected. Must integrate securely with server-side authorization, session revocation, recovery, age-assurance and account deletion. Neon Postgres is the database choice, not an automatic authentication decision. |
| Realtime | Database-backed message persistence with realtime delivery where justified | Candidate; persistence and authorization must work independently of socket delivery. |
| File storage | Private object storage | Candidate; profile media and report evidence need separate access policies and retention rules. |
| Hosting | Vercel or equivalent | Candidate; confirm data processing, region, build limits, secrets and cost. |
| Localization | ICU-compatible message catalog and locale-aware formatting | Select only after a small proof of concept covering plurals, parameters, Unicode and RTL. |
| CI | GitHub Actions | Candidate; require lint, typecheck, unit/integration/security tests and build on pull requests. |

Neon is the selected PostgreSQL provider. No Neon project, database, authentication provider or deployment environment is claimed to exist yet. Pin exact dependency versions and commit the lockfile. For Vercel/serverless request patterns, choose the Neon connection driver based on runtime and query behavior; use pooled connections for normal web traffic and direct connections for migrations or operations requiring session-level behavior. Verify current Neon and hosting documentation immediately before implementation.

## 4. Domain model — logical entities, not SQL schema

Use stable internal identifiers (UUIDs or equivalent) and explicit foreign keys. Names below describe domain concepts; they are not finalized table names.

### Account and profile
- **Account:** authentication subject, account status, created/updated timestamps and minimal lifecycle metadata.
- **Profile:** public-facing chosen name, bio, coarse location and profile status. Keep private account attributes separate.
- **ProfileMedia:** private storage object reference, ownership, moderation state and visibility metadata.
- **ConsentRecord:** notice/version, purpose, action and timestamp; do not treat a single generic consent flag as proof of every legal basis.

### Intent and discovery
- **ConnectionMode:** controlled values for Friendship, Dating, Companionship and Communities.
- **UserModePreference:** account, mode, enabled state, mode-specific preferences and visibility. Unique per account/mode.
- **Interest:** curated taxonomy item.
- **UserInterest:** account-interest association.
- **DiscoveryAction:** actor, target, mode, action and timestamp. Enforce one effective action per actor/target/mode according to an explicit state-transition rule.
- **Connection:** the mutually accepted relationship, with originating mode and status. Mode must be immutable after creation; changing intent requires a new explicit connection workflow.

### Messaging
- **Conversation:** connection reference, status and timestamps.
- **ConversationMember:** conversation/account membership and membership status.
- **Message:** conversation, sender, authored body, timestamps and delivery state. Preserve Unicode and original authored text.
- **MessageReceipt:** recipient/read/delivery metadata only where needed; avoid over-collecting behavioral data.

### Safety and operations
- **Block:** blocker, blocked account, timestamp and active state. A block must override discovery and messaging eligibility in both directions.
- **Report:** reporter, subject, category, supplied context, status and timestamps.
- **ModerationCase:** case ownership, severity, workflow status, policy basis and outcome.
- **CaseEvidenceReference:** restricted reference to evidence, not a public media URL.
- **ModerationAction:** actor, action, reason, scope and timestamp.
- **Appeal:** appellant, challenged action, assigned reviewer, decision and rationale.
- **AuditEvent:** privileged actor, action, resource, purpose/case reference and timestamp; avoid copying message bodies or secrets into audit payloads.
- **PrivacyRequest:** export/deletion request, verification state, workflow and completion evidence.

### Globalization
- **AccountLocalePreference:** interface locale only.
- **UserLanguagePreference:** one row per selected language, with optional proficiency/comfort and conversation-preference flags.
- Locale catalogs and translation versions remain controlled application assets. Language preference must not be used as a proxy for ethnicity, nationality or identity.

## 5. Core invariants

These invariants must be enforced server-side and covered by negative tests:

1. A user can read or update only permitted account/profile data.
2. A mode is explicitly selected; Friendship, Dating and Companionship are never silently substituted.
3. A connection retains its originating mode.
4. Discovery returns only profiles eligible under both parties' mode, visibility, preference and block rules.
5. A connection is created only by a valid mutual-interest transition; concurrent duplicate requests cannot create duplicate active connections.
6. A conversation is accessible only to its current authorized members.
7. A sender can create a message only as themselves and only while the conversation is active and messaging is permitted.
8. Blocking prevents future discovery and message exchange according to the documented block semantics, including requests already in flight.
9. Reports are private to the reporter as appropriate and assigned safety personnel; reported users cannot read reporter identity or case evidence.
10. Moderators receive case-scoped access, not unrestricted browsing of private conversations.
11. Moderator access and actions are audited; ordinary analytics never contain private message content.
12. User-editable profile metadata or user-editable JWT metadata never grants staff or privileged permissions.
13. Account deletion revokes sessions and access, then follows an approved retention/deletion schedule for legally retained safety records.
14. Interface locale, conversation-language preference, country and nationality remain separate concepts.
15. A locale cannot be enabled unless critical translations, accessibility, moderation and support readiness are approved.

## 6. Authorization matrix

This matrix is the minimum intended policy model. Exact SQL policies must be written and reviewed against the final schema.

| Resource | Anonymous | Authenticated member | Assigned moderator | Safety administrator |
|---|---|---|---|---|
| Own private account settings | No | Read/update own fields only | No by default | Limited break-glass access if approved and audited |
| Public profile fields | Approved published subset only | Eligible profiles only under discovery rules | Only when needed for assigned case | Only when needed for oversight |
| Private profile fields | No | Own fields only | Case-scoped if necessary | Case-scoped and audited |
| Mode preferences/language settings | No | Own records only | No by default | No by default |
| Discovery actions/connections | No | Own actions and authorized connection data | Case-scoped if necessary | Case-scoped |
| Conversations/messages | No | Current authorized members only | Assigned case evidence only, never general browsing | Exceptional, justified, audited access |
| Blocks | No | Own block records; enforcement details minimized | Case-scoped if necessary | Audited operational access |
| Reports/cases/evidence | No | Submit reports; limited status for own reports | Assigned cases only | Oversight and reassignment |
| Moderation actions/appeals | No | Own appeal and user-facing outcome only | Assigned permissions | Defined policy/appeal authority |
| Audit events | No | No direct access | Relevant assigned-case audit subset | Restricted audit access |
| Translation catalogs | Public approved assets | Public approved assets | Approved operational content | Manage through controlled release process |

No row should rely on hiding a button in the UI. Authorization must be enforced at the API and database layers.

## 7. Neon Postgres and database security requirements

- Enable PostgreSQL Row Level Security on every table accessible through application-facing database roles.
- Grant only the minimum table privileges required; PostgreSQL grants control object reachability while RLS controls row access.
- Write policies by resource and operation, not one generic policy copied across all tables.
- Use explicit database roles and ownership/membership predicates. Do not assume Supabase-specific roles or helper functions such as `auth.uid()` exist in Neon.
- For updates, use both `USING` and `WITH CHECK`; ensure a corresponding SELECT policy exists where required.
- Never use user-editable profile or identity-provider metadata for authorization. Staff roles must be provisioned through a trusted administrative path, represented in server-verified claims or protected database records, and protected from client updates.
- Never expose service-role or secret keys in browser code, public environment variables or repository history.
- Treat views as security-sensitive: use `security_invoker` where supported and verify grants/RLS behavior.
- Prefer invoker-rights database functions. Any exceptional definer-rights function requires an isolated schema, explicit authorization checks, restricted execute grants and security review.
- Keep storage buckets private by default. Authorize object reads/writes by ownership, purpose and case assignment.
- Do not use public URLs for private report evidence.
- Keep message bodies, access tokens, identity documents and sensitive report details out of ordinary logs, analytics and crash telemetry.
- Add server-side rate limits for auth, discovery actions, messaging, uploads and reports.
- Test session revocation and account deletion behavior; deleting an auth identity alone must not be assumed to invalidate all existing access tokens immediately.
- Test RLS policies with separate least-privilege database roles and adversarial cross-user cases before any production data is introduced. Do not assume Supabase-specific advisors or dashboard checks are available.

## 8. Messaging and realtime design

- Persist each message before reporting it as sent.
- Realtime delivery is a notification mechanism, not the source of truth.
- Reconnect must fetch authorized persisted messages with stable pagination/cursors.
- Enforce membership, sender identity, active connection and block rules on every send and read path.
- Use idempotency keys or an equivalent deduplication mechanism for retry-safe sends.
- Define ordering semantics and conflict behavior before implementing offline composition.
- Do not cache private messages in the PWA service worker or browser-managed offline storage.
- No message translation in the MVP. If introduced later, make it opt-in, label translated output, preserve the original, and review third-party processing/privacy implications.

## 9. Global-ready application requirements

- Externalize all user-facing text into namespaced, versioned message catalogs.
- Use an ICU-compatible format for pluralization, interpolation and locale-specific grammar.
- Keep interface locale separate from preferred conversation languages.
- Preserve Unicode through database, API, search, notification and UI paths.
- Test mixed scripts, emoji, combining characters, text expansion and long names.
- Support RTL layout direction and bidirectional text where a locale requires it.
- Use locale-aware date/time/number formatting; store event timestamps in UTC.
- Avoid constructing sentences by concatenating translated fragments.
- Ensure missing locale bundles never disable block/report controls; use an approved fallback for critical safety text.
- Do not infer nationality, ethnicity or identity from language settings.

## 10. Test strategy and release gates

### Automated checks
- Static analysis, formatting, lint and TypeScript checks.
- Unit tests for mode rules, mutual-connection state transitions, block semantics and locale utilities.
- Integration tests for auth, ownership, conversation membership, report access and deletion workflows.
- RLS tests for both allowed and denied access, including cross-user ID substitution and role escalation attempts.
- Concurrency tests for duplicate likes/connections and message retries.
- Localization tests for missing keys, invalid parameters, plural forms, Unicode, RTL and fallback.
- Accessibility checks for keyboard, screen reader semantics, contrast, text resizing and focus order.
- Build and smoke tests on pull requests.

### Required negative security tests
- User A cannot read User B's private profile or messages by changing an identifier.
- Non-member cannot read or subscribe to a conversation.
- User cannot send as another account or message a blocked account.
- Client cannot grant itself moderator or administrator permissions.
- Moderator cannot search arbitrary private conversations outside assigned cases.
- Reporter identity and evidence are not exposed to the reported account.
- Deleted/suspended accounts cannot continue sensitive actions through stale sessions.
- Missing locale assets do not hide or disable safety actions.

### Release gates
1. **Architecture approval:** technical lead and product owner approve stack, data boundaries and authorization model.
2. **Environment gate:** development/staging/production separation, secrets, backups and access roles verified.
3. **Schema gate:** migrations reviewed; RLS and storage policies tested against a real local/staging environment.
4. **Vertical-slice gate:** account → profile → mode selection → discovery → mutual connection → free text message → block/report works end to end.
5. **Security gate:** negative authorization tests pass; no unresolved critical/high findings.
6. **Operational gate:** named safety owner, coverage, support and incident procedures are staffed and rehearsed.
7. **Pilot gate:** controlled invite-only approval with cohort size tied to actual support/moderation capacity.

## 11. Implementation sequence

1. Confirm complete repository tree, technical ownership and stack decision.
2. Create app skeleton, lockfile, environment templates and CI checks.
3. Establish local development and staging environments without production user data.
4. Implement authentication/session handling and account lifecycle.
5. Implement profile, mode preferences, locale preferences and language preferences.
6. Implement discovery and mutual connections with server-side invariants.
7. Implement messaging persistence and authorized realtime delivery.
8. Implement block/report and restricted moderation workflows before inviting users.
9. Add localization catalogs, RTL tests and critical safety-content review.
10. Conduct security, accessibility, performance, backup/restore and operational exercises.

Each step must ship as a small reviewable pull request with tests and evidence. Do not create production migrations or claim functionality until a real environment has verified it.

## 12. Open decisions before schema implementation

- Confirm frontend framework, deployment provider and supported device/browser baseline.
- Confirm Neon project region, authentication provider, data residency and cross-border processing requirements.
- Confirm which party owns cloud accounts, billing, secrets and recovery.
- Confirm age-assurance provider/approach and what minimal outcome metadata is stored.
- Confirm profile visibility model and exact mode-specific discovery rules.
- Confirm message retention, deletion exceptions and legal hold behavior.
- Confirm moderator role provisioning and case-assignment model.
- Confirm initial locale(s), localization library and translation review workflow.
- Confirm whether media uploads are needed in the first vertical slice and define their threat/retention model.
- Confirm backup objectives (RPO/RTO) appropriate to pilot scale and available budget.

**Approval rule:** unresolved decisions that materially affect privacy, access control, data residency or safety must be resolved before the relevant schema or feature is implemented.
