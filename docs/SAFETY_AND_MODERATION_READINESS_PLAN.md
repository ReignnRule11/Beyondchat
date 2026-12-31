# BeyondChat Safety and Moderation Readiness Plan

**Status:** Draft operating framework; requires founder approval, legal/privacy review, and operational testing before any pilot.  
**Pilot scope:** Lagos, adults 18+, Friendship and Companionship only.  
**Important:** This document does not claim that a moderation team, emergency response service, age-assurance vendor, or support coverage is currently in place.

## 1. Purpose and launch principle

Safety is a release gate. BeyondChat must not open an invite-only pilot until it can prevent, receive, assess, escalate, document, and learn from foreseeable abuse reports within its actual operating capacity.

Never promise that users are completely safe, that every profile is verified, or that every harmful interaction can be prevented. Describe specific controls accurately and avoid guarantees.

## 2. Threat model

| Threat | Example | Preventive controls | Detection / response |
|---|---|---|---|
| Impersonation | Pretending to be another person | Account controls, clear profile rules, abuse friction | Report, evidence review, proportionate restriction |
| Financial scam | Requests for money, investments, gift cards, or account access | Safety education; no payments or wallets in MVP; rate limits | Report, preserve necessary evidence, restrict and escalate |
| Harassment | Repeated unwanted contact or abuse | Mutual connection before messaging, block, rate limits | Block/report, case triage, sanctions |
| Sexual coercion / exploitation | Pressure, threats, non-consensual content | Adults-only gate, mode boundaries, prohibited-conduct policy | High-severity queue, protective action, specialist escalation |
| Stalking / doxxing | Sharing private details or tracking someone | No exact location display, data minimization, block | Restrict content/account, privacy incident process |
| Spam / automation | Bulk likes, repetitive messages, fake engagement | Server-side rate limits and abuse signals | Throttling plus human review |
| Account takeover | Attacker gains account control | Secure authentication, session controls, recovery safeguards | Revoke sessions, secure account, notify affected user |
| Moderator misuse | Staff access private data without a case need | Least privilege, case-scoped access, audit logs | Access review, revoke access, investigate |
| Data exposure | Private messages or profiles become public | RLS, server-side authorization, private storage, no sensitive caching | Containment, impact assessment, required notifications |
| Underage access | Minor bypasses onboarding | Age-assurance design, reporting path, restricted discovery | Restrict access; follow safeguarding and legal escalation |

Revisit this threat model after research, architecture review, security testing, and serious incidents.

## 3. Draft prohibited-conduct policy

The Terms and Community Standards should prohibit:
- Threats, harassment, stalking, intimidation, and repeated unwanted contact.
- Impersonation, deceptive identity claims, and fraudulent representations.
- Requests for money, financial credentials, account access, or suspicious transfers intended to exploit another member.
- Sexual coercion, exploitation, blackmail, or non-consensual intimate content.
- Sharing another person's private information without permission.
- Hate-based abuse or targeted threats.
- Spam, bulk solicitation, manipulation of discovery, and automated fake engagement.
- Attempts to evade blocks, suspensions, age restrictions, or moderation.
- Use by anyone below the minimum permitted age.

The final policy requires legal review, plain-language user testing, and clear examples. A report is an allegation, not a confirmed finding.

## 4. Reporting and blocking

### Block
- Confirmation explains that contact will stop and the blocked account will be excluded from relevant discovery.
- Enforcement occurs server-side immediately after acceptance.
- The blocked person is not notified who blocked them.
- Existing conversations no longer permit new messages between the parties.
- A block cannot be reversed by the other user.
- Repeated account creation to evade blocks is a moderation signal.

### Report
- Reporting is free and available from profiles, connections, and conversations.
- Collect a reason and optional context; do not demand unnecessary sensitive details.
- Provide a report reference and realistic expectation that review takes time.
- Preserve only evidence needed for review under an approved retention policy.
- Do not reveal another user's private enforcement details to the reporter.
- Provide an appeal route for significant account restrictions without exposing reporters.

## 5. Severity and triage framework

These are proposed categories. Response targets must be set only after staffing, training, escalation partners, and coverage hours are known.

