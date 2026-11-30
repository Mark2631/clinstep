# ClinStep — Product Specification
Version 0.3 · Skill-centred MVP implementation · 30 November 2026

## Product definition

ClinStep is an open-access, mobile-first learning platform for healthcare students. Its primary learning unit is a **Skill**: the smallest ability or concept a learner is trying to understand and rehearse. A Skill brings together outcomes, lessons, procedure/preparation context, practice, assessment and source/governance information.

ClinStep is not a medical reference substitute, clinical decision-support system, replacement for clinical placement or certification service.

## Product promise

Help healthcare students arrive at supervised practical learning better prepared by making concepts, demonstrations, learning outcomes and study sequences easier to find, understand and rehearse.

Working line: **Learn the skill. Understand the why.**

## Information architecture

- **Home** — resume learning and discover a small set of learning paths.
- **Explore** — search and browse by programme and category.
- **Skill room** — a single learning unit with four tabs:
  1. **Learn** — lessons, rationale, relevant video and source links.
  2. **Procedure** — equipment/preparation, safety context and a standalone sequence only when suitable reviewed content exists.
  3. **Practice** — fictional scenario, branching decision, sequence reconstruction or spot-the-error activity.
  4. **Assess** — outcome-mapped knowledge check with explanatory results.
- **My Learning** — local progress, saved learning and Skill Passport.
- **Profile** — local learner preferences.
- **About** — scope, evidence and governance limitations.

## Skill model

Each Skill has stable identity, title, discipline/category, programme mapping, level, estimated time, summary, learning outcomes, governance metadata, equipment and safety fields, procedure steps, lessons, practice items, assessment items and references.

Current content keeps the original six learning-path IDs to preserve browser-local progress.

## Practice and assessment

Practice supports three distinct activity types: scenario, sequence reconstruction and spot-the-error. Scenario choices can lead to a follow-up decision. The SBAR learning path is the first proof of concept for all three types.

Every assessment item maps to a learning outcome. Critical-safety classification is not inferred: the current preview has no items marked safety-critical. Results separate general knowledge and any explicitly reviewed critical items. Scores never create a pass/fail, certificate or claim of hands-on competence.

## Governance states

A Skill stores author, reviewer, reviewer qualification, version, reviewed date, next review date and publication status. A reviewed badge is rendered only when named reviewer, qualification and date are present. Current preview skills remain not clinically reviewed.

## Privacy and progress

Lesson progress, local profile preferences, assessment results, saved skill IDs and per-skill mastery state are stored in the learner's browser. The four states are:
- Not started
- Studying
- Knowledge checked
- Educator observed

Educator-observed state requires a future controlled educator workflow and sign-off. Self-practice and a digital score must never promote a learner to educator-observed status. Browser-local data is device-specific and may be cleared.

No patient data is collected or accepted.

## Clinical concern route

Learners can prepare a concern with Skill ID/version, urgency, section and description. The static preview shares or copies the report using the device; it does not submit it to a backend or guarantee acknowledgement. Direct submission and triage remain future work.

## First-release scope

Included: public access without login, responsive discovery, six concept-level learning paths, source-linked media, procedure/preparation surface, three practice formats (initially implemented as a fuller set on SBAR), outcome-mapped knowledge checks, local progress, Skill Passport, local profile, student pilot feedback share and clinical concern report preparation.

Excluded: backend, accounts, cloud sync, AI, student uploads, payments, ads, video hosting, educator sign-off, institution dashboard and claims of clinical competence.

## Success measures

Pilot measures: ability to find a skill; ability to explain a learning outcome and safety boundary; successful Learn → Procedure → Practice → Assess completion on a real Android phone; clarity of feedback; whether students revisit missed outcomes; educator judgement of content alignment; error-report clarity.

Downloads, time-on-screen and quiz scores alone are not evidence of clinical competence.

## Decisions to validate

First institution/programme/year/unit; current approved curriculum and skills-lab guide; qualified reviewer; student device/connectivity profile; learning needs; report intake workflow; educator and institutional adoption requirements.
