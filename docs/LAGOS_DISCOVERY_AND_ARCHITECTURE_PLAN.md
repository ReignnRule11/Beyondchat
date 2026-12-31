# BeyondChat — Lagos Discovery & Architecture Plan

**Status:** Working plan v0.1 — for founder and technical co-founder review  
**Date:** 31 December 2026  
**Product direction:** One integrated hybrid platform; distinct Friendship, Dating, Companionship and Communities modes  
**Pilot:** Lagos, Nigeria  
**Initial active modes:** Friendship and Companionship  
**Initial delivery:** Mobile-first PWA  
**Owners:** Justus — product discovery and product decisions; Maddie — technical feasibility and engineering design. Both founders participate in product and engineering decisions.

---

## 1. Purpose and decisions this plan must unlock

This plan converts the approved product direction into testable research and an architecture proposal. It does not claim that user demand, product-market fit, launch readiness or a delivery date has been established.

The next stage must answer:

1. Which adults in Lagos have the strongest unmet need for friendship, companionship or both?
2. What do users mean by each mode, and where do expectations overlap?
3. What safety, privacy and trust conditions are prerequisites for participation?
4. What is the smallest useful pilot that can create sufficient local discovery density without overwhelming moderation?
5. Can the integrated platform support mode separation without accidental exposure across intentions?
6. What can the founders build, operate and afford with their actual capacity?

**Non-negotiable product rules**
- One account and integrated platform; modes remain distinct in user intent, preferences, discovery eligibility and visibility.
- Friendship and Companionship only in the first pilot.
- Dating stays disabled until age assurance, moderation, reporting, escalation and support are implemented and tested.
- Communities are staged; no open posting until moderation ownership and capacity exist.
- Essential mutual messaging remains free. No coins, pay-per-message or paid access to safety controls.
- No fake users, fabricated engagement or AI pretending to be a human.
- No exact live location by default; collect the minimum data needed.
- No launch or safety claims unsupported by operational evidence.

## 2. Lagos user discovery

### 2.1 Research objectives

Validate the problem before committing to a build sequence. Specifically:
- Understand how people currently make new friends or find companionship.
- Identify moments when existing options fail or feel unsafe, confusing, expensive or emotionally draining.
- Learn the distinction users make between friendship and companionship.
- Test whether a single platform with separate modes feels clear or confusing.
- Understand acceptable profile information, discovery controls and safety expectations.
- Identify the language users use naturally; do not impose internal product terminology.

### 2.2 Proposed participant recruitment

**Research target:** 20–30 adult interviews as an initial qualitative discovery round. This is a target, not completed research or a statistically representative sample.

Recruit across varied adult life contexts and social networks in Lagos. Include:
- Adults primarily interested in platonic friendship.
- Adults interested in conversation or companionship without an assumed romantic outcome.
- Adults open to both, but who want separate intent controls.
- People who have stopped using social or dating apps, as well as current users.
- A mix of genders and adult age ranges, without collecting sensitive attributes unless necessary and explicitly consented to.

Recruit through personal networks, alumni/professional groups, hobby communities and trusted local community contacts. Avoid recruiting only close friends or only one social circle. Do not scrape contact lists, buy personal data or add people to a waitlist without consent.

**Recruitment copy must disclose:** this is product research for a proposed service; there is no promise of launch, matches, relationships or compensation unless explicitly approved. Participation is voluntary and participants may skip questions or stop.

### 2.3 Interview guide (30–40 minutes)

Start with informed consent and explain that the interview is about experiences, not a sales pitch. Do not ask participants to reveal intimate details or identify other people.

1. Tell me about the last time you wanted to meet someone new as a friend or for conversation.
2. What did you do, and what happened?
3. What was useful about the experience?
4. What felt frustrating, unclear, costly or uncomfortable?
5. How do you distinguish making a friend from finding companionship?
6. Are there situations where you would want both? What should remain separate?
7. What would make you trust a new person enough to start a conversation?
8. What information should a profile show, and what should remain private?
9. What should happen before two people can message each other?
10. Which safety controls would you expect to find immediately?
11. What would make you stop using a connection platform?
12. If essential messaging after mutual connection had no coin charge, would that change your willingness to try it? Why or why not?
13. What would you need to understand before joining a small Lagos pilot?
14. What concerns would prevent you from joining?

Avoid leading questions such as “Wouldn't free messaging be better?” Ask for examples and recent behaviour rather than relying only on hypothetical enthusiasm.

### 2.4 Concept test

After the experience questions, show a short, neutral concept description:

> BeyondChat is one platform where adults can choose Friendship or Companionship as separate connection intentions. People control which mode they appear in, connect by mutual interest and can message mutual connections without buying coins. The first pilot is planned for Lagos and will be invite-only.

Ask:
- What do you think the product does?
- What feels unclear or potentially misleading?
- Would you consider joining a research waitlist? Why or why not?
- Which mode would you choose first, if either?
- What would you need to see before trusting the platform?