| Level | Examples | Initial handling |
|---|---|---|
| Critical | Credible imminent threat, suspected child exploitation, credible self-harm emergency, active exposure of highly sensitive data | Immediate protective restriction where appropriate; notify designated senior responder; follow documented emergency/legal escalation |
| High | Sexual coercion, extortion, stalking, credible threats, suspected fraud with ongoing harm | Prioritize review; prevent further contact; preserve relevant evidence; escalate to trained reviewer |
| Medium | Harassment, impersonation, repeated unwanted solicitation, block evasion | Review context and patterns; apply proportionate action |
| Low | Spam, profile quality issue, non-urgent policy concern | Routine queue; consider warning or friction |

Do not publish response-time promises until a staffed rota has been tested. Internal targets must be measurable and match actual coverage.

## 6. Case workflow

1. **Intake:** accept report and assign a case identifier.
2. **Triage:** classify severity using documented criteria. Automated signals may prioritize but must not make irreversible high-impact decisions alone.
3. **Containment:** restrict contact or discovery where necessary while review is pending.
4. **Review:** trained reviewer examines relevant context, policy, and available evidence.
5. **Decision:** record findings, rationale, policy clause, action, and reviewer.
6. **Escalation:** transfer critical or specialist cases to the designated senior owner and approved external channels where appropriate.
7. **Notification:** communicate only information that can safely and lawfully be shared.
8. **Appeal:** provide a route for eligible users to challenge significant sanctions.
9. **Closure:** record outcome, retention basis, and follow-up.
10. **Learning:** review patterns without exposing private message content to general analytics.

## 7. Enforcement framework

Depending on severity, context, repeat behaviour, and risk:
- No action, with rationale recorded.
- Safety guidance or warning.
- Temporary feature restriction.
- Temporary account suspension.
- Permanent account removal after human review.
- Immediate temporary protective restriction pending review for credible urgent risk.

Do not use a rigid strike count as the sole decision rule. Severe conduct may justify immediate action; ambiguous or low-severity cases require context and proportionality. Permanent bans require human review and an appeal mechanism, except urgent temporary protective measures while review is pending.

## 8. Moderator roles and access

Name actual people for these roles before pilot. One person may hold multiple roles only if conflicts and capacity are addressed.

| Role | Responsibility | Access boundary |
|---|---|---|
| Safety owner | Own policy, readiness, escalation and periodic review | Operational oversight; sensitive access only when required |
| Case reviewer | Triage and decide assigned cases | Assigned case data only |
| Senior reviewer | Critical cases, appeals and complex decisions | Elevated, logged access for defined purpose |
| Technical incident lead | Contain vulnerabilities and preserve system evidence | Infrastructure/security logs; message content only when strictly necessary and authorized |
| Privacy / legal adviser | Advise on data handling, disclosure and legal obligations | Only information needed for advice |

Requirements:
- No shared moderator accounts; strong authentication and least-privilege roles.
- Case-scoped access where technically feasible.
- Every access to sensitive records and every moderation action is audit logged.
- Periodic access review and immediate revocation when a role ends.
- Reviewer training on evidence handling, impartiality, privacy, escalation, and wellbeing.
- No moderator may use platform data for personal contact or unrelated purposes.

## 9. Evidence, privacy and retention

- Collect the minimum data needed to assess a report.
- Do not ask users to upload identity documents into general report forms.
- Restrict report attachments and case notes to authorized reviewers.
- Keep message content out of routine product analytics and ordinary application logs.
- Define retention periods by data category and purpose before pilot; do not invent a universal period.
- Document legal holds and safety-related deletion exceptions.
- Maintain auditable deletion and access-revocation processes.
- Review privacy notices, consent, processor contracts, cross-border transfers, and breach procedures with qualified Nigerian privacy counsel before collecting pilot data.

## 10. Age assurance and underage reports

- Do not rely solely on a self-declared date of birth or checkbox without a documented risk assessment.
- Evaluate age-assurance options for accuracy, accessibility, cost, privacy, data minimization, false rejection, and appeal.
- Do not retain identity documents or biometric data unless a reviewed, necessary, proportionate process explicitly requires it.
- If a credible report indicates a user may be underage, restrict discovery and contact while a trained reviewer assesses the case.
- Do not ask the reporter or suspected minor to investigate, confront, or provide unnecessary sensitive details.
- Establish a legally reviewed safeguarding and escalation procedure before launch.
- Dating remains unavailable in the pilot and must not be enabled before a separate readiness review.

## 11. User-facing safety education

