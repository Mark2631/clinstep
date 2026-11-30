# ClinStep Architecture Decisions

## Current architecture

Static-first Next.js App Router, React and TypeScript. The public learning catalogue is exported as typed Skill data from `lib/skills.ts`; the user experience is rendered by modular learning components under `components/learning/`. Interaction runs client-side. Learning progress and profile preferences remain browser-local.

This deliberately keeps the pilot open without accounts or a database. The core learning loop can be validated before backend complexity is introduced.

## Learning data model

The learning unit is a **Skill**, not a course or a lesson.

`Programme → Discipline → Skill`

A Skill contains its title and metadata, learning outcomes, governance record, equipment and safety fields, procedure information, lessons, practice activities, assessment items and source references.

The current six public-preview records retain their original course IDs and display copy to avoid breaking saved progress. Each Skill exposes a discipline and programme mapping. `Course` remains a compatibility alias for the Skill type while screens are migrated. New code should use Skill terminology.

Practice is a tagged union:
- `scenario`: fictional decision context, options, feedback and optional follow-up branch.
- `sequence`: shuffled items, expected order and explanation.
- `spotError`: deliberately flawed walkthrough and error identification.

Assessment questions map to a learning outcome. The `isCriticalSafetyItem` flag is data-driven and must only be set after qualified assessment review. No current preview item is designated safety-critical.

## Governance and safety states

Every Skill carries a governance record: author, reviewer, reviewer qualification, version, review date, next review date and status. Missing review information is represented as missing, not inferred.

The ReviewBadge displays the reviewed state only when a reviewer, qualification and review date are all present. All current content remains labelled as student preview / not clinically reviewed.

Procedure content is not inferred from concept lessons. The Procedure tab explains when a reviewed sequence is unavailable and directs learners to their current programme and skills-lab guide. The SBAR example is a communication framework, not a clinical procedure.

## Current data flow

- Catalogue and sample learning content: `lib/skills.ts`.
- Presentation and practice: `components/learning/` and `app/page.tsx`.
- Progress: existing localStorage key `clinstep-mvp-v1`, extended with a `skillProgress` map.
- Each per-Skill record tracks completed lesson IDs, practice attempts, assessment attempts, optional learner self-rating and the current mastery state.
- Mastery states: `not_started`, `studying`, `knowledge_checked`, `educator_observed`.
- Legacy aggregate lesson-completion and score fields remain in place for compatibility with existing browser records.
- Educator sign-off is not read from editable localStorage. The public preview cannot create or verify an educator-observed state; that requires a future trusted educator workflow.
- Assessment results remain knowledge checks and are never labelled as a pass, credential or hands-on competency.
- Educator observation is not user-editable in the public preview; it requires a future authenticated educator workflow.

The progress parser preserves older local records that contain only lesson completion, scores and saved courses. LocalStorage is device/browser-specific, may be cleared and is unsuitable for sensitive information. Never store patient data or clinical records.

## Clinical concern reporting

The course-level concern form captures skill ID/version, urgency, section and a description without asking for patient-identifiable information. In this static preview it prepares a report through the device share sheet or clipboard; it does not submit to a server. A real intake, acknowledgement, triage and takedown workflow is required before the app claims to receive reports directly.

## Future modular boundaries

Keep a modular monolith. The current first split is:
- `lib/skills.ts`: typed learning content and model.
- `components/learning/ReviewBadge.tsx`: reusable governance status.
- `components/learning/ProcedureTab.tsx`: procedure/preparation surface.
- `components/learning/PracticeLab.tsx`: scenario, sequence and error-spotting runner.
- `components/learning/ClinicalIssueReport.tsx`: separate clinical concern route.
- `app/page.tsx`: app shell, routing and remaining home/catalogue/profile screens.

Next extraction candidates are the course room, catalogue/home feed, profile/progress store and assessment runner.

## Backend decision gate

Add a backend only when validated needs exist for cross-device sync, report intake, educator review/sign-off, institution cohorts or protected content authoring. Evaluate free-tier limits, data ownership, backups, access control, privacy, retention and incident response first. Supabase may be evaluated later; it is not required for this release.

## Security and privacy

No secrets in browser code. No patient-identifiable data. Minimize student data. Validate future user content. Enforce authorization at the data layer. Separate author, clinical reviewer and publisher roles. Preserve audit history. No third-party trackers by default.

## Deployment

Vercel is the initial host. GitHub `main` is the production source of truth. Use feature branches and CI before merge. Verify the exact production deployment commit before describing a release as live. Feature-branch changes are not production until merged and deployed.
