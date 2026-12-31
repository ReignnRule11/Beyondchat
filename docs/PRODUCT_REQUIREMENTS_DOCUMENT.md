# BeyondChat — Product Requirements Document

**Document status:** Working PRD v0.1 — founder and user validation required  
**Last updated:** 31 December 2026  
**Product:** BeyondChat (working name; trademark, domain and app-store clearance not completed)  
**Product owner:** Justus Okoro, Founder & Product Lead  
**Technical lead:** Maddie, proposed Technical Co-Founder & Development Lead; appointment subject to mutual agreement  
**Initial delivery form:** Mobile-first Progressive Web App (PWA)  
**Confirmed first pilot market:** Lagos, Nigeria  
**Target date:** 31 January 2027 is a provisional planning target, not a committed launch date

---

## 1. Executive summary

BeyondChat is a proposed adult social connection platform that brings friendship, dating, companionship and interest-based communities into one coherent product. People choose what kind of connection they are open to, control how discoverable they are, and communicate with people who have mutually connected with them.

The product is motivated in part by the founder's personal experience with coin-based social apps: spending on in-app currency without feeling that the experience delivered meaningful connection. This is a founder insight and problem hypothesis, not a claim that every competitor or user has the same experience.

**Product thesis:** Social connection products should earn trust by making intentions clear, communication fair, safety actionable and monetisation transparent.

BeyondChat will not charge coins for essential one-to-one messaging after a mutual connection. That principle is a product constraint, not proof by itself of product-market fit. Existing competitors already offer free messaging in some matched or limited contexts, so differentiation must come from the complete experience: clear connection intent, user control, credible authenticity signals, responsible safety operations and fair economics.

## 2. Problem statement and hypotheses

### 2.1 Problem to investigate

Adults looking for social connection may experience one or more of the following:
- Unclear intentions: friendship, dating and casual conversation can be mixed together.
- Low confidence in profile authenticity and the identity of people they meet.
- Unwanted attention, spam, harassment or scams.
- Frustration with paywalls, virtual currencies or unclear pricing.
- Discovery that produces matches but not worthwhile conversations.
- Fragmented experiences across dating apps, friendship apps and interest communities.

These are research hypotheses. The team must validate which problems are frequent, painful and underserved in the initial market before treating them as established market facts.

### 2.2 Core hypotheses

| ID | Hypothesis | How to test |
|---|---|---|
| H1 | Users value choosing a clear connection intention before discovery. | Interviews, prototype tests, intent selection and discovery behaviour. |
| H2 | Users are more willing to start conversations when essential messaging has no coin toll. | Concept tests and controlled onboarding experiments; do not imply this alone guarantees retention. |
| H3 | Visible, understandable safety controls increase confidence. | Usability tests, safety comprehension and post-session feedback. |
| H4 | A concentrated local community creates more useful discovery than a broad, thin global launch. | Measure eligible profiles and mutual connections by city and intent. |
| H5 | Users will invite others if the experience produces respectful, relevant connections. | Cohort-based referral and invite conversion. |

## 3. Product vision, principles and non-goals

### Vision
Make meaningful human connection more accessible, safer and fairer.

### Product principles
1. Essential messaging between mutually connected users remains free.
2. No fake users, fabricated engagement or bots pretending to be people.
3. No hidden communication charges, manipulative coin mechanics or artificial urgency.
4. Paid features, if introduced, must be optional, clearly priced and genuinely useful.
5. Consent, privacy, age assurance and safety are core product requirements.
6. Users control their connection intentions, visibility and discovery preferences.
7. AI must not impersonate a human, manufacture romantic engagement or send messages as a user without explicit control and disclosure.
8. Measure connection quality and safety, not simply time spent or message volume.
9. Do not launch a feature unless its moderation, support and operational ownership are ready.

### Non-goals for the first release
- Competing with mass-market messaging platforms as a general-purpose messenger.
- Livestreaming, public video rooms or creator monetisation.
- Voice/video calling.
- Cryptocurrency, tokens or blockchain.
- Paid coins, message credits or paid access to essential mutual messaging.
- AI matchmaking or AI-generated human personas.
- Complex advertising infrastructure.
- Global simultaneous launch.
- Claims of verified identity unless a defined verification process has actually been completed.

