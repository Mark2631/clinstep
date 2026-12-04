# ClinStep Product Blueprint
Version 2.0 · 4 December 2026

## Product definition

**ClinStep is a source-governed clinical learning and simulation platform that helps health-professions learners and practitioners repeatedly rehearse communication, clinical reasoning and patient-safety behaviours, then reflect on performance before supervised practice.**

It is not an electronic health record, autonomous diagnostic tool, clinical decision-support system, credentialing authority or replacement for hands-on training. Its role is preparation, deliberate practice, structured feedback and educator-led development.

**Mission:** Make high-quality clinical practice preparation more accessible, repeatable and measurable while keeping clinical content accountable to qualified people and current local guidance.

**Product promise:** Learn the principle. Rehearse the situation. Understand the reasoning. Take the learning into supervised practice.

The system gap is the translation of knowledge into action amid uncertainty, interruptions, teamwork and escalation. Simulation gives learners a repeatable environment to rehearse; it does not by itself eliminate medical error or prove real-world competence.

## Users and needs

- **Learner — student, intern or practitioner:** understand a topic, practise without involving a real patient, receive objective-linked feedback and know what to revisit.
- **Educator / facilitator:** choose or author a scenario aligned to learner level, brief learners, facilitate or review practice and debrief the exercise.
- **Clinical reviewer:** verify accuracy, local relevance, scope, references, safety boundaries and changes between versions.
- **Institution / training lead:** govern learning resources, assign cohorts and understand formative learning needs without confusing digital practice with observed competence.

## Information architecture

### Student-facing navigation

1. **Home:** recommended next step, learning progress, simulation entry and clear preview boundaries.
2. **Explore skills:** source-linked skills, programme and discipline filters, individual learning routes.
3. **Simulate:** scenario library, prebrief, active rehearsal, debrief and local practice history.
4. **My learning:** browser-local lessons, rehearsal history, knowledge checks, notes and suggested revision.
5. **My profile:** optional local preferences.
6. **About ClinStep:** purpose, evidence, governance and pilot feedback.

### Future institution workspace

- **Faculty Studio:** scenario authoring, versioning, review workflow, rubric management and cohort preparation.
- **Cohort view:** assignments, completion and aggregated formative learning themes.
- **Content governance:** source register, reviewer qualifications, approvals, review dates and takedown.
- **Institution settings:** programme mapping, local protocols, roles, retention, privacy and audit policy.

The current Faculty Studio is read-only concept UI. It has no educator accounts, persistent authoring, publishing, cohort analytics or sign-off.

## Learner journey

1. **Discover** — find a skill or scenario by learning need, profession and level.
2. **Learn** — study concise source-linked content and objectives.
3. **Prebrief** — understand role, setting, purpose, objectives, modality and ground rules.
4. **Rehearse** — work through deliberate decisions, cues and defined consequences.
5. **Debrief** — review choices, rationale, uncertainty, missed information and alternatives.
6. **Reinforce** — revisit weak or forgotten concepts through planned practice.
7. **Transfer** — practise in an authorised skills lab or clinical setting with an educator or supervisor.

Digital practice alone does not complete transfer and must not be recorded as hands-on competence.

## Scenario and content model

A scenario is a versioned educational artefact, not an unstructured prompt. Each record should include:

- Identity: stable ID, version, title, summary, discipline, profession, programme and learner level.
- Purpose: educational use, prerequisites and duration.
- Objectives: measurable behaviour and curriculum mapping.
- Prebrief: role, setting, expectations, limitations and psychological-safety rules.
- Case state: fictional facts, allowed transitions, cues, triggers and facilitator notes.
- Decision points: prompt, available evidence, learner action schema and permitted branches.
- Feedback: rationale, objective and approved source.
- Debrief: planned questions, reflection and learning transfer.
- Source register: issuer, title, edition, date, section/page, URL, access date, licence and local applicability.
- Governance: author, qualifications, clinical reviewer, assessment reviewer, version, status, approval and next-review dates, change summary.
- Release controls: jurisdiction, intended institution, limitations, expiry/takedown and accessibility review.

Publication states: Draft → In review → Approved → Published → Needs update → Archived.

A procedure or high-risk scenario cannot be shown as approved instruction until required review gates are complete. A source link alone is not approval.

## AI architecture and boundaries

AI is an interaction layer and drafting assistant, not the authority on clinical truth.

