# ClinStep — Product Specification
Version 0.1 · Working specification · 29 November 2026

## Product definition
ClinStep is a mobile-first clinical practical-preparation platform for healthcare students. It combines curriculum-aware learning resources, guided decision rehearsal and structured knowledge checks in one continuous pathway: Learn → Practise → Assess → Reflect.

It is not a medical reference substitute, clinical decision-support system, replacement for clinical placement or certification service.

## Product promise
Help healthcare students arrive at supervised practical learning better prepared by making learning goals, concepts, decision points and assessment expectations easier to understand and rehearse.

Working tagline: **Learn. Practise. Demonstrate.** Demonstrate refers to learning in supervised settings. A digital score is never proof of hands-on competence.

## Users
- Primary: healthcare students; initial nursing focus in Kenya, subject to programme and institution validation.
- Secondary: clinical educators and skills-lab instructors who need control over accuracy, local variation and assessment criteria.
- Tertiary: institutions that may later need curriculum mapping, cohort access and educator workflows.

## Core loop
1. Discover a learning area and its intended level/status.
2. Learn objectives, concepts, terminology, equipment context, safety boundaries and approved material.
3. Practise decisions, sequencing understanding and communication through guided exercises.
4. Assess against approved objectives using knowledge checks or structured station rehearsal.
5. Reflect on explanations, weak objectives and supervised practice needs.

Learn, Practise and Assess must use the same approved content version and learning objectives.

## Information architecture
- Overview: continue learning, featured activities, progress and safety boundary.
- Explore skills: searchable catalogue with category, level, duration and publication status.
- Learning activity: outcomes, Learn, Practise, Assess, result and repeat.
- My learning: local progress and revision prompts.
- About: purpose, limitations, governance and data handling.

Never expose a navigation item without a working destination. No fake user counts, social activity or non-functional controls.

## Content types
Concept lesson; approved demonstration with captions/transcript; guided exercise; knowledge check; OSCE-style rehearsal with approved rubric; reflection.

## Publication states
Draft; In review; Approved; Published; Needs update; Archived. In-review procedure steps must not be available as approved instruction.

## First-release scope
Included: public access without login, responsive views, searchable catalogue, one labelled sample learning activity, local progress persistence, visible review status and documentation.
Excluded: backend, database, user accounts, cloud sync, AI, student uploads, payments, ads, video hosting, institution dashboard and clinical competency claims.

## UX and accessibility
Mobile-first down to 360px. Clear headings, active navigation, back paths, feedback and empty states. Keyboard-operable controls, visible focus, semantic structure, adequate contrast, captions/transcripts and WCAG 2.2 AA target.

## Data and privacy
Only minimal progress is stored in localStorage. No identity, patient data or health information is collected. Progress is browser/device-specific and may disappear if storage is cleared. Never invite users to enter patient-identifiable information.

## Success measures
Activation, completion of all stages, repeat practice after feedback, 7/30-day return, learning-check improvement, educator content approval, content error reports and resolution time.

## Decisions to validate
First nursing programme/institution; current curriculum and assessment expectations; qualified reviewer; device/connectivity profile; student needs; institutional adoption and willingness to pay.
