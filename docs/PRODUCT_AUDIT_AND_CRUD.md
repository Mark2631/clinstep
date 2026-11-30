# ClinStep — Product CRUD Audit & Execution Plan
Version 1.0 · 30 November 2026

## Product decision

ClinStep should become a trusted, mobile-first preparation platform for students across medicine and allied health programmes. Its unit of learning is the **Skill**, not a course card. A Skill connects learning outcomes, explanations, reviewed preparation/procedure reference, practice, assessment, sources and governance.

ClinStep is not a clinical decision-support system, medical record, replacement for local protocols, competency sign-off system or certification service.

## Keep

- Open access without mandatory accounts while the student pilot is being validated.
- Programme → Discipline → Skill as the discovery hierarchy.
- Learn → Procedure → Practice → Assess as the core learning loop.
- Traceable sources and visible review states.
- The distinction between a knowledge check and observed hands-on competence.
- Local-first student profile, progress, saved Skills and personal notes.
- Play-on-tap third-party media with publisher attribution.
- A dedicated clinical-content concern route, separate from general product feedback.
- Mobile-first design, low-data awareness and clear educational boundaries.

## Change

| Current pattern | Change | Reason |
|---|---|---|
| Course language across the interface | Use Skill as the learning unit | A skill is what learners study, rehearse and track. |
| Programme and discipline treated as one filter | Separate Programme, Discipline and Level | A programme is a learner's field; a discipline is a subject domain. |
| Every healthcare field appears equally covered | Show only existing programme tags as active; label expansion fields coming soon | A taxonomy is not proof of curriculum coverage. |
| Procedure content folded into lesson prose | Keep Procedure separate from Learn | Students need a quick reference, but approved steps require sources and review. |
| Quiz score dominates progress | Show lesson, practice and knowledge-check activity separately | One score cannot represent clinical competence. |
| Progress is only counters | Add a personal Skill notebook and per-Skill activity history | Students need to capture questions and their own explanations. |
| One page owns most screens | Keep the model and learning components modular; extract remaining screens gradually | Content and UI maintenance should not be coupled. |

## Add in priority order

### Implemented in this branch
1. Programme, discipline and level filters.
2. Full-text search through lesson content, not titles alone.
3. Honest coming-soon labels for fields without mapped content.
4. Four-stage Home learning journey.
5. Personal per-Skill study notes with create, read, update and delete.
6. A notebook view inside My Learning.
7. Regression tests for search, filters, notes and the learning loop.

### Next after a student pilot
1. Curriculum mapping by institution, programme, year and course unit.
2. Video chapter references linked to procedure steps, with timestamps verified against the publisher video.
3. Video resume position, captions/transcripts and speed controls where the player supports them.
4. Text-first offline packs and interrupted-session recovery, tested on real devices.
5. A real clinical concern intake, triage, acknowledgement, version tracking, takedown and audit workflow.
6. Educator-reviewed modules and assessment items, beginning with one low-risk learning outcome.
7. Cross-device sync only after students validate the need and privacy/security design is complete.

## Do not add now

- Points, XP, leaderboards, streak pressure or public student rankings.
- Certificates, “passed” labels or completion badges that could be mistaken for clinical qualification.
- AI-generated clinical answers or generated procedure steps.
- Open peer chat, forums or unmoderated uploads.
- Custom video hosting, DRM or video encoding.
- A large generic MCQ bank without outcome mapping and assessment review.
- Patient records, identifiers, real clinical case uploads or patient details in notes.
- Student editing/publishing of the clinical Skills catalogue.

## CRUD analysis — ownership and permissions

CRUD means create, read, update and delete. Student-owned data and governed clinical content have different permissions. The current release is static-first with browser-local learner data. It does not have server-side content management or report intake.

