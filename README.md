# ClinStep

**Learn the skill. Understand the why.** ClinStep is an open-access, mobile-first preparation platform for students across medicine and allied health programmes.

> ClinStep helps learners prepare. It does not replace local protocols, supervised clinical education, placement or formal assessment of hands-on competence.

## Current student experience

- Browse the current six student-preview learning paths by programme, discipline and level.
- Open the Simulation Studio to rehearse a fictional, structured communication scenario with a prebrief, three decision points, formative feedback and a planned debrief.
- Review simulation history stored on this device. It is formative practice, not a credential or a measure of clinical competence.
- Explore the read-only Faculty Studio concept preview to see the proposed content review and publication gates.
- Search skill names, topics, sources and lesson text.
- Open a Skill with Learn, Rehearse and Check; Prepare appears only when reviewed procedure content exists.
- Rehearse fictional decisions, sequence reconstruction and spot-the-error exercises.
- Complete outcome-mapped knowledge checks with explanatory feedback.
- Track local lesson, rehearsal and knowledge-check history in a Learning record that is not a credential.
- Create, read, update and delete private study notes inside a Skill.
- Save Skills and resume learning without an account.
- Prepare a clinical-content concern for sharing with maintainers. The static preview does not submit reports to a server.

Additional healthcare programme areas are shown as coming soon. Programme tags in this preview indicate broad subject relevance; they are not institution-approved curriculum mappings.

## Run locally

Requirements: Node.js 22.x and npm.

    npm install
    npm run dev

Open http://localhost:3000.

Quality checks:

    npm run typecheck
    npm run lint
    npm run build
    npm run test:e2e

## Clinical content governance

The current Skills are source-linked student-preview study routes, not approved procedures or practical competency assessments. No reviewed equipment list, indication, contraindication or clinical procedure is invented where programme-specific sources and qualified review are absent.

Clinical instruction must be mapped to the intended programme and level, supported by current sources, reviewed by a qualified educator, versioned and dated before it is presented as approved instruction. Quiz outcomes and personal notes are never clinical sign-off. See `docs/CLINICAL_CONTENT_GOVERNANCE.md`.

Clinical concern reporting currently prepares a share/copy report; it does not submit to ClinStep or guarantee receipt.

## CRUD and privacy

Student-owned data stays in the browser: profile, progress, saved Skills and private study notes. Notes must not include patient names, case identifiers, clinical records or identifiable health information. Browser-local data is device-specific and may be lost when storage is cleared. Content authoring, clinical review, educator sign-off, server-side report triage and cloud sync are not part of this static-first release. See `docs/PRODUCT_AUDIT_AND_CRUD.md`.

## Long-term direction

ClinStep is being developed towards a clinical capability platform connecting learning, simulation, evidence portfolios, structured assessment, supervised placements and workforce development. The current release remains a student learning preview; it does not provide verified competency sign-off, placement management, institutional analytics or clinical decision support. See `docs/PLATFORM_VISION.md` for the strategic direction and phased validation plan.

## Documentation

- `docs/PRODUCT_SPEC.md`
- `docs/CLINSTEP_PRODUCT_BLUEPRINT.md`
- `docs/AI_SIMULATION_SAFETY_ARCHITECTURE.md`
- `docs/PRODUCT_AUDIT_AND_CRUD.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/CLINICAL_CONTENT_GOVERNANCE.md`
- `docs/CONTENT_REVIEW_REGISTER.md`
- `docs/MODULE_AUTHORING_TEMPLATE.md`
- `docs/STUDENT_PILOT_GUIDE.md`
- `docs/BRAND_AND_MEDIA_GUIDE.md`

## Principles

Useful learning over decorative gamification. Human-reviewed clinical content. Mobile-first and low-bandwidth-aware. Open access. No AI-generated clinical instruction. No unsupported clinical claims. Every visible action should lead somewhere useful.