Do not imply that a working service exists. A research waitlist must have a privacy notice, clear consent and a way to withdraw.

### 2.5 Research recording and synthesis

With explicit permission, take notes or record audio. If recording is declined, take notes only. Store research records with restricted access and a defined deletion date. Remove names and contact details from synthesis notes; do not put private interview content into public repository files.

Use a structured synthesis table:

| Field | What to record |
|---|---|
| Participant code | Non-identifying code (e.g. LAG-01) |
| Relevant mode | Friendship / Companionship / both / neither |
| Recent behaviour | What they actually did, not just what they say they might do |
| Pain point | Specific friction and context |
| Trust requirement | What would increase or reduce confidence |
| Current workaround | Apps, communities, events or personal networks |
| Concept comprehension | What they understood or misunderstood |
| Willingness to try | Evidence and reservations |
| Severity / frequency | Participant's own description, not invented scoring |
| Follow-up | Open question or prototype test to validate |

Synthesis should report patterns, counterexamples and uncertainty. Do not convert a small qualitative sample into market-size claims or percentages presented as representative.

### 2.6 Research decision gates

Proceed to prototype validation only when:
- A recurring problem is supported by multiple independent interviews.
- The team can articulate a clear distinction between Friendship and Companionship using participant language.
- Users understand that modes are separate and visibility is controlled.
- Key safety and privacy expectations are documented.
- The founders agree which assumptions remain unresolved.

If the distinction is not clear to participants, revise the mode model before building discovery logic.

## 3. Pilot design — controlled, not broad launch

### 3.1 Pilot cohort principles

Do not set a public launch date or fixed cohort number before research and moderation capacity assessment. Start with a small, invite-only adult cohort and add people in batches.

Recruitment should create enough eligible supply within the selected launch cluster and each active mode. A large waitlist is not success if users cannot find relevant people.

Before invitations:
- Confirm the first geographic cluster based on interview and partner access, not assumption.
- Define who can invite participants and how invite links are controlled.
- Verify that onboarding, profile, intent selection, discovery, mutual connection, messaging, block/report and moderation workflows work end to end.
- Name the safety owner and define actual coverage hours and escalation route.
- Set thresholds for pausing invitations when moderation or support capacity is exceeded.
- Test account deletion and incident response.

### 3.2 Pilot metrics

Measure:
- Invitation acceptance and onboarding completion.
- Profile completion and mode selection.
- Eligible profiles available per mode and cluster.
- Discovery-to-mutual-connection conversion.
- Mutual connection to two-way conversation.
- Repeat meaningful interaction, using metadata only.
- User-reported relevance and clarity of intent.
- Block/report rates, report acknowledgement and triage times, repeat abuse and support load.
- D7 retention by cohort and mode.

Do not treat a low report count as proof of safety. Track whether users understand and trust reporting.

**Candidate North Star:** Weekly Meaningful Connections (WMC), as defined in the PRD. The qualifying event needs user validation and privacy review before implementation.

### 3.3 Pause criteria

Pause new invitations or disable an affected feature/mode if:
- A critical access-control or privacy vulnerability is found.
- A severe safety incident cannot be contained under the operating plan.
- High-priority reports exceed the team's ability to triage within its stated service level.
- Age-assurance controls are bypassed or fail in a way that exposes minors to an adult connection mode.
- Core block/report or moderation tooling is unavailable.
- Infrastructure or support failures make users' data or safety controls unreliable.

The team must document who can pause a mode, who can restore it and what evidence is required.

## 4. Integrated hybrid architecture — proposal for review

### 4.1 Product architecture

Use one platform and account system with distinct mode-specific experiences:

- **Shared platform foundation:** account, authentication, core profile identity, settings, consent records, safety controls, connections, messaging infrastructure, notifications and operational audit.
- **Mode configuration:** each mode has separate opt-in state, profile presentation, preferences, eligibility and visibility.
- **Discovery:** every query must be scoped to the selected mode and enforce the viewer's and candidate's current settings, blocks, eligibility and safety restrictions.
- **Connections:** store the mode or context in which a mutual connection was created. Do not silently reinterpret a Friendship connection as Dating or Companionship.
- **Messaging:** shared secure messaging infrastructure; conversation access is based on explicit membership and connection permissions, not merely on being logged in.
- **Communities:** separate domain and moderation controls, enabled later when operational readiness is proven.
- **Dating:** a separately gated mode, not merely a renamed Friendship filter. It must remain inaccessible until its additional age-assurance and safety controls pass review.

### 4.2 Logical component view

```text
Mobile-first PWA
  ├── Account & onboarding
  ├── Mode selector
  │     ├── Friendship
  │     ├── Companionship
  │     ├── Dating (feature-gated)
  │     └── Communities (staged)
  ├── Profile & preferences
  ├── Discovery & mutual connection
  ├── Messages
  └── Safety & settings
          |
Application/API boundary
  ├── Authentication and session validation
  ├── Mode eligibility and discovery rules
  ├── Connection and messaging authorization
  ├── Rate limits and abuse controls
  ├── Reports and moderation workflows
  └── Privacy, deletion and audit operations
          |
Data layer
  ├── Accounts and profiles
  ├── Mode settings and preferences
  ├── Discovery actions and connections
  ├── Conversations and messages
  ├── Reports and moderation cases
  ├── Consent and policy versions
  └── Security and operational audit events
```

