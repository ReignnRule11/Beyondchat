# BeyondChat MVP User Flows and Interaction Rules

**Status:** Draft for product and engineering review  
**Platform:** Mobile-first PWA  
**Pilot:** Lagos; Friendship and Companionship only  
**Not included:** Dating, public Communities launch, payments, coins, calls, livestreams, AI matchmaking.

## 1. Product model

BeyondChat is one integrated platform with one account and shared infrastructure. Users may opt into one or both available modes, but each mode has distinct intent, profile settings, discovery eligibility, and connection context.

A connection created in Friendship must remain a Friendship connection. It must never silently become Dating or Companionship. The user must explicitly opt into a mode before appearing in its discovery results.

## 2. Primary navigation

Proposed bottom navigation:
- Discover
- Connections
- Messages
- Profile

A visible mode selector is available from Discover and Profile. The active mode must be shown in the screen title and connection context. Do not imply that Dating or Communities are available in the pilot.

## 3. Flow A — account creation and onboarding

1. Visitor opens the PWA.
2. Product explains the adult-only pilot and current available modes.
3. User creates an account using the selected supported authentication method.
4. Server verifies the authenticated identity and creates or retrieves the account record.
5. User completes the age-assurance process selected by the safety review. A checkbox alone is not treated as sufficient assurance.
6. User reviews Terms, Privacy Notice, and required consent notices.
7. User creates a profile using minimum required fields.
8. User selects Friendship, Companionship, or both.
9. For each selected mode, user configures mode-specific intent and discovery preferences.
10. User sees a review screen explaining what is visible in each mode.
11. User confirms and enters Discover.

**Failure and recovery**
- If age assurance fails or is inconclusive, do not enable discovery; show a neutral support path.
- If required consent is not provided, do not activate the relevant processing.
- If profile setup is incomplete, preserve safe progress and return the user to the incomplete step.
- Do not expose private profile fields or exact location.

## 4. Flow B — mode selection and boundaries

1. User opens the mode selector.
2. UI displays only pilot modes: Friendship and Companionship.
3. User chooses a mode.
4. UI explains the mode's purpose and visibility.
5. User confirms activation or deactivation.
6. Server persists the mode setting and applies it to discovery eligibility.

Rules:
- Mode state is server-authoritative.
- Mode changes do not rewrite existing connection intent.
- Deactivating a mode removes the profile from future discovery in that mode but does not silently delete existing connections or messages.
- Existing connections retain the mode under which they were created.
- A user can separately leave or delete a connection.

## 5. Flow C — profile and preferences

1. User edits basic profile details.
2. User selects profile fields permitted for the active mode.
3. User sets broad location context or a manually selected area; exact coordinates and home address are not displayed.
4. User selects interests and preferred activities.
5. User reviews a preview for each active mode.
6. User saves changes.

Rules:
- Collect only data needed for the product.
- Do not make sensitive attributes mandatory without a clear, reviewed need.
- Explain profile visibility before publishing.
- Prevent cross-mode leakage of fields that a user has not enabled for that mode.

## 6. Flow D — discovery and connection

1. User enters Discover in a selected mode.
2. Server returns eligible profiles for that mode using server-side filtering and authorization.
3. User views a limited profile card with the mode clearly labelled.
4. User may express interest or pass.
5. A mutual interest creates a connection in that exact mode.
6. Both users receive a notification that a mutual connection exists.
7. The connection appears in Connections and a conversation becomes available.

Rules:
- Do not reveal whether a specific person passed on the user.
- Do not allow a blocked account to appear in discovery or initiate contact.
- Enforce rate limits and abuse controls on discovery actions.
- Do not expose precise location, private contact details, or internal moderation data.
- Discovery must not promise compatibility or outcomes.
- Do not fabricate profiles, activity, online status, or social proof.

## 7. Flow E — free messaging after mutual connection

1. User opens a mutual connection.
2. Conversation header displays the connection mode.
3. User sends a text message.
4. Server verifies authentication, conversation membership, connection status, block state, and applicable rate limits.
5. Message is persisted and delivered to the other participant.
6. Both users can report or block from the conversation.

Rules:
- Essential 1:1 messaging after mutual connection is free.
- No coins, pay-per-message, or hidden communication fees in the MVP.
- No unsolicited direct messaging before mutual connection.
- No AI pretending to be a human participant.
- Private message content must not be used for product analytics.
- Notifications should avoid exposing sensitive message content on lock screens by default.
- Do not cache private messages in the PWA offline cache.

## 8. Flow F — block and report

### Block
1. User selects Block from a profile, connection, or conversation.
2. UI explains the effect: stop contact and remove the blocked account from relevant discovery surfaces.
3. User confirms.
4. Server records the block and enforces it immediately across discovery and messaging.
5. UI confirms completion without disclosing private enforcement internals.