1. **Deterministic scenario engine** owns case facts, patient-state variables, decision points, transitions and permitted outcomes.
2. **LLM role-play adapter** renders approved facts as natural dialogue for a fictional patient or colleague. It may disclose only facts already available in the scenario state.
3. **Retrieval layer** supplies approved and versioned education material relevant to the scenario.
4. **Assessment layer** compares observable learner actions with an educator-approved rubric. The LLM cannot change criterion results, critical-fail rules or approval state.
5. **Debrief layer** supports reflection and directs the learner to reviewed rationales and next practice.
6. **Governance and observability** preserve model, prompt, scenario, source-set and validator versions without collecting patient-identifiable data.

Allowed model use: bounded character dialogue, approved-rationale explanations, draft scenario variations for review, and formative reflection summaries.

Prohibited model use: inventing or modifying case facts, providing real-patient treatment advice, publishing or approving content, determining competence, issuing credentials, fabricating citations, or processing patient records without a separately approved legal, privacy and security architecture.

Before a live model: server-side calls only; no browser secrets; provider-agnostic adapter; structured output validation; scenario state outside the model; retrieval restricted to approved sources; prompt-injection and out-of-scope tests; safe fallback; rate limits; privacy-preserving logs; human review; and a fully usable non-AI path.

A 2026 systematic review of GenAI-supported virtual patients reported promising feasibility and learner acceptance, but also short interventions, heterogeneous designs and limited underpinning educational theory. That supports controlled formative experimentation, not claims of proven competence or patient-harm reduction.

## Immersive technology strategy

- **Release 1:** mobile-first 2D scenarios and structured interaction.
- **Release 2:** voice for history-taking, handover and communication practice.
- **Release 3:** selected 3D models for anatomy, spatial relationships and equipment orientation.
- **Release 4:** AR where contextual spatial understanding is essential.
- **Release 5:** VR for high-value environmental and team scenarios, ideally connected to a simulation lab.

Each modality must be justified by learning objectives, accessibility, hardware reach, cost and evidence of transfer. VR is optional, not a requirement for participation.

## Educator and institutional experience

The future Faculty Studio should support scenario briefs, objective authoring, source registration, separate clinical and assessment review, version comparison, takedown, cohort assignment, facilitation and debrief materials. It must distinguish learner self-report, digital formative practice, observed practice and verified sign-off. Aggregated insights need minimum cohort-size safeguards.

## Trust, privacy and safety

- Default to synthetic cases and no patient data.
- Keep the student product no-login and browser-local until a real pilot justifies identity and sync.
- Separate learning records, simulation attempts, observed practice and formal credentials.
- Show source, reviewer, version and next-review metadata.
- Provide keyboard, screen-reader, caption and reduced-motion support.
- Design for low bandwidth, low-cost Android and resumable sessions.
- Obtain Kenyan regulatory and data-protection advice before facility deployment, health-data processing or care-system integration. Applicability depends on intended purpose and actual deployment.

## First release

Included: six existing student-preview Skills, local-first learning record, Simulation Studio, one deterministic fictional communication scenario, prebrief, explicit response checking, objective-linked feedback, debrief, local practice history, read-only Faculty Studio governance preview and responsive UI without an AI dependency.

Excluded: live LLM dialogue, AI scoring, patient records, clinical decision support, diagnosis/treatment advice, approved procedures, competence certification, educator accounts, authoring persistence, institution analytics, cloud sync, voice, AR, VR and EHR/facility integration.

Release gates: software and browser checks pass; mobile and keyboard testing; qualified educator review of the scenario and rubric before claiming approved teaching; intended-learner usability pilot; privacy, security and regulatory assessment before backend or institutional rollout.

## Validation metrics

Measure scenario completion and abandonment, feedback clarity, objective alignment, change across repeated attempts (formative only), delayed retention, student and educator usefulness, educator authoring/review time, assessor agreement when a validated rubric exists, supervised transfer in a properly designed study, accessibility and low-bandwidth completion. Do not claim fewer adverse events without appropriately designed real-world evaluation.

## Commercial hypothesis

Initial buyers may be health-professions training institutions and hospital education/simulation departments. Possible paid products include reviewed scenario libraries, Faculty Studio, cohort workflows, curriculum mapping and support; student access can remain open or freemium. This is an unvalidated hypothesis. Confirm the workflow, budget owner, procurement and willingness to pay before building multi-tenant infrastructure.

## Design principles

Calm high-trust visual language; navy and blue for structure; warm neutral reading surfaces; sparing coral; clear hierarchy; generous whitespace; concise information density; large mobile targets; separate context, action, feedback and rationale; persistent governance labels; intentional empty, error, offline and resumed states.

**ClinStep should make practice more available without making clinical authority less accountable.**
