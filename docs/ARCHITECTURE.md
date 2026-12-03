# ClinStep Architecture Decisions

## Current architecture

Static-first Next.js App Router, React and TypeScript. Typed Skill content lives in `lib/skills.ts`; reusable learning components live under `components/learning/`; remaining navigation and screens are composed in `app/page.tsx`. Interaction is client-side. Student-owned data remains browser-local.

This keeps the student preview open without accounts or database operations. A backend is not necessary to validate discovery, lessons, practice, assessment and local note-taking.

## Learning data model

The discovery hierarchy is:

`Programme → Discipline → Skill`

A **Programme** is a learner's field of study. A **Discipline** is the subject area. A **Skill** is the atomic learning unit. The six current Skills preserve their original IDs to avoid breaking older local progress records. `Course` remains a compatibility alias while UI code is migrated to Skill terminology.

Programme tags in the public preview describe broad subject relevance. Only the six currently represented programme areas are active tags; other fields are explicitly marked coming soon. These tags are not evidence of institution-approved curriculum mapping.

A Skill contains learning outcomes, governance, lessons, practice, assessment and source references. Reviewed procedure information is optional and is only exposed when the content has passed review.

Practice is a tagged union:
- `scenario`: fictional decision context, options, feedback and optional follow-up branch.
- `sequence`: ordered steps and expected sequence.
- `spotError`: deliberately flawed walkthrough and error recognition.

Assessment items map to a learning outcome. Critical-safety classification is data-driven and must only be set after qualified assessment review. No preview item is designated safety-critical.

## Governance and safety

A Skill governance record stores author, reviewer, qualification, version, review date, next review date and status. Missing reviewer data remains missing. A reviewed badge is displayed only when a qualified reviewer and review date are present.

Unreviewed procedure content is not inferred from lesson prose. The Procedure view explains when reviewed steps are absent. SBAR is a communication framework, not a clinical procedure.

## Student data model

The existing localStorage key `clinstep-mvp-v1` retains legacy aggregate fields and adds:
- `skillProgress`: per-Skill lesson IDs, practice attempts, assessment attempts and mastery state.
- `notes`: student-authored `StudyNote` records keyed to a Skill, with creation/update timestamps.
- Saved Skill IDs and local profile preferences remain as before.

Personal notes are browser-local private study notes, not secure clinical notebooks. The interface warns against patient names, case identifiers and health records. There is no cloud sync, account recovery or educator visibility.

The progress parser discards local claims of educator sign-off. Browser storage is editable by the learner and cannot establish educator observation. A future educator workflow must authenticate the educator and preserve an audit trail.

## Current CRUD boundaries

- Skills, programme tags, lessons, procedure steps, references, practice and assessment are static, public read-only content for students.
- Students create/read/update/delete only their own personal study notes.
- Students can save/unsave Skills, append learning attempts and reset their local learning record.
- Clinical concern reports are prepared for share/copy only; the app has no server-side receipt or triage.
- Published clinical content must be versioned and archived/withdrawn rather than silently hard-deleted.

See `docs/PRODUCT_AUDIT_AND_CRUD.md` for the full ownership/CRUD matrix.

## Clinical concern reporting

The report component captures Skill ID/version, urgency, section and description without requesting patient data. The static preview uses the device share sheet or clipboard. A direct submission, acknowledgement, triage, takedown and notification workflow is required before ClinStep claims to receive reports.

## Long-term platform domains

The long-term direction is a clinical capability platform, not a single learning application. Keep the current static-first student preview separate from future authenticated institutional workflows. Proposed bounded domains are identity/organisation/access; curriculum and competency frameworks; learning; simulation; assessment and moderation; portfolio/evidence provenance; placement/supervision; workforce development; content governance/audit; and integrations/notifications.

The shared evidence model must distinguish learning activity, knowledge evidence, simulation evidence, authenticated observed performance and external credentials. Each evidence record needs provenance, context, framework/rubric version, timestamps, status and correction history. No learner-entered or browser-local record can establish educator observation. Add backend identity, multi-tenancy, audit events and role-scoped permissions only when a validated multi-user workflow requires them. Do not use localStorage as the foundation for institutional sign-off.

Do not introduce patient records, clinical decision support or care-delivery workflows as an incidental expansion of the education product. Any such scope requires a separate intended-purpose, privacy, security and regulatory assessment before implementation. See `docs/PLATFORM_VISION.md`.

## Module boundaries

Keep a modular monolith. Current modules:
- `lib/skills.ts`: typed learning data, taxonomy and progress/note types.
- `components/learning/ReviewBadge.tsx`: governance status.
- `components/learning/ProcedureTab.tsx`: preparation and safety surface.
- `components/learning/PracticeLab.tsx`: scenario, sequence and error-spotting runner.
- `components/learning/StudyNotes.tsx`: per-Skill personal note CRUD.
- `components/learning/ClinicalIssueReport.tsx`: clinical concern report preparation.
- `app/page.tsx`: app shell, routing and remaining home/catalogue/skill/profile views.

Next extraction candidates are the app shell, discovery screens, course-room controller, assessment runner and local data store.

## Backend decision gate

Add a backend only when validated needs exist for secure cross-device sync, student account recovery, educator review/sign-off, institution cohorts/course-unit mapping or direct report intake. Before choosing one, specify role-based authorization, data ownership/export, deletion, retention, backups, privacy, audit history, incident response and cost limits.

## Security and privacy

No secrets in browser code. No patient-identifiable data. Minimize student data. Validate user-entered notes and future submissions. Enforce authorization at the data layer. Separate author, clinical reviewer and publisher roles. Preserve version history. No third-party trackers by default.

## Deployment

GitHub `main` is the source of truth. Use feature branches and CI before merge. Verify the exact Vercel production deployment SHA after merge; a merged GitHub commit is not proof of a live production release.