## 4. Target users and initial market

### Primary audience
Adults aged 18+ who want to build one or more of the following:
- Platonic friendships.
- Romantic relationships.
- Conversation and companionship.
- Interest-based social relationships.

### Confirmed first pilot market
Lagos, Nigeria is the founder-approved first pilot market. The specific neighbourhood or launch cluster, adult audience composition, cohort size and recruitment channels remain subject to user research and operational feasibility.

Do not market globally until the team can support moderation, user support, legal compliance and reliable product operations in each market entered.

### Personas to validate
- **Intentional connector:** Wants a clear friendship or dating experience, not ambiguous attention.
- **New-to-city / socially expanding adult:** Wants local friendships and shared activities.
- **Conversation seeker:** Wants companionship without pressure to make the interaction romantic.
- **Interest-group participant:** Wants to meet people through shared interests and activities.

Personas are research constructs, not claims about measured user segments.

## 5. Product model and information architecture

BeyondChat uses a **hybrid integrated architecture**: one product, one account and shared platform foundations, with distinct connection modes and mode-specific preferences, discovery rules and visibility controls. It is not four separate apps.

The four connection modes are:

1. **Friendship:** Platonic relationships and shared interests.
2. **Dating:** Romantic intentions, preferences and mutual interest.
3. **Companionship:** Conversation and shared experiences without presuming romance.
4. **Communities:** Interest-based groups, activities and social participation.

A user may enable more than one mode, but must be able to set distinct preferences and visibility per mode. A person seeking friendship must not automatically be presented as seeking dating. The interface should make mode selection and switching clear without fragmenting the account, connections, safety controls or core messaging experience.

**Release sequencing:** the long-term product architecture accommodates all four modes. The first Lagos pilot activates Friendship and Companionship only. Dating remains unavailable until age assurance, reporting, moderation, escalation and support operations are ready and tested. Communities are staged, beginning with a limited surface only when moderation ownership and capacity are established.

### Core navigation proposal
- Home / Discover
- Connections
- Messages
- Communities (limited MVP surface; full community tools may follow)
- Profile
- Settings, privacy and safety

Navigation and mode switching must be validated in mobile usability tests.

## 6. MVP scope

The MVP is a mobile-first PWA for a controlled, invite-led Lagos pilot, not a full global social network. The product architecture is integrated, while the initial release activates only Friendship and Companionship. PWA-first is the delivery decision; native applications are not part of the initial release.

### P0 — required for a safe pilot
**Identity and account**
- Sign-up, sign-in, sign-out and account recovery.
- Adult-only onboarding with a documented age-assurance approach appropriate to the pilot's risk and legal requirements.
- Secure session handling.
- Terms, privacy notice, community standards and consent records.
- Account deactivation and deletion request workflow.

**Profile**
- Display name or chosen name, biography, profile photo and selected interests.
- Connection intentions and per-mode preferences.
- Basic profile visibility controls.
- Location at an appropriately coarse level; do not expose precise live location by default.
- Edit, preview and remove profile content.

**Discovery and connection**
- Discover eligible profiles using declared intent, interests and user-selected preferences.
- Exclude blocked users and enforce each user's visibility settings.
- Express interest or pass.
- Create a connection only when the product's mutual-interest rule is satisfied.
- Prevent direct messaging before a permitted mutual connection, except for explicitly designed and safety-reviewed community interactions.

**Messaging**
- One-to-one text messaging for permitted mutual connections.
- Essential messaging has no coin or per-message charge.
- Conversation list, message history, send status and basic abuse controls.
- Block and report available from the profile and conversation.
- Server-side authorisation on every read and write.

**Trust and safety**
- Block user.
- Report profile and message/conversation.
- Defined report categories and evidence handling.
- Rate limits and anti-spam controls.
- Admin moderation queue with role-based access and audit trail.
- Clear acknowledgement and escalation process for safety reports.
- Human review and appeal process for permanent account bans, except where urgent legal or safety action requires immediate temporary restriction.
- Safety and support owner, operating hours and escalation contacts established before pilot invitations.

**Operations**
- Basic product analytics with data minimisation.
- Error monitoring and uptime monitoring.
- Backup and recovery plan for critical data.
- Production smoke tests and incident response runbook.
- A way for users to contact support.

