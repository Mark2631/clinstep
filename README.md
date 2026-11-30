# ClinStep

**Learn the skill. Understand the why.** ClinStep is an open-access learning platform for healthcare students. It brings course discovery, structured learning, decision rehearsal and knowledge checks into one simple learning experience.

> ClinStep supports preparation. It does not replace clinical placement, supervised skills-lab teaching, institutional protocols or formal assessment of hands-on competence.

## Current experience

- Course-led discovery with programme filters, search and saved learning paths
- Six source-linked, concept-level learning paths
- Structured lesson content and attributed external video resources
- A dedicated Procedure and preparation tab, with reviewed content separated from preview content
- Scenario practice, including branching decisions, sequence reconstruction and spot-the-error rehearsal for SBAR
- Knowledge checks mapped to learning outcomes
- Separate display for general knowledge and any reviewer-designated safety-critical items
- Browser-local progress with four explicit mastery states: not started, studying, knowledge checked and educator observed
- A Skill Passport that records learning state without presenting it as a clinical credential
- A separate clinical-content concern form that prepares a shareable report; the static preview does not submit reports to a server
- Student preview labels, source attribution and an explicit educational-use boundary
- No account, database, paid backend or AI service required

The data model is Skill-centred. Existing course IDs and local progress are retained for compatibility while the interface and content move toward the Skill model.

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

## Content and clinical governance

ClinStep distinguishes curated external learning resources from original ClinStep clinical instruction. External videos retain publisher attribution and source links. Procedure content must be mapped to a relevant curriculum, supported by authoritative references, reviewed by a qualified educator, versioned and dated before it is presented as approved teaching.

The six current learning paths remain student-preview study routes, not institution-approved protocols or practical competency assessments. No current course is represented as clinically reviewed. Where reviewed equipment, indications, contraindications or procedure sequences do not exist, the interface says so rather than inventing content. See `docs/CLINICAL_CONTENT_GOVERNANCE.md`.

Clinical concern reporting in this preview uses the device share sheet or clipboard. A server-side submission, triage, notification and takedown process remains future work.

## Documentation

- `docs/BRAND_AND_MEDIA_GUIDE.md`
- `docs/PRODUCT_SPEC.md`
- `docs/INVESTOR_BRIEF.md`
- `docs/PILOT_TESTER_GUIDE.md`
- `docs/STUDENT_PILOT_GUIDE.md`
- `docs/RESEARCH_AND_RND.md`
- `docs/MARKET_AND_COMPETITOR_RESEARCH.md`
- `docs/CLINICAL_CONTENT_GOVERNANCE.md`
- `docs/MODULE_AUTHORING_TEMPLATE.md`
- `docs/ROADMAP.md`
- `docs/ARCHITECTURE.md`

## Principles

Useful learning over decorative gamification. Human editorial design. Mobile-first and low-bandwidth-aware. Open access. No AI-generated clinical instruction. No unsupported clinical claims. Every visible action should lead somewhere useful.