| Resource | Student | Author / educator | Reviewer / publisher | Current implementation |
|---|---|---|---|---|
| Programme taxonomy | Read | Propose changes | Approve/publish taxonomy | Static list; no student editing |
| Discipline taxonomy | Read | Propose changes | Approve/publish taxonomy | Static list; no student editing |
| Skill catalogue | Read, save/unsave | Create draft, edit draft | Review, approve, publish, version or archive | Static typed content in `lib/skills.ts` |
| Learning outcomes | Read | Draft and map to sources | Verify mapping and approve | Stored on Skill; no authoring UI |
| Lessons | Read | Create/edit draft | Review and publish version | Static content |
| Procedure/equipment | Read where present | Draft with programme sources | Qualified clinical review; publish/withdraw | Unreviewed fields remain empty; no invented steps |
| Practice activities | Attempt and view feedback | Draft scenarios, sequences and spot-error items | Review accuracy and outcome mapping | Static authored items; attempts append locally |
| Assessment items | Attempt and review explanations | Draft questions and rationales | Assessment review and approval | Outcome-mapped; no critical-safety classification inferred |
| References/media | Open source links | Propose sources/timestamps | Verify edition, relevance, licence and mapping | External links with attribution |
| Student profile | Create/read/update/reset own local profile | Not applicable | Not applicable | Browser-local profile |
| Saved Skills | Save/read/remove | Not applicable | Not applicable | Browser-local record |
| Lesson progress | Automatic create/read/update; reset local record | Not applicable | No sign-off from this action | Browser-local progress |
| Practice attempts | Automatic append/read; no individual edit | Not applicable | No competence inference | Browser-local timestamped attempts |
| Assessment attempts | Automatic append/read; retry; reset local record | Not applicable | No pass/fail authority | Browser-local knowledge checks |
| Personal study notes | Create/read/update/delete own notes | Not visible to educators | Not applicable | Browser-local per-Skill CRUD |
| Clinical concern report | Prepare/share/copy; no direct server submission | Receive/investigate in future workflow | Triage, withdraw content and approve correction | Share-sheet/clipboard only; no receipt guarantee |
| Educator sign-off | Read a verified sign-off in a future version | Record observation in future controlled workflow | Verify identity and authority | Not available; localStorage claims are discarded |

### Deletion and audit rules

- Published clinical content should be archived or withdrawn, not hard-deleted. Preserve version, author, reviewer, release date and reason for change.
- A changed procedure or assessment requires a new version and appropriate re-review.
- Learners may delete their own study notes and reset their local learning record.
- Practice/assessment attempts are append-only in normal use. A retry adds an attempt; it does not rewrite the previous result.
- Full learner reset is explicit and destructive only for the learner's local profile, notes, progress, saved Skills and scores.
- Future server-side concern reports need an acknowledgement/status lifecycle and privacy/retention policy.

## Data and safety boundaries

Personal notes are private browser-local study notes, not a secure clinical notebook. Students are told not to enter patient names, case identifiers, records or identifiable health information. No patient data should be collected.

“Educator observed” must only be produced by a trusted authenticated educator process. A browser-local value, learner-entered name or quiz score is not evidence of observation.

Programme tags in the current preview indicate broad subject relevance. They do not mean that a Skill is approved for every institution, year or assessment. Each true curriculum mapping must be made against the current programme source and reviewed.

## Architecture and backend gate

Keep a modular monolith. Do not introduce a database just to make the product look complete. The local-first release is enough to validate discovery, lessons, practice, assessment and personal notes.

A backend is justified when validated needs exist for secure cross-device sync, account recovery, educator roles, institution cohorts/course-unit mapping or direct report intake. Before choosing one, specify data ownership/export, role-based access, deletion, retention, backups, privacy, audit history, incident response and cost limits. Student notes should not automatically become educator-visible.

## Release gates

1. Typecheck, lint and production build pass.
2. Playwright covers new student journeys.
3. No preview material is labelled reviewed or institution-approved.
4. No knowledge score is shown as a pass, qualification or competence.
5. Notes and reports forbid patient-identifiable information.
6. Unsupported programme content is obvious rather than implied.
7. Test 360px/390px layouts, keyboard operation and real Android devices.
8. Confirm the exact Vercel production SHA after merge.

## Pilot measures

Test whether 5–8 students can find a relevant Skill and complete Learn → Procedure → Practice → Assess on their own Android phones. Observe search success, filter clarity, note usage, practice attempts, outcomes revisited, task completion, errors and educator content fit. Downloads, time-on-screen and quiz scores are not evidence of clinical competence.
