# ClinStep roadmap and acceptance criteria

**Current stage:** Skill-centred, open-access student preview with six source-linked foundation Skills. It is not a clinically approved curriculum collection.

## Phase 0 — Student learning foundation

- [x] Public access without mandatory account creation
- [x] Programme, Discipline and Skill model
- [x] Six preview Skill records and source attribution
- [x] Programme/discipline/level discovery and lesson-text search
- [x] Forthcoming programmes labelled without implying content coverage
- [x] Separate Learn, optional Prepare, Rehearse and Check modes
- [x] Scenario, sequence and spot-the-error practice proof of concept
- [x] Outcome-mapped knowledge checks without pass/competence claims
- [x] Per-Skill activity history and Learning record (not a credential)
- [x] Private per-Skill study notes with local create/read/update/delete
- [x] Clinical concern report preparation without false server-submission claims
- [x] Existing progress records remain readable
- [ ] Confirm final feature-branch CI is green
- [ ] Real Android and low/interrupted-network testing
- [ ] Keyboard, screen-reader and WCAG 2.2 AA audit
- [ ] Mobile performance/image budget verification

**Acceptance:** Typecheck, lint, build and Playwright pass; notebook CRUD survives reload; unsupported programmes remain clearly marked; no preview material appears clinically approved.

## Phase 1 — Validate one curriculum-aligned Skill

1. Select one institution, programme, year and course unit.
2. Obtain the current curriculum outcomes, official skills-lab guide and relevant institutional guidance with permission.
3. Recruit a qualified educator to author or review the Skill.
4. Select one low-risk, well-scoped learning outcome.
5. Map lessons, procedure steps, scenarios and questions to approved sources and outcomes.
6. Record reviewer qualification, version, date, source edition and next-review date.
7. Test with 5–8 students on their own Android devices.
8. Observe completion, confusion, search success, practice use and whether the student understands the safety boundary.
9. Correct high-impact problems and repeat the test.

## Phase 2 — Small approved collection

Target 3–5 fully reviewed Skills, not hundreds of shallow pages. Select topics with the educator and programme. Content must have a reviewer, source register, assessment review and release history.

## Phase 3 — Low-connectivity and accessibility

- Text-first offline packs for approved content.
- Captions/transcripts where permitted.
- Optimized image delivery and session recovery.
- WCAG 2.2 AA audit.
- Real-device testing on 360px and 390px Android viewports and interrupted networks.

Do not claim offline support until it is actually tested in airplane mode and with interrupted connections.

## Phase 4 — Educator workflow

Only when validated content requires it: secure educator accounts, role-based author/reviewer/publisher permissions, draft/review/approve/publish workflow, version history, audit trail, review reminders, direct clinical concern intake and takedown. Requires backend, privacy and security review.

## Phase 5 — Institutional pilot

Pilot with one institution/cohort. Measure discovery-to-start, full learning-loop completion, practice attempts, outcomes revisited, educator content alignment, content issue response, return usage and whether students/educators need cross-device sync. Validate payer, procurement, support and governance.

## Long-term platform direction (discovery, not committed scope)

ClinStep's strategic opportunity is a clinical capability platform connecting education to supervised practice and workforce development. Proposed future domains: Learn, Simulate, Portfolio, Assess, Practice (placements/supervision), Workforce and Evidence (content/framework governance). The current student preview must not imply that these institutional functions already exist.

- [ ] Interview students, educators, placement coordinators, preceptors, institutional leaders and workforce managers to identify the highest-cost workflow.
- [ ] Validate one institutional pilot partner and one narrow workflow before selecting a backend or building portals.
- [ ] Define a provenance-first evidence model that separates learning, knowledge checks, simulation, observed performance and external credentials.
- [ ] Complete privacy, security, data protection and Kenya Digital Health regulatory classification before processing health data or connecting to care systems.
- [ ] Prototype one institution workflow and measure educator time, evidence completeness, assessor agreement, task completion and willingness to pay.
- [ ] Expand into placement and workforce operations only after the pilot demonstrates value and governance readiness.

See `docs/PLATFORM_VISION.md` for the product strategy, architecture domains, research evidence, market hypotheses and validation plan.

## Release gates

Do not publish a procedure as approved teaching if programme/level is unclear, source is missing/outdated, qualified review is missing, assessment rules are invented, copyright is unresolved or a safety concern is open. Digital completion does not imply psychomotor skill or clinical competence.

## Technical quality gates

Typecheck, lint, production build and browser tests pass. Search and empty states work. Notes persist and support CRUD. Progress survives refresh and can be reset. Keyboard focus is visible. No patient data or secrets. Verify the exact production deployment SHA before sharing a release as live.


## 3 December 2026 — assessment and simulation quality

- [x] Guided one-question-at-a-time knowledge check with explicit answer checking.
- [x] Add learner confidence reflection after a knowledge check and retain it as a clearly labelled self-rating in the local Learning record.
- [x] Add a suggested spaced-review queue using latest knowledge-check score and optional self-rated confidence; label it as a study aid, not a competence judgement.
- [x] Explicit check action before scenario and spot-the-error attempts are recorded.
- [x] Add mobile assessment navigation and progress context.
- [x] Document current INACSL simulation standards, WHO simulation guidance and NBME item-writing principles.
- [x] Update browser tests for the guided learning flow.
- [x] Confirm CI is green, including browser tests (17/17 Playwright tests passed on the current platform-strategy branch commit `f7a6e6e` on 3 December 2026).
- [x] Verify learner confidence reflection persists through a full page reload and remains labelled as self-reported.
- [ ] Validate assessment items with a qualified reviewer and intended-level learners.
- [ ] Add item metadata, blueprint validation and outcome coverage reporting.
- [ ] Add a reusable scenario briefing, decision, feedback and reflection model.

**Release rule:** no arbitrary pass thresholds, invented critical-fail rules or clinical competence claims. Knowledge checks and digital rehearsal remain formative unless a programme has explicitly approved a defined assessment use.


## Phase 0.5 — Simulation Studio foundation

- [x] Add a dedicated Simulation Studio entry in desktop and mobile navigation.
- [x] Build one deterministic, fictional communication scenario with a prebrief, three decision points, objective-linked feedback and a planned debrief.
- [x] Keep simulation history in browser-local storage and label it as formative practice, not a credential.
- [x] Add a read-only Faculty Studio concept preview showing scenario metadata and review gates.
- [x] Document the proposed LLM interaction boundary and future model safety architecture.
- [ ] Have a qualified educator review the scenario, objectives, branches and feedback before describing it as approved teaching.
- [ ] Test the simulation with intended learners on Android devices and constrained connections.
- [ ] Validate clarity, debrief usefulness and learning transfer before expanding the scenario library.
- [ ] Add voice or live LLM dialogue only after deterministic scenario behaviour and safety tests are established.

**Release rule:** the current scenario is a product and interaction prototype. It is not clinically reviewed, does not guide patient care, and does not assess competence.
