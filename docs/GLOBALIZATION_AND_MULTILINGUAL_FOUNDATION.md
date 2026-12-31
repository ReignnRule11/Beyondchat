# BeyondChat Globalization and Multilingual Product Foundation

**Status:** Proposed product and architecture requirements; subject to founder and technical review.  
**Product scope:** One integrated platform with Friendship, Dating, Companionship and Communities modes.  
**Pilot:** Lagos, Nigeria; initial active modes remain Friendship and Companionship. Dating and Communities remain gated by their existing safety and moderation readiness requirements.

## 1. Product principle

BeyondChat is intended for a global audience. Global readiness must be built into product foundations rather than treated as a later translation project. The Lagos pilot is the first learning market, not a permanent geographic or language limitation.

The platform remains one product, one account and shared core infrastructure. Localization must not fragment accounts, connections, safety standards or core product behavior by country.

## 2. Internationalization and localization

Use internationalization (i18n) in the application architecture and localization (l10n) for each supported locale.

Requirements:
- No user-facing text embedded directly in application logic or UI components; use keyed message catalogs.
- Use locale-aware formatting for dates, times, calendars, numbers, decimal separators, currencies, units and plural rules.
- Store timestamps in UTC and render in the user's selected or device-supported time zone with clear controls.
- Store language preferences separately from country, residence, nationality and location. Language must never be inferred as a proxy for identity.
- Support locale fallback when a translation is unavailable, without silently changing the user's selected language.
- Keep translation keys stable, namespaced, documented and covered by automated checks for missing or unused entries.
- Support Unicode end-to-end, including emoji, diacritics, non-Latin scripts and combined characters.
- Design layouts for text expansion, variable line length, font fallback and accessibility.
- Support right-to-left (RTL) layout direction for languages such as Arabic and Hebrew, including mirrored navigation where appropriate, bidirectional text handling, icons that should not be mirrored, and mixed-script names/messages.
- Avoid concatenating translated fragments to form sentences; use parameterized, translator-contextualized messages.
- Provide language selection during onboarding and in settings. Allow users to change it at any time.
- Distinguish interface language, preferred conversation languages, and languages a user is comfortable using. These are different data points and must have separate controls.
- Do not translate user-generated messages automatically without clear disclosure and user control.

## 3. Initial language strategy

The Lagos pilot should validate language needs instead of assuming them. English is the initial default interface language for the pilot, with language preferences captured during research and onboarding. Nigerian Pidgin, Yoruba, Igbo and Hausa are candidate early localization priorities, subject to user research, translation quality and moderation readiness.

The global language roadmap should be demand-led. Candidate language families for later expansion may include French, Arabic, Portuguese, Spanish and other languages selected using verified market research. This list is not a launch commitment.

Before enabling a locale:
1. A qualified human translator or reviewer validates all critical interface, consent, privacy, reporting, blocking and safety content.
2. A second reviewer checks high-risk content and terminology.
3. Product QA tests layouts, input, search, notifications, accessibility and RTL behavior where relevant.
4. Safety operations confirm they can understand and handle reports in that language, or provide a clearly disclosed escalation path.
5. Support materials and user-facing limitations are available in that language.
6. Translation versioning and rollback are tested.

Machine translation may assist internal drafting, but must not be the sole approval mechanism for safety-critical, legal, consent or policy text. Do not claim a language is fully supported until the end-to-end experience and support path are ready.

## 4. Language-aware discovery and connection

- Users may select one or more preferred conversation languages and indicate proficiency or comfort using a simple, user-understandable scale.
- Discovery may use language compatibility as an explicit preference or filter, never as a hidden proxy for ethnicity, nationality or location.
- Users must understand when language preferences affect discovery.
- A user's selected connection mode remains explicit and separate from language preference.
- Do not automatically translate or rewrite profiles, bios or messages in a way that changes meaning without user review.
- Do not rank users based on inferred language, accent, ethnicity or nationality.
- Language preferences must be editable, optional where possible, and respected by mode-specific visibility settings.

## 5. Messaging and translation safeguards

MVP messaging remains free after a mutual connection; multilingual capability must not introduce coins, per-message fees or hidden translation charges.

For the initial release:
- Users can identify the languages they are comfortable using.
- Messages are stored and delivered as authored, preserving Unicode.
- The interface must correctly render mixed scripts, emoji and long text.
- Do not promise real-time translation in the MVP.
- If translation is introduced later, make it opt-in, label translated text, allow viewing the original, and provide a way to report translation errors or abuse.
- Never use translation as a reason to inspect private conversations for analytics or train models on them.
- Any third-party translation provider requires a privacy, security, data residency, retention and contractual review before integration.