This is a logical boundary diagram, not a final deployment topology or database schema.

### 4.3 Proposed technology direction

The existing PRD proposes Next.js + TypeScript, a PWA, Supabase PostgreSQL/Auth and Vercel. Keep this as a candidate stack, not a final commitment, until Maddie reviews:
- Current platform and library versions.
- Authentication and session architecture.
- RLS and server-side authorization model.
- Realtime messaging cost and scaling assumptions.
- File/media storage and abuse reporting evidence handling.
- Deployment, backup, restore and monitoring costs.
- Data residency, privacy and regulatory considerations.
- Low-bandwidth Android performance.

Prefer a modular monolith over premature microservices. Use server-side authorization for every sensitive operation. Do not expose privileged keys in browser code. Enable and test RLS for every exposed table; test denied access as rigorously as allowed access. Do not use user-editable profile metadata as an authorization source.

Before any Supabase implementation, verify the current Supabase changelog and documentation. No schema, migration or Supabase project should be created as part of this planning document.

### 4.4 Core domain boundaries

Candidate entities (not a committed schema):
- Account and authentication identity.
- Profile and profile media.
- Mode enrollment, mode-specific profile fields and preferences.
- Discovery action.
- Connection, including originating mode and status.
- Conversation and conversation membership.
- Message and delivery metadata.
- Block.
- Report, moderation case and moderation action.
- Consent and policy version.
- Audit event.
- Notification preference and delivery record.

Important invariants:
1. A user can only edit their own profile and mode settings.
2. A mode opt-in does not automatically enable another mode.
3. Discovery returns only candidates eligible in the selected mode.
4. Blocks override discovery and messaging permissions.
5. Conversation reads and writes require verified membership.
6. A moderator's access is scoped, role-based and audited.
7. Private messages are not used for growth analytics; use minimal event metadata.
8. Deletion and retention behaviour is explicit, legally reviewed and testable.

### 4.5 Security and privacy review checklist

Before implementation approval:
- Threat model for account takeover, impersonation, scraping, spam, harassment, IDOR/BOLA and moderator abuse.
- Authentication, recovery, session revocation and rate-limit design.
- RLS policies for SELECT, INSERT, UPDATE and DELETE; test cross-user access attempts.
- Server-side validation of mode eligibility and connection state.
- Private media storage and signed access where needed.
- Secure report evidence access and retention.
- Audit logs for moderator and privileged actions.
- Data minimisation, retention schedule, deletion workflow and backup deletion limitations.
- No sensitive content in analytics, logs or error traces.
- No private message caching in service worker or shared caches.
- Accessibility and low-bandwidth testing on supported Android devices.

## 5. Work split and joint decisions

| Work item | Primary owner | Joint review |
|---|---|---|
| Interview guide and participant recruitment | Justus | Maddie |
| Interviews and synthesis | Justus | Maddie |
| Product flows and mode definitions | Justus | Maddie |
| Architecture and stack feasibility | Maddie | Justus |
| Threat model and access-control design | Maddie | Both founders |
| Safety operations and moderation plan | Joint | Both founders |
| Pilot cohort and pause thresholds | Joint | Both founders |
| Cost and delivery estimate | Maddie | Justus |
| MVP scope and release gate | Joint | Both founders |

These are proposed working responsibilities, not a legal founder agreement or a substitute for mutually agreed founder terms.

## 6. Deliverables for the next founder review

1. Interview guide and consent wording approved.
2. Recruitment sources and initial outreach plan.
3. Research tracker with non-identifying participant codes.
4. Interview findings and prioritised problem statements.
5. Low-fidelity mobile flows for mode selection, profile, discovery, connection, messaging and safety.
6. Technical architecture decision record from Maddie.
7. Threat model and safety operations draft.
8. Cost estimate for development, hosting, moderation and support.
9. Pilot readiness checklist with named owners and measurable gates.

## 7. Open decisions — do not assume

- Exact Lagos launch cluster.
- Target adult age bands and participant diversity goals.
- Pilot invitation cap and batch size.
- Recruitment partners and any incentives.
- Final definition and boundary between Friendship and Companionship.
- Whether a shared base profile needs mode-specific fields or separate profile presentations.
- Age-assurance provider/process and legal review.
- Moderation coverage, response targets and escalation contacts.
- Final stack, architecture, database schema and infrastructure budget.
- Native app timing.
- Commercial model after the free pilot.

**Change control:** Update this plan only when new research, technical evidence, safety review or explicit founder decisions justify a change. Mark hypotheses as hypotheses and never report planned work as completed.
