# ClinStep roadmap and acceptance criteria

**Current stage:** Public student-preview prototype with six seeded learning paths. Not a clinically approved curriculum collection.

## Phase 0 — Public learning prototype

- [x] Public access without account creation
- [x] Responsive course-led home feed, search and subject browsing
- [x] Six guided learning paths with source attribution
- [x] Learn → Practise → Assess learner route
- [x] Video resources load only after the learner presses Play
- [x] Fictional scenario practice with explanatory feedback
- [x] Knowledge checks with saved results
- [x] Browser-local lesson progress and saved courses
- [x] Reset local learning data
- [x] Clinical safety boundaries and content governance documentation
- [x] Investor/pilot brief and student pilot guide
- [x] Automated Playwright learner-flow tests added to CI
- [ ] Confirm latest CI run is green
- [ ] Verify latest production deployment against the current main commit
- [ ] Test on real Android phones and slow/interrupted connections
- [ ] Keyboard and screen-reader accessibility audit

## Phase 1 — Validate one curriculum-aligned learning path

1. Select one institution, programme, year and course unit.
2. Obtain current curriculum outcomes, skills-lab checklist and institutional guidance with permission.
3. Recruit a qualified nursing educator to author or review the module.
4. Select a low-risk, well-scoped learning objective.
5. Map each lesson, scenario and question to the approved learning outcomes.
6. Record source edition, author, reviewer qualification, approval date and next review date.
7. Test with 5–8 students on their own Android phones using docs/STUDENT_PILOT_GUIDE.md.
8. Record usability, comprehension, mobile performance and content-fit findings.
9. Correct the highest-impact problems and repeat the test.

**Acceptance:** the educator approves the content for its stated scope; learners can complete the route without coaching; no patient data is collected; the product makes no claim of clinical competence or certification.

## Phase 2 — Small approved collection

Target 3–5 fully reviewed modules, not dozens of shallow pages. Candidate areas must be selected with the educator and programme. Potential topics include communication and handover, patient identification, infection-prevention foundations and vital-sign concepts.

**Acceptance:** each module passes clinical and assessment review; sources and review dates are visible; unapproved content cannot be mistaken for approved instruction; search, progress and mobile controls work.

## Phase 3 — Low-connectivity and accessibility

- Deliberate offline caching for approved text content.
- Downloadable text modules and video transcripts/captions where permitted.
- Optimized image delivery and interrupted-session recovery.
- WCAG 2.2 AA audit.
- Optional reminders only if students request them.

Do not claim offline support until the feature has been tested in airplane mode and with interrupted connections.

## Phase 4 — Educator workflow

Only when the approved content collection justifies it: secure educator accounts, role-based author/reviewer/publisher permissions, draft/review/approve/publish workflow, version history, audit trail, review reminders and takedown process. This phase requires backend, privacy and security review.

## Phase 5 — Institutional pilot

Pilot with one institution or cohort. Measure activation, course start, lesson completion, scenario use, assessment completion, 7/30-day return and educator content alignment. Validate student versus institution payer, procurement, budget and support expectations.

## Release gates

Do not publish a procedure as approved teaching content if the source is missing or outdated, programme/level is unclear, qualified review is missing, assessment criteria are invented, copyright is unresolved or a safety concern is open. Digital completion must never imply psychomotor skill or clinical competence.

## Technical quality gates

Typecheck, lint, production build and browser tests pass. No blocking errors on core learner flows. Test 360px and 390px mobile layouts. Search empty state and clear work. Progress survives refresh and can be reset. Keyboard focus is visible. No secrets or patient-identifiable data. Verify the exact production deployment before sharing it as the current release.