## 6. Data model implications

These are logical requirements, not a finalized database schema:
- Account/profile settings should include an interface locale preference.
- A separate user-language preference relation should support multiple languages, proficiency/comfort, and whether the language is preferred for conversation.
- Locale catalogs and translation versions should be maintained as application assets or a controlled localization service, not as user-editable profile data.
- Reports and moderation cases should record the language needed for handling, where supplied or necessary, with access controls.
- Do not collect nationality, ethnicity or precise location merely to implement language support.
- Avoid storing redundant locale-derived values when they can be formatted safely at presentation time.
- All language preference data remains subject to access controls, export and deletion policies.

Any database implementation must preserve existing security principles: row-level security on exposed tables, server-side authorization, least privilege, auditability for moderator access, and no sensitive content in logs or analytics.

## 7. Global privacy, safety and operational readiness

A global product must not assume one country's legal, cultural or operational requirements apply everywhere.

Before opening a new country or language:
- Review applicable privacy, consumer, online safety, age assurance, intermediary/platform, accessibility and payment requirements with qualified local counsel.
- Map what personal data is collected, why, where it is processed, which vendors receive it, retention periods and cross-border transfers.
- Provide understandable privacy notices, terms, consent and account controls in supported languages.
- Define local reporting and escalation pathways; do not imply emergency services or local support exist unless verified.
- Ensure moderation coverage matches the languages enabled. If the team cannot safely review reports in a language, do not enable that locale for the pilot.
- Review cultural context without weakening consistent protections against harassment, coercion, fraud, exploitation and abuse.
- Keep age assurance and mode eligibility requirements consistent with the product's safety gates; localization must not bypass them.
- Make account export, deletion and appeal processes usable in supported languages.

## 8. Accessibility and low-bandwidth requirements

- Follow WCAG 2.2 AA as the target for supported web experiences, subject to testing.
- Ensure screen-reader labels, focus order, keyboard access, contrast and text resizing work across locales.
- Avoid text embedded in images.
- Keep translation bundles efficient and load only the required locale where feasible.
- Cache only public, non-sensitive application assets. Never cache private messages, sensitive profiles, authentication tokens or private moderation records in the PWA.
- Provide clear behavior when a locale bundle cannot load; do not block safety actions such as report or block.

## 9. Release phases and acceptance criteria

### Phase A — Global-ready foundations (before MVP implementation)
- Select an i18n library and establish message-catalog conventions.
- Define locale and language preference semantics.
- Confirm Unicode, RTL and locale-aware formatting support.
- Add automated checks for missing keys, invalid message parameters and unsupported locale fallbacks.
- Keep all critical user-facing copy externalized from components.

### Phase B — Lagos pilot
- Launch with the approved interface locale(s) only.
- Capture optional preferred conversation languages.
- Validate demand for Nigerian language support through interviews and pilot feedback.
- Translate critical safety and support content only when qualified review and moderation coverage are ready.
- Do not advertise unsupported languages.

### Phase C — Additional locales and markets
- Prioritize languages using evidence of user demand, market opportunity, translation quality and safety-operational capacity.
- Complete legal/privacy review and language-specific moderation readiness before market activation.
- Test locale-specific onboarding, discovery, messaging, notifications, support and account lifecycle end to end.

A locale is ready only when:
- All critical strings are translated and reviewed.
- No missing-key fallback appears in critical flows.
- Date/time/number formatting and pluralization pass locale tests.
- RTL and mixed-script rendering pass where applicable.
- Accessibility checks pass.
- Report/block flows and support escalation are usable in that language.
- Moderation and support coverage are confirmed.
- Privacy and legal review is documented for the target market.

## 10. Decisions still open

- Which i18n library best fits the selected frontend stack and bundle constraints?
- Which locales are required for the first Lagos pilot based on discovery evidence?
- Which Nigerian languages should be prioritized first after the pilot?
- What translation vendor or human review process will be used?
- What languages can the initial safety and support team reliably handle?
- Which countries and regulatory regimes are next in the expansion sequence?
- Will any future translation feature use an external provider, on-device model or no automated translation at all?

These decisions must be recorded before implementation or market launch. This document does not claim that translations, vendors, legal reviews, moderation coverage or global market operations are already in place.

## 11. Definition of done for this foundation

- Product and technical teams agree on the separation of interface locale and conversation-language preferences.
- The architecture supports Unicode, locale formatting and RTL without restructuring core product flows.
- All UI copy is externalized into translation catalogs.
- Critical safety flows remain accessible regardless of locale loading failures.
- The data model and analytics do not infer sensitive identity attributes from language.
- A locale cannot be enabled without translation QA, safety coverage and market readiness sign-off.
