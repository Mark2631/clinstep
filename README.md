# ClinStep

**Learn the skill. Understand the why.** ClinStep is an open-access learning platform for healthcare students. It brings course discovery, video-led lessons, guided study routes and knowledge checks into one simple learning experience.

> ClinStep supports preparation. It does not replace clinical placement, supervised skills-lab teaching, institutional protocols or formal assessment of hands-on competence.

## Current experience
- Course-led home feed, subject browsing and searchable catalogue
- Structured course pages with lesson outlines and progress
- Embedded YouTube learning resources from trusted public publishers
- Six guided learning paths covering hand hygiene, clinical communication, patient safety, vital-sign concepts, standard precautions and patient identification
- Embedded YouTube demonstrations from WHO, AHRQ TeamSTEPPS and RegisteredNurseRN
- Two new concept-level pathways grounded in WHO's 2025 IPC pre-service curriculum, WHO patient-safety resources and CDC standard precautions guidance
- Student-pilot preview with clear limits: not an institution-approved protocol or hands-on competency assessment
- Fictional scenario practice with explanatory feedback
- Knowledge checks with locally saved scores
- Saved courses and browser-local learning progress
- Real clinical-learning photography credited to Unsplash photographers
- Browser-local lesson progress, assessment results and saved courses; no account required
- Automated Playwright checks for course, practice, assessment, persistence, search and course-state isolation
- Responsive layout and public access
- No database, paid backend, AI service or sign-up requirement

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
ClinStep distinguishes curated external learning resources from original ClinStep clinical instruction. External video embeds retain publisher attribution and source links. Procedure content must be mapped to a relevant curriculum, supported by authoritative references, reviewed by a qualified educator, versioned and dated before it is presented as approved instruction.

The six current learning paths are curated study routes around public resources and concept-level material. They are not institution-approved protocols or practical competency assessments. Every path still needs local curriculum mapping and qualified educator review before it can be represented as approved teaching. See docs/CLINICAL_CONTENT_GOVERNANCE.md.

## Research and design references
- Alison's course structure: Course → Module → Topic → Assessment
- Alison's recent learner-dashboard redesign: clearer course progress, simplified navigation and grouped learning tools
- WHO infection prevention and control learning resources
- Kenya-specific student connectivity and device-access research

See docs/MARKET_AND_COMPETITOR_RESEARCH.md, docs/RESEARCH_AND_RND.md and docs/INVESTOR_BRIEF.md.

## Documentation
- docs/BRAND_AND_MEDIA_GUIDE.md
- docs/PRODUCT_SPEC.md
- docs/INVESTOR_BRIEF.md
- docs/PILOT_TESTER_GUIDE.md
- docs/STUDENT_PILOT_GUIDE.md
- docs/RESEARCH_AND_RND.md
- docs/MARKET_AND_COMPETITOR_RESEARCH.md
- docs/CLINICAL_CONTENT_GOVERNANCE.md
- docs/MODULE_AUTHORING_TEMPLATE.md
- docs/ROADMAP.md
- docs/ARCHITECTURE.md

## Principles
Useful learning over decorative gamification. Human editorial design. Mobile-first and low-bandwidth-aware. Open access. No AI/backend dependency. No unsupported clinical claims. Every visible action should lead somewhere useful.