### P1 — only if P0 is stable and capacity permits
- Lightweight interest communities: discover/join a group, group description, group owner/moderator, member list and basic text discussion.
- Notifications with user controls.
- Profile authenticity signals based on clearly explained checks.
- More refined preference filters.
- User feedback on connection quality.

### Explicitly deferred
- Voice and video calls.
- Livestreaming and public broadcasting.
- Payments, subscriptions and creator payouts.
- Coins, gifts or pay-per-message.
- AI recommendations beyond simple transparent rules.
- Public posts/feed and complex group moderation.
- Geolocation tracking or exact-distance display.
- Government-ID collection unless a documented legal/risk assessment shows it is necessary and an approved provider/process is selected.

The founders must not silently move P1 or deferred items into P0 without revisiting schedule, safety and cost.

## 7. Key user journeys

### Journey A — Join and establish intent
1. User opens the PWA.
2. User sees the product purpose, age requirement and key safety/pricing principles.
3. User creates an account and completes the selected age-assurance process.
4. User accepts the applicable terms and privacy notice.
5. User creates a profile and chooses one or more connection modes.
6. User configures discovery and visibility preferences.
7. User sees a short safety orientation before discovery.

**Success:** A user can complete onboarding without confusion about mode, visibility, messaging costs or safety controls.

### Journey B — Discover and connect
1. User selects a mode.
2. System displays only eligible profiles within the selected mode and preferences.
3. User can view profile details and authenticity signals with their meaning explained.
4. User expresses interest or passes.
5. A connection is created only when mutual-interest conditions are met.
6. Both users receive a clear connection notification.

**Success:** Discovery respects intent, preferences, blocks and privacy settings.

### Journey C — Message safely
1. User opens a mutual connection.
2. User sends a text message.
3. The recipient receives the message through the authorised conversation channel.
4. Both users can block or report at any time.
5. Messages are not gated by coins or per-message payments.

**Success:** Only authorised conversation members can access messages; abuse controls work; essential messaging remains free.

### Journey D — Report or block
1. User selects report or block from a profile or conversation.
2. User chooses a reason and may add relevant context.
3. The system records the report securely and confirms receipt.
4. Blocking immediately prevents further contact and removes discovery visibility as specified.
5. A moderator reviews the report under a documented priority process.
6. User receives an appropriate status update where safe and lawful.

**Success:** Users can protect themselves without navigating an obscure support process.

## 8. Functional requirements

| ID | Requirement | Priority | Acceptance evidence |
|---|---|---|---|
| FR-01 | Secure account registration and authentication | P0 | Positive and negative auth tests; recovery tested. |
| FR-02 | Adult-only onboarding and age-assurance controls | P0 | Documented risk assessment and tested flow. |
| FR-03 | Create, edit and delete profile | P0 | Authorised CRUD tests and mobile usability test. |
| FR-04 | Set connection modes and separate preferences | P0 | Mode-specific preference and visibility tests. |
| FR-05 | Discover only eligible profiles | P0 | Filtering, privacy and block-exclusion tests. |
| FR-06 | Mutual connection workflow | P0 | Both directions and duplicate/race-condition tests. |
| FR-07 | Free mutual one-to-one text messaging | P0 | No payment dependency; membership and access-control tests. |
| FR-08 | Block and report users | P0 | End-to-end tests including immediate contact prevention. |
| FR-09 | Moderator queue and audit events | P0 | Role-based access and action audit tests. |
| FR-10 | Account deletion request | P0 | Documented workflow and verified data-handling behaviour. |
| FR-11 | Lightweight interest groups | P1 | Membership and moderation tests if included. |
| FR-12 | User notifications | P1 | Permission and preference tests if included. |

## 9. Non-functional requirements

### Security and access control
- Enforce authorisation on the server; never trust client-only checks.
- Enable and test Row Level Security on every exposed database table.
- Users can access only their own private profile data and conversations in which they are authorised members.
- Use least privilege for staff and moderator roles.
- Never expose service-role keys or privileged secrets in browser bundles or source control.
- Validate inputs on server boundaries.
- Rate-limit authentication, discovery actions, messaging and reporting endpoints.
- Keep audit logs for privileged actions without unnecessarily logging message content.
- Test both permitted and denied access paths, including cross-user ID substitution.

