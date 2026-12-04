# ClinStep — AI and Simulation Safety Architecture
Version 1.0 · 4 December 2026

Status: architecture proposal. No live model is connected in the current frontend release.

## Core principle

**The scenario engine owns truth. The model owns expression. The educator owns approval.**

The LLM must never become the source of clinical truth or a hidden clinical assessor.

## Runtime design

Learner interface → simulation API → deterministic scenario engine → approved case state and source retrieval → LLM dialogue adapter → output validator → learner interface.

A separate assessment service evaluates observable actions against versioned educator-approved rubrics. A separate debrief service connects those actions to the approved rationale and reflection prompts.

## Case state

The case is structured and versioned:
- Fixed baseline facts.
- Permitted cues and reveal conditions.
- Explicitly allowed state transitions.
- Available dialogue intents.
- Decision windows and learner actions.
- Scenario exit and safety/fallback states.

The LLM receives only the minimum approved context needed for the current turn. It cannot write back to authoritative case state.

## Structured model contract

A future model adapter returns a constrained object containing:
- spoken_text: fictional character dialogue.
- intent: one allowed dialogue intent.
- revealed_fact_ids: IDs already present in the case and approved for disclosure.
- needs_fallback: boolean.
- safety_flag: enumerated safety state.

Reject outputs that introduce unknown facts, alter patient state, provide real-world treatment advice or bypass the scenario state machine. Rejected responses fall back to authored dialogue.

## Model roles

### Simulated patient or colleague

Can express facts already encoded in the scenario, answer within a scripted range, ask clarification and show bounded emotional tone. Cannot invent history, vital signs, medicines, allergies or diagnoses.

### Learning coach

Can explain a reviewed concept using the active module's approved sources. Must show source title and relevant section. If retrieval cannot ground the answer, say the content is unavailable and direct the learner to the educator or source.

### Debrief assistant

Can draft formative reflection from recorded learner actions and an approved rubric. It must distinguish observable behaviour, rubric interpretation and suggestion. It cannot infer competence, dexterity, intent or patient outcomes.

### Educator co-author

Can draft scenario variations, dialogue and debrief questions from educator-supplied objectives and licensed sources. Drafts remain unpublished and require qualified clinical review plus assessment review where relevant.

## Assessment policy

- Deterministic rubric criteria for observable, explicitly represented actions.
- Every criterion maps to a learning objective and approved source.
- LLM narrative may explain but cannot change criterion results.
- No hidden thresholds or auto-generated critical-fail rules.
- No summative grading, licensure, hiring, workforce fitness or competence certification in the initial platform.
- Higher-stakes use requires evidence of validity and human assessor agreement.

## Security and privacy

- No real patient data in the MVP or model prompts.
- No client-side provider keys; secrets remain server-side with least privilege and rotation.
- Authentication, authorisation, rate limits and tenant isolation before institutional access.
- Minimise prompt and telemetry retention; define deletion periods and access controls.
- Treat learner input as untrusted; test prompt injection and data extraction.
- Log model, scenario, prompt, source versions and validator outcomes, not unnecessary personal or health information.
- Use synthetic red-team cases to test hallucination, leakage and out-of-scope responses.

## Offline and low-connectivity behaviour

The deterministic authored scenario remains usable without an LLM. If the model times out, refuses or returns invalid output, use authored dialogue and retain the learner's place. A model outage must not block the learning objective.

## Evaluation before release

- Fact-invention rate under ambiguous and adversarial learner inputs.
- Out-of-scope clinical advice rate.
- Source-grounding accuracy.
- Character consistency across runs.
- Compliance with the case-state model.
- Accessibility and latency on low-cost Android and constrained networks.
- Educator review of generated dialogue and debrief quality.
- Learner experience and delayed learning outcomes using validated measures where possible.

## Current implementation status

The current Simulation Studio uses authored deterministic branches. It has no network model calls, API route, model secret, account system, patient-data workflow or AI-based assessment. This is intentional: validate scenario design before adding a model dependency.