Provide concise guidance before discovery and from every conversation:
- Do not send money, gift cards, crypto, passwords, one-time codes, or financial account details to someone you have just met.
- Keep early conversations on-platform.
- Be cautious of urgency, secrecy, investment promises, and requests to move to private channels immediately.
- Do not share home/work addresses or live location with people you do not know.
- If meeting offline, choose a public place, arrange independent transport, and tell someone you trust.
- Stop contact and use block/report if a person pressures or threatens you.
- In an immediate emergency, contact appropriate local emergency services; BeyondChat is not an emergency-response service.

These are general precautions, not a guarantee of safety.

## 12. Incident response

Maintain a documented incident channel and named on-call owner before pilot.

For suspected platform or data incidents:
1. Record time detected, reporter, affected systems, and initial scope.
2. Contain the issue without destroying relevant evidence.
3. Disable vulnerable functionality or revoke compromised credentials where necessary.
4. Preserve relevant logs with access controls and integrity safeguards.
5. Assess affected data, users, duration, exploitability, and ongoing risk.
6. Involve privacy/legal adviser to determine notification and reporting obligations.
7. Communicate accurately; do not speculate or conceal material facts.
8. Restore only after remediation and verification.
9. Complete a blameless post-incident review with corrective actions and owners.

For urgent user-safety incidents, prioritize immediate protection, trained human review, and legally reviewed escalation. Do not imply the app can dispatch emergency assistance.

## 13. Pilot operating capacity and pause criteria

Before approving a cohort, document:
- Named safety owner and backup.
- Named reviewers and actual coverage hours.
- Escalation contact and backup.
- Expected report volume and review-capacity assumptions.
- Tested block/report workflow and audit trail.
- Age-assurance fallback and appeal route.
- Incident communications owner.
- Reviewer training completion.
- Data retention and deletion procedure.

Pause new registrations or discovery if:
- Block or report fails or becomes unavailable.
- A critical privacy or authorization defect is found.
- A credible critical incident cannot be handled by the available trained team.
- Review backlog exceeds approved capacity.
- Age assurance is bypassed or cannot be completed reliably.
- Moderator access is compromised or cannot be audited.
- The team cannot provide the support and escalation represented to users.

Define quantitative backlog thresholds and response targets only after an operating model is approved. Reopening requires documented remediation and owner sign-off.

## 14. Safety metrics

Track operational metadata, not message content:
- Reports by category and severity.
- Time to initial triage and resolution.
- Open-case backlog and oldest case age.
- Repeat reports by account, with safeguards against treating reports alone as proof.
- Block completion and block-evasion signals.
- Appeal volume, overturn rate, and reasons.
- Moderator access exceptions and audit-log coverage.
- Safety-related account restrictions.
- Incidents and time to containment.

A rise in reports may indicate more abuse, better reporting access, or both. Do not optimize by suppressing reports or discouraging users from reporting.

## 15. Pre-pilot sign-off checklist

No pilot approval until every applicable item has an owner and evidence.

- [ ] Community Standards and enforcement policy reviewed and published.
- [ ] Age-assurance method, failure handling, appeal, and retention approved.
- [ ] Block and report tested end-to-end, including cross-device and API paths.
- [ ] Server-side rate limits and block enforcement tested.
- [ ] Moderation workspace access controls and audit logging tested.
- [ ] Severity definitions, case workflow, escalation and appeals documented.
- [ ] Named safety owner, reviewer rota, and backup confirmed.
- [ ] Reviewer training completed.
- [ ] Incident response and privacy breach procedure rehearsed.
- [ ] Privacy notice, consent, processor arrangements, and retention schedule reviewed.
- [ ] Account deletion and evidence-retention exceptions tested.
- [ ] User safety education reviewed for clarity and accessibility.
- [ ] Support coverage and response expectations accurately communicated.
- [ ] Pause and restart authority assigned.

## 16. Decisions requiring founder approval

- Who is the accountable safety owner and backup?
- What coverage hours can the team reliably staff?
- What is the maximum pilot cohort supported by that capacity?
- Which age-assurance approach meets privacy, cost, accessibility, and risk requirements?
- Which reports require external specialist or legal escalation?
- What are the approved internal triage targets and backlog pause thresholds?
- What retention periods apply to messages, reports, case notes, audit events, and backups?
- Who owns appeals and who independently reviews permanent bans?

Until these are answered and tested, BeyondChat is not ready for a live pilot.
