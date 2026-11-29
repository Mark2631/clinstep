# ClinStep — Product Specification
Version 0.2 · Working specification · 29 November 2026

## Product definition
ClinStep is an open-access, mobile-first learning platform for healthcare students. Its primary experience is a course catalogue and guided study environment: discover a subject, choose a course, follow its lessons, watch relevant demonstrations, check understanding and return to progress.

ClinStep is not a medical reference substitute, clinical decision-support system, replacement for clinical placement or certification service.

## Product promise
Help healthcare students arrive at supervised practical learning better prepared by making concepts, demonstrations, learning objectives and study sequences easier to find and follow.

Working line: **Learn the skill. Understand the why.**

## Design direction
The interface takes inspiration from the clarity and course structure of mature learning platforms such as Alison, without reproducing its identity or screens.
- Editorial, human-feeling typography and restrained colour.
- Course cards and subject categories are the primary discovery pattern.
- Course pages show scope, estimated time, source and a visible lesson outline.
- Video sits inside the lesson, not as a detached link collection.
- Progress is visible at course and lesson level.
- Navigation is short and consistent.
- No decorative analytics, fake learner counts, gradients, empty dashboards or non-functional controls.

## Core learner journey
1. Arrive on a populated home feed.
2. Browse by subject or search the course library.
3. Open a course and understand its scope, source and lesson sequence.
4. Study a lesson using text, an embedded video or a linked reference.
5. Mark the lesson complete and move through the route.
6. Check understanding where a reviewed assessment exists.
7. Return to My Learning and continue.

## Information architecture
- Home: featured course, subjects, selected courses and learning guidance.
- Explore courses: searchable catalogue and category filters.
- Course room: lesson outline, embedded media, lesson text, sources and completion controls.
- My learning: local progress and continue-learning entry point.

Every visible control must work. Where a ClinStep course is not ready, the card must say so and lead to a relevant external reference rather than pretending the course is available.

## Content types
Video lesson; concept lesson; reading/resource link; guided reflection; knowledge check; educator-reviewed scenario; supervised skills-lab preparation.

## Publication states
Draft; In review; Approved; Published; Needs update; Archived. Curated external resources must be labelled as external and attributed to the publisher. In-review procedure steps must not be presented as approved instruction.

## First-release scope
Included: public access without login, responsive course-led interface, subject browsing, search, six guided learning paths, embedded curated video resources, fictional scenario practice, knowledge checks, saved courses, local progress, a user-initiated student feedback share flow and documentation.
Excluded: backend, database, user accounts, cloud sync, AI, student uploads, payments, ads, video hosting, institution dashboard and clinical competency claims.

## Data and privacy
Only lesson completion, last-course position, assessment scores and saved-course IDs are stored in localStorage. No identity, patient data or health information is collected. Progress is browser/device-specific and may disappear if storage is cleared. Never invite users to enter patient-identifiable information.

## Success measures
Course discovery to first lesson; lesson completion; course continuation; repeat visits; video playback success on mobile data; knowledge-check improvement; educator approval; content error reports and resolution time.

## Decisions to validate
First nursing programme/institution; current curriculum and assessment expectations; qualified reviewer; student device/connectivity profile; course needs; institutional adoption and willingness to pay.
