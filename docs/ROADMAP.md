# ClinStep roadmap and acceptance criteria

**Current stage:** Skill-centred student-preview MVP under implementation. Six seeded learning paths remain concept-level material, not a clinically approved curriculum collection.

## Phase 0 — Public learning prototype

- [x] Public access without account creation
- [x] Responsive home feed, search and programme filters
- [x] Six source-linked concept-level learning paths
- [x] Browser-local lesson progress, saved paths and profile
- [x] Clinical safety boundary and governance documentation
- [x] Quality workflow for typecheck, lint, production build and Playwright
- [x] Main build-blocking duplicate state declaration corrected on main
- [x] Production deployment SHA verified against main
- [x] Skill-centred content model extracted from the page component
- [x] Governance metadata and honest preview status model added
- [x] Four-state per-skill progress model added
- [x] Procedure and preparation surface added without inventing unreviewed clinical steps
- [x] Scenario / sequence / spot-the-error practice formats added for the SBAR proof of concept
- [x] Assessment outcomes mapped; no safety-critical classification inferred
- [x] Skill Passport added without credential or competence claims
- [x] Dedicated clinical concern report preparation route added
- [ ] Confirm CI passes for the feature branch
- [ ] Real Android device and slow/interrupted connection testing
- [ ] Keyboard, screen-reader and WCAG 2.2 AA manual audit
- [ ] Confirm mobile image delivery and performance budget

**Acceptance:** Core learner route works on supported devices, no preview content appears clinically approved, no assessment implies hands-on competence, and quality checks pass.

## Phase 1 — Validate one curriculum-aligned Skill

1. Select one institution, programme, year and course unit.
2. Obtain current curriculum outcomes, skills-lab checklist and institutional guidance with permission.
3. Recruit a qualified educator to author or review the Skill.
4. Select a low-risk, well-scoped learning objective.
5. Map every lesson, scenario, sequence and question to the approved learning outcomes.
6. Record source edition, author, reviewer qualification, approval date, version and next review date.
7. Test with 5–8 students on their own Android phones using `docs/STUDENT_PILOT_GUIDE.md`.
8. Record usability, comprehension, mobile performance and content-fit findings.
9. Correct the highest-impact problems and repeat the test.

**Acceptance:** Educator approves the stated content scope; learners can complete the route without coaching; no patient data is collected; product makes no claim of competence or certification.

## Phase 2 — Small approved collection

Target 3–5 fully reviewed Skills, not dozens of shallow pages. Candidate topics must be selected with the educator and programme.

**Acceptance:** Each Skill passes clinical and assessment review; sources/review dates are visible; unapproved material cannot be mistaken for approved instruction; search, progress and mobile controls work.

## Phase 3 — Low-connectivity and accessibility

- Deliberate offline caching for approved text content.
- Downloadable text Skills and video transcripts/captions where permitted.
- Optimized image delivery and interrupted-session recovery.
- WCAG 2.2 AA audit.
- Optional reminders only if students request them.

Do not claim offline support until tested in airplane mode and with interrupted connections.

## Phase 4 — Educator workflow

Only when the approved content collection justifies it: secure educator accounts, role-based author/reviewer/publisher permissions, draft/review/approve/publish workflow, version history, audit trail, review reminders and direct clinical report intake/takedown process. This phase requires backend, privacy and security review.

## Phase 5 — Institutional pilot

Pilot with one institution or cohort. Measure discovery-to-start, completion of the full learning loop, practice use, assessment completion, return usage, educator content alignment and content issue response. Validate student versus institution payer, procurement, budget and support expectations.

## Release gates

Do not publish a procedure as approved teaching content if the source is missing or outdated, programme/level is unclear, qualified review is missing, assessment criteria are invented, copyright is unresolved or a safety concern is open. Digital completion must never imply psychomotor skill or clinical competence.

## Technical quality gates

Typecheck, lint, production build and browser tests pass. No blocking errors on core learner flows. Test 360px and 390px mobile layouts. Search empty state and clear work. Progress survives refresh and can be reset. Keyboard focus is visible. No secrets or patient-identifiable data. Verify the exact production deployment before sharing it as the current release.