### Privacy
- Collect only data needed for defined product purposes.
- Do not expose exact location by default.
- Define retention and deletion rules for profiles, messages, reports and moderation records.
- Do not use private messages for model training without a lawful basis, clear disclosure and appropriate user choice.
- Restrict moderator access and log access to sensitive records.
- Do not cache private messages, authentication material or sensitive profile data in the PWA service worker.

### Performance and resilience
- Mobile-first, low-bandwidth-aware pages and assets.
- Graceful behaviour on intermittent connections.
- Clear loading, empty, offline and error states.
- No claim of offline messaging unless delivery and conflict behaviour are implemented and tested.
- Establish measurable performance budgets after baseline device testing.

### Accessibility
- Keyboard and screen-reader usable controls.
- Sufficient contrast and readable type.
- Form labels, focus states and accessible error messages.
- Do not rely on colour alone to convey status.

## 10. Trust, safety and moderation operating model

A product feature is not a safety programme. Before a pilot:
- Name a person accountable for safety operations and coverage.
- Define report severity levels, response targets and escalation routes.
- Establish procedures for suspected scams, impersonation, harassment, threats, sexual exploitation and underage accounts.
- Define evidence access, retention and lawful disclosure processes.
- Create moderator training and a decision log.
- Provide users with clear rules and an appeal channel.
- Establish procedures for urgent reports and law-enforcement requests with legal review.
- Do not launch open community posting until group moderation capacity is available.

Age assurance must be risk-based and privacy-conscious. A checkbox alone may be insufficient for higher-risk use cases. Avoid collecting or retaining identity documents unless necessary and legally reviewed; consider a specialist provider if appropriate.

## 11. Data domains — conceptual, not final schema

- accounts and authentication identities
- profiles and profile media
- age-assurance status and minimal assessment metadata
- connection modes, interests and preferences
- discovery actions and connection records
- conversations, conversation membership and messages
- communities and membership (if P1 is enabled)
- reports, moderation cases and moderation actions
- notification preferences and delivery records
- consent and policy-version records
- audit events

The final schema, retention rules and access model require a threat model and technical design review before migrations are written.

## 12. Analytics and success metrics

### North Star — Weekly Meaningful Connections (WMC)
Count distinct mutual connection pairs that complete a qualifying meaningful interaction within a rolling seven-day period. Define the qualifying event before implementation. Do not inspect message content to calculate it; use privacy-preserving event metadata.

A candidate qualifying interaction is a mutual connection in which both people participate in a conversation on at least two separate days within seven days. Validate this definition with users and safety/privacy review before adopting it.

### Supporting metrics
- Activation: proportion of eligible sign-ups completing a usable profile and selecting intent.
- Time to first relevant discovery.
- First mutual connection rate.
- Connection-to-conversation conversion.
- Two-way conversation rate.
- D7 and D30 retention by acquisition cohort and intent mode.
- User-reported connection relevance and quality.
- Block/report rate, repeat-abuse rate and report acknowledgement/resolution time.
- Onboarding and discovery drop-off.
- PWA performance and crash/error rate.

### Guardrails
- No growth target overrides safety thresholds.
- Monitor suspicious account creation, spam and harassment.
- Track user complaints about unclear pricing or misleading profiles.
- Avoid maximising raw message volume or time-on-app as the primary objective.
- Suppress or delay growth if moderation capacity is exceeded.

## 13. Monetisation constraints

The MVP will not include paid coins or pay-per-message.

Potential future revenue experiments, only after user value and trust are validated:
- Optional profile customisation or convenience features.
- Paid community memberships where benefits and moderation are clear.
- Events and ticketing.
- Carefully disclosed commercial partnerships.
- Optional premium discovery controls that do not undermine fair access or safety.

Never charge for blocking, reporting, privacy controls, account deletion or essential mutual messaging. Any subscription must have clear pricing, renewal and cancellation terms.

## 14. Technical direction — proposal for review

