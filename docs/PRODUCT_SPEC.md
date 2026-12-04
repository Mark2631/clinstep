# ClinStep — Product Specification
Version 0.4 · Programme discovery and student notebook · 30 November 2026

## Product definition

ClinStep is an open-access, mobile-first preparation platform for students across medicine and allied health programmes. Its primary learning unit is a **Skill**: a concept or practical ability a learner needs to understand and rehearse. A Skill connects learning outcomes, lessons, preparation/procedure context, practice, assessment, sources and governance.

ClinStep is not a medical reference substitute, clinical decision-support system, replacement for placement or certification service.

## Product promise

Help healthcare students arrive at supervised practical learning better prepared by making concepts, demonstrations, learning outcomes and study sequences easier to find, understand and rehearse.

Working line: **Learn the skill. Understand the why.**

## Information architecture

- **Home** — one clear entry to continue a Skill or begin a foundation; the learning model is consistent with the Skill room.
- **Explore Skills** — discover by Programme → Discipline → Skill; search lesson content and filter by level.
- **Skill room** — three primary modes and one conditional mode:
  1. **Learn** — concepts, clinical context, retrieval prompts and cited references. Always available.
  2. **Prepare** — reviewed equipment, safety and procedure context. Shown only when reviewed procedure content exists.
  3. **Rehearse** — fictional scenario, branching decision, sequence reconstruction or spot-the-error.
  4. **Check** — outcome-mapped knowledge check with explanatory feedback and an honest result.
- **Review** — a follow-through after Check: item-by-item rationales, missed outcomes and a learner self-rating of confidence saved in the local learning record. A suggested revisit queue uses the latest score and optional confidence rating to recommend 1-, 3- or 7-day intervals. It is a study aid, not a competence judgement or clinical risk score. Push reminders and cross-device scheduling remain unimplemented.
- **My Learning** — continue, saved Skills, Learning record and private study notebook.
- **Profile** — local programme and year preferences.
- **About** — purpose, current scope and governance boundaries.

## Programme discovery

A Programme is the learner's field of study. A Discipline is a subject domain such as infection prevention or patient safety. A Skill is the learning unit. These are separate concepts in discovery.

The active preview tags only the six programme areas already represented in the prototype: Medical laboratory, Public health, Clinical medicine and community health, Medical microbiology, Health records and information management, and Community health development. Other healthcare fields are listed but labelled **coming soon** until relevant content is mapped and reviewed. A broad discovery tag is not proof of curriculum approval by an institution.

## Skill model

Each Skill has stable identity, title, discipline, programme relevance tags, level, estimated time, summary, learning outcomes, governance metadata, optional procedure and safety fields, lessons, practice items, assessment items and references. Existing IDs remain stable to preserve prior browser-local progress.

## Learning and assessment

Practice has three distinct activity types: scenario, sequence reconstruction and spot-the-error. The SBAR Skill is the initial proof of concept for all three.

Every assessment item maps to a learning outcome. Critical-safety classification is never inferred; no current preview item is marked critical without a qualified assessment reviewer. Results separate general knowledge from explicitly designated safety-critical items. Scores do not create a pass/fail, certificate or claim of hands-on competence.

## Student-owned study notebook

Students can create, read, update and delete private notes inside a Skill. Notes are stored only in the current browser, are not cloud-synced or educator-visible, and must never contain patient names, case identifiers, records or identifiable health information. Notes are a personal study aid, not a clinical record.

## Progress and mastery

Lesson progress, assessment results, practice attempts, saved Skill IDs, profile preferences and personal notes remain browser-local. Four states are tracked: not started, studying, knowledge checked and educator observed. The static preview cannot award educator-observed status; that requires a future trusted educator workflow.

## Governance and reporting

A Skill stores author, reviewer, reviewer qualification, version, review date, next review date and publication status. The reviewed badge appears only with a named reviewer, qualification and review date. All current Skills remain student preview / not clinically reviewed.

A learner can prepare a clinical concern with Skill/version, urgency, section and description. The current static product shares or copies this report; it does not submit it to ClinStep or guarantee acknowledgement. Server intake, triage, takedown and notifications remain future work.

## First-release scope

Included: public access without login; programme/discipline/level discovery; six source-linked learning paths; conditional Skill room with three primary modes and optional Prepare; three practice formats in the SBAR proof of concept; outcome-mapped knowledge checks; local progress; Learning record; local profile; private note CRUD; saved Skills; pilot feedback share; clinical concern report preparation.

Excluded: backend, authentication, cross-device sync, AI clinical content, student content publishing, open social/chat, payments, advertising, custom video hosting, educator sign-off and clinical competence claims.

## Success measures

Pilot measures: programme discovery success, search usefulness, completion of Learn → Rehearse → Check, with Prepare shown only for reviewed procedures and Review follow-through on real Android devices, practice-to-assessment use, outcomes revisited, personal note usage, error reports and educator judgement of content alignment. Downloads, time-on-screen and quiz scores alone are not evidence of clinical competence.

## Long-term platform ambition (not current release scope)

The strategic destination is a clinical capability platform that can connect student learning with governed simulation, longitudinal development portfolios, structured competency assessment, supervised placement workflows and workforce development. It must distinguish self-reported learning from simulation evidence, authenticated observed performance and externally issued credentials. The current student preview remains a low-friction learning entry point and must not be described as providing these institutional functions. See `docs/PLATFORM_VISION.md` for the product strategy, research evidence, market landscape, regulatory posture and staged validation plan.

## Decisions to validate

First institution/programme/year/unit; current approved curriculum and skills-lab materials; qualified reviewer; learner device/connectivity profile; which Skill topics matter first; whether cloud sync is needed; direct report intake requirements; educator and institutional adoption.