### Report
1. User selects Report.
2. User chooses a reason from a concise, non-leading list and may add optional context.
3. UI warns users not to include unnecessary sensitive information.
4. Server creates a report and returns a reference.
5. Report enters a restricted moderation queue.
6. A trained reviewer assesses it under documented procedures.
7. Serious or imminent safety concerns follow the escalation protocol.
8. Reporter receives an appropriate status update without disclosure of another user's private information.

Rules:
- Reporting must not require payment.
- A report is not an automatic finding of guilt.
- Moderation actions must be proportionate, documented, and reviewable.
- Permanent bans need a human review and an appeal path, except where temporary protective action is needed to manage immediate risk.
- Moderators must have least-privilege access; sensitive access is audited.

## 9. Flow G — account settings, export, and deletion

1. User opens Settings.
2. User can review consent and privacy information.
3. User can request an export of their account data.
4. User can request account deletion.
5. Server verifies the request and explains any lawful retention exceptions and expected processing period.
6. Deletion workflow removes or de-identifies data according to the approved retention schedule and applicable obligations.
7. User receives confirmation when the request is completed.

Rules:
- Do not promise instant erasure if backups, legal holds, or safety records require controlled retention.
- Retention exceptions must be documented and narrowly scoped.
- Deletion must not leave active sessions or access tokens usable beyond the approved revocation process.

## 10. Flow H — moderation operations

1. Authorized reviewer signs in to a restricted moderation workspace.
2. Server verifies the reviewer role and permitted scope.
3. Reviewer sees only assigned or otherwise authorized cases.
4. Reviewer records evidence-based assessment and action.
5. High-severity cases follow escalation procedures.
6. User-facing notifications disclose only appropriate information.
7. Reviewer actions and access to sensitive records are audit logged.
8. Appeals are assigned for review by an appropriately authorized person.

Moderation readiness is a launch gate, not a post-launch enhancement.

## 11. State and authorization invariants

Engineering must enforce these on the server, not only in UI:

- Every active discovery result belongs to the selected mode and a mode the target explicitly enabled.
- A connection has one immutable originating mode.
- A conversation is accessible only to its authorized members and authorized service processes.
- A blocked relationship overrides discovery, connection and messaging eligibility.
- Users cannot grant themselves moderator or administrator privileges through profile fields or user-editable metadata.
- Moderator access is role-checked, scoped, and audited.
- All sensitive writes validate ownership and allowed state transitions.
- Rate limits apply server-side.
- Private messages and sensitive profile data are excluded from analytics events and ordinary application logs.
- Account deletion and retention rules are applied consistently across primary data, derived data, and backups.

## 12. Screen inventory for low-fidelity wireframes

| Screen | Required states |
|---|---|
| Welcome / pilot notice | loading, available, unsupported region or closed pilot |
| Sign up / sign in | idle, submitting, error, success |
| Age assurance | pending, passed, failed, inconclusive, support |
| Consent review | required, optional, accepted, declined |
| Profile setup | empty, partial, validation error, complete |
| Mode selector | none selected, Friendship, Companionship, both |
| Mode preferences | empty, configured, validation error |
| Discover | loading, results, no results, offline, blocked |
| Profile detail | view, interest sent, passed, unavailable |
| Connections | empty, list, removed |
| Conversation | empty, active, sending, failed, blocked |
| Report | reason selection, submitted, error |
| Settings | privacy, export request, deletion request |
| Moderation queue | empty, assigned cases, restricted access, escalation |

## 13. Accessibility and low-bandwidth requirements

- Mobile-first layouts with readable type and touch targets.
- Keyboard and screen-reader accessible controls and form labels.
- Clear focus indicators and non-colour-only status communication.
- Optimized images, lazy loading, and minimal initial JavaScript.
- Graceful handling of intermittent connections and retryable actions.
- PWA offline support is limited to the static app shell and non-sensitive resources.
- Never cache private messages, authentication tokens, or sensitive profile data for offline use.

## 14. Acceptance criteria before implementation sign-off

- Founder and technical lead agree on the mode boundaries and user-visible language.
- Every screen has loading, empty, error, and relevant safety states.
- Every sensitive action has a server-side authorization rule.
- Threat model covers account takeover, enumeration, spam, harassment, impersonation, data leakage, and moderator misuse.
- Age assurance and moderation vendors/processes are evaluated before pilot.
- Privacy and retention decisions are documented.
- Core messaging has no payment dependency.
- A test plan covers cross-mode isolation, blocking, reporting, membership authorization, rate limits, and deletion.
- No unsupported safety or verification claims appear in product copy.

## 15. Open decisions

- Exact Lagos pilot cluster and service boundary.
- Age-assurance method, provider, cost, fallback and data-retention model.
- Authentication method and account recovery.
- Minimum profile fields and mode-specific preferences.
- Discovery ranking and anti-spam thresholds.
- Moderation coverage, escalation contacts, service hours and appeals ownership.
- Notification provider and privacy defaults.
- Data retention periods and deletion exceptions.
- Whether any premium offering is considered after pilot evidence.

No implementation should silently resolve these decisions by assumption.
