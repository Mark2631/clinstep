# ClinStep Roadmap and Acceptance Criteria

## Phase 0 — Foundation
- [x] Public-facing application shell and open access
- [x] Overview, Explore, My learning and About views
- [x] Searchable four-path catalogue and Learn → Practise → Assess loop
- [x] Embedded videos from original publishers
- [x] Fictional scenario practice with feedback
- [x] Saved assessment scores and saved courses
- [x] Browser-local lesson resume and course progress
- [x] Browser-local progress
- [x] Clinical review states and safety boundary
- [x] Product, R&D, architecture and governance documentation
- [ ] Git-connected Vercel deployment (manual public deployment is available; automatic Git deployment remains unconfigured)
- [ ] Remote build, lint and type checks
- [ ] Real-device Android and slow-network QA
- [ ] Android/slow-network testing
- [ ] Accessibility audit

## Phase 1 — Validate the first real module

A six-path student preview is now seeded for usability testing. It is not yet a clinically approved curriculum collection. Use `docs/PILOT_GUIDE.md` for the student test script. The two new concept routes are based on WHO/CDC sources; they still require local educator review before being described as approved course content.



The current public demo has four guided learning paths for product demonstration. None should be represented as institution-approved clinical procedure content until the review gates below are met.
1. Select one nursing programme, institution, year and course unit.
2. Obtain current approved curriculum, procedure manual and skills-lab/OSCE materials with permission.
3. Recruit a qualified nursing educator.
4. Choose a low-risk, well-scoped learning objective.
5. Map objectives, sources, scope and assessment.
6. Build the module and obtain clinical/assessment approval.
7. Test with 5–8 students on Android.
8. Record comprehension, time-to-complete, confusion and errors.

Acceptance: every objective traces to an approved source; reviewer/date are recorded; one content version powers all stages; students complete the loop; no certification claim; all controls work on mobile and keyboard.

## Phase 2 — Small approved collection
Target 3–5 complete modules, not dozens of shallow pages. Candidate areas, subject to educator selection: communication and patient identification; infection-prevention foundations; vital-sign concepts; documentation and handover; patient preparation and consent.

Acceptance: each module passes clinical and assessment review; source edition/review date are recorded; review-state content cannot be opened; search works; feedback cannot include patient data.

## Phase 3 — Learning and offline access
Installable PWA with deliberate offline caching; downloadable approved text modules; objective-level revision; captions/transcripts; WCAG 2.2 AA audit; optional user-controlled reminders.

## Phase 4 — Educator workflow
Only when content volume justifies it: secure educator authentication, role-based author/reviewer/publisher permissions, draft/review/approve/publish workflow, version history, audit trail, review reminders and takedown process. This phase requires a backend and privacy/security review.

## Phase 5 — Institutional pilot
Pilot with one institution/cohort. Measure activation, completion, repeat practice, 7/30-day return and educator content alignment. Validate student vs institution payer, procurement, budget, data protection and support expectations.

## Release gates
Do not ship if source is missing/outdated, programme/level unclear, qualified review missing, rubric invented, copyright unresolved, digital completion implies competence, or a safety concern is open.

## Technical quality gates
Typecheck, lint and production build pass. No browser console errors on core flows. Mobile at 360/390px. Search empty state/clear work. Progress survives refresh and can be cleared. Keyboard access and visible focus. No secrets or patient data. Verify Vercel production before release.