Initial proposal:
- Next.js and TypeScript.
- Responsive PWA.
- Neon Postgres as the database; authentication provider selected separately after technical review. Evaluate Neon Auth/Better Auth and alternatives rather than assuming database hosting includes the required identity and session controls.
- Server-side application logic and authorisation.
- Vercel or another host selected after cost, region, reliability and data-processing review.
- GitHub, protected main branch, feature branches and pull requests.
- CI for linting, type checks, tests and production build.
- Version-controlled database migrations and RLS tests.

Neon Postgres is the founder-selected database direction. The remaining architecture—including authentication, realtime delivery, file storage, deployment host, data region, connection strategy and operational cost—requires technical-lead review before implementation.

## 15. Delivery approach and gates

The 31 January 2027 date is provisional. Use these gates rather than treating the date as a guarantee:

1. **Discovery and feasibility:** validate user problem, initial segment, MVP and moderation capacity.
2. **Foundation:** repository, app scaffold, environments, CI, database design and security model.
3. **Core experience:** onboarding, profiles, intents, discovery and mutual connections.
4. **Messaging and safety:** free mutual messaging, block/report, moderation workflow and audit.
5. **Pilot readiness:** RLS and security tests, mobile usability, privacy review, support process, incident response and cost review.
6. **Controlled release:** invite-only cohort with monitoring and a documented rollback plan.

A release gate fails if there is an unresolved critical/high security issue, no accountable safety owner, broken access control, no working report/block flow, or no viable support/escalation process.

## 16. Open decisions and owners

| Decision | Proposed owner | Status |
|---|---|---|
| Confirm first pilot city and audience | Justus + Maddie | Open |
| Validate core user problem with interviews | Justus | Open |
| Confirm P0/P1 scope against capacity | Both | Open |
| Technical architecture and hosting review | Maddie, with Justus participating | Open |
| Age-assurance and legal review | Both + qualified advisers | Open |
| Safety operations owner and coverage | Both | Open |
| Define WMC event without message-content inspection | Both | Open |
| Confirm launch date after estimation | Both | Open |
| Confirm product name/domain clearance | Justus | Open |

## 17. Definition of Done

A feature is complete only when:
- Acceptance criteria are demonstrated.
- Relevant automated tests pass.
- Access-control negative tests pass where applicable.
- Mobile and accessibility behaviour is reviewed.
- Error and empty states are handled.
- Documentation is updated.
- No unresolved critical/high security issue remains.
- Code is reviewed and merged through the agreed workflow.
- Production behaviour is verified before it is described as released.

## 18. Research references

These sources inform the initial market and safety hypotheses; they do not replace primary research with BeyondChat users.

- Match Group, 2025 Annual Report: describes Tinder's freemium model and free communication after a match, alongside paid feature tiers. https://www.sec.gov/Archives/edgar/data/891103/000089110326000068/matchgroup2025annualreport.pdf
- Bumble Inc., 2025 Annual Report: describes freemium monetisation, paid subscriptions and in-app purchases. https://s202.q4cdn.com/372973788/files/doc_downloads/2026/04/Bumble-Inc-Annual-Report-2025.pdf
- Online Dating and Discovery Association, User Safety & Protection guidance: reporting, moderation, fraudulent-profile detection and underage-user vigilance. https://theodda.org/for-industry/standards-and-guidance/user-safety-protection/
- KPMG / Orange Group, Nigeria Smartphone Study 2025: smartphone app and social/communication usage context in Nigeria. https://assets.kpmg.com/content/dam/kpmgsites/ng/pdf/2026/09/Nigeria%20Smartphone%20Study%20-%20Orange%20Group%20and%20KPMG.pdf

---

**Change control:** This is a working PRD. Product scope, legal assumptions, dates, architecture and launch markets must be revised when user research, engineering estimates or safety review produce new evidence.


## 19. Founder-approved launch direction — 31 December 2026

The founders have confirmed the following initial decisions:
- **First pilot market:** Lagos, Nigeria.
- **Initial product wedge:** Friendship and companionship.
- **Dating:** Deferred until age assurance, reporting, moderation, escalation and support operations are ready and tested.
- **Launch model:** Controlled, invite-only pilot; expansion depends on evidence of meaningful connections and operational readiness.

These decisions replace the corresponding open hypotheses in Sections 4, 6, 15 and 16. The specific neighbourhood, recruitment channels, cohort size and release date remain to be validated.