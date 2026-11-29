# ClinStep

**Prepare for clinical practice.** ClinStep is an open-access, mobile-first learning workspace for healthcare students. It is designed around Learn → Practise → Assess → Reflect.

> ClinStep is an educational preparation tool. It does not replace clinical placement, supervised skills-lab teaching, institutional protocols or formal assessment of hands-on competence.

## Current release
Static-first Next.js application for Vercel. No account, database, AI API or paid backend is required.

- Overview dashboard, skills library, search and progress view
- Sample learning activity with Learn, Practise and Assess stages
- Browser-local progress persistence
- Clinical review status and visible safety boundaries
- Responsive layout and public access
- Product, R&D, architecture, governance, roadmap and authoring documentation
- GitHub Actions quality workflow

## Run locally
Requirements: Node.js 20.9+ and npm.

    npm install
    npm run dev

Open http://localhost:3000.

Quality checks:

    npm run typecheck
    npm run lint
    npm run build

## Clinical content policy
No clinical procedure is approved because it was drafted, uploaded or AI-generated. Every module needs curriculum mapping, authoritative references, qualified review, versioning and dates. See docs/CLINICAL_CONTENT_GOVERNANCE.md.

The current sample activity is a communication-learning prototype, not a clinical procedure or competency assessment.

## Documentation
- docs/PRODUCT_SPEC.md
- docs/RESEARCH_AND_RND.md
- docs/MARKET_AND_COMPETITOR_RESEARCH.md
- docs/CLINICAL_CONTENT_GOVERNANCE.md
- docs/MODULE_AUTHORING_TEMPLATE.md
- docs/ROADMAP.md
- docs/ARCHITECTURE.md

## Principles
Clinical accuracy before content volume. Useful learning loops over decorative gamification. Mobile-first and low-bandwidth-aware. Open access. No AI/backend dependency. Complete flows only.
