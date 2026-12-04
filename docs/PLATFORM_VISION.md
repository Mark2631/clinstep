# ClinStep — Platform Vision & Product Strategy
Version 1.0 · 3 December 2026

## Executive direction

ClinStep's long-term opportunity is larger than a student learning application. The proposed destination is a **clinical capability infrastructure platform**: a trusted system that helps healthcare education providers and health-service organisations develop, observe, document and improve workforce capability over time.

The product should connect the journey from education to supervised practice, verified workplace capability, continuing development and organisational workforce insight. It should not become an electronic health record, autonomous clinical decision-support tool or substitute for professional regulation.

**North-star outcome:** make it easier for health systems to know what people have been prepared to do, what they have actually demonstrated under appropriate supervision, where capability gaps exist, and what development should happen next.

This is a strategic direction, not a claim that ClinStep currently provides institutional competency verification.

## Why this problem matters

- WHO's *State of the Health Workforce in Africa 2026* projects a needs-based shortage of 5.85 million health workers in the African Region by 2030, with a potential shortage of 6.28 million by 2035 under the report's baseline projections. The report also describes a nursing personnel deficit that widens through 2035. Workforce planning, graduate absorption, training capacity and retention are linked problems, not isolated education issues. Source: https://www.afro.who.int/sites/default/files/2026-05/State%20of%20the%20Health%20Workforce%20in%20Africa%202026.pdf
- WHO's 2026 landscape analysis of digital-health competency frameworks identifies a need to define and apply digital-health competencies across professional, educational and organisational contexts. Source: https://www.who.int/publications/i/item/9789240119765
- The WHO Africa report also shows why ClinStep must not frame the problem as training alone: it estimates 137,371 nursing graduates annually, while the practising nursing stock grew by 43,894 between 2022 and 2024, and identifies low recruitment and absorption as likely contributors. Education, employment absorption, retention and capability development are related but distinct system problems. Source: https://www.afro.who.int/sites/default/files/2026-05/State%20of%20the%20Health%20Workforce%20in%20Africa%202026.pdf
- A 2026 scoping review of AI-enabled clinical competency assessment found a growing but immature evidence base: 21 studies and 20 systems, mostly pilots or feasibility work, concentrated in high-income academic settings and commonly used for formative practice rather than formal assessment. This is a reason to build measurable validation into the product, not to market AI scoring as established competency verification. Source: https://mededu.jmir.org/2026/1/e92826
- WHO's Digital Health Strategy 2020–2027 explicitly frames digital health as requiring aligned financial, organisational, human and technological resources. Source: https://www.who.int/publications/i/item/9789240116870

## The product system

### 1. ClinStep Learn — knowledge and deliberate practice
Audience: students, interns and practicing professionals.

- Programme- and role-aligned learning pathways.
- Source-linked concepts, lessons, demonstrations and formative checks.
- Branching fictional cases, communication simulations, sequence practice and error recognition.
- Adaptive revision based on observed learning gaps, with transparent explanations.
- Low-bandwidth and offline-first access to approved learning materials.

This is the current product foundation. Keep it useful without mandatory accounts.

### 2. ClinStep Simulate — realistic, governed practice
Audience: learners, educators and training centres.

- Structured simulated-patient encounters with explicit learning objectives, role/context, information boundaries, decision points, feedback and reflection.
- Multi-turn scenarios where learner actions change what happens next, within reviewed scenario boundaries.
- Team-based scenarios for handover, escalation, teamwork and communication.
- Skills-lab preparation, station practice and OSCE rehearsal.
- Facilitator controls, scenario reset, debrief guides and cohort sessions.

Simulation must be clearly distinguished from patient care. AI may support role-play and feedback only within a fixed, reviewed scenario specification. It must not invent a diagnosis, prescribe treatment or silently change the clinical facts. Every AI-generated evaluation should be explainable, reviewable and labelled formative unless a qualified institution has validated a specific assessment use.

### 3. ClinStep Portfolio — evidence of development
Audience: students, graduates and professionals.

- A longitudinal learning and development portfolio.
- Evidence records for learning, simulation, reflection, courses and supervised observations.
- Clear evidence provenance: who recorded it, what was observed, where, when, against which rubric and which rubric version.
- Learner-controlled sharing and correction requests.
- Exportable portfolio for placement, progression or employment applications.

A portfolio is not a licence, registration, qualification or proof of independent clinical competence. A self-reported activity must never be presented as an educator-verified observation.

### 4. ClinStep Assess — structured competency assessment
Audience: educators, assessors and institutions.

- Configurable outcome blueprints and assessment plans.
- OSCE/station authoring, structured rubrics and assessor guidance.
- Direct observation workflows with authenticated assessors and auditable sign-off.
- Multiple observations across settings and time; remediation and reassessment.
- Reliability checks, assessor calibration and moderation records.
- Separate reporting for knowledge, simulation performance, observed practical performance and professional behaviours.

High-stakes use requires institution-approved standards, trained assessors, standardized conditions, validated rubrics and due process. Never use a single AI score or a single multiple-choice score to certify clinical competence.

### 5. ClinStep Practice — placement and supervision operations
Audience: universities, colleges, hospitals and placement sites.

- Placement planning, rotation schedules and capacity visibility.
- Student/preceptor/site matching and role-based access.
- Learning objectives and expected experiences for each placement.
- Supervision records, feedback, attendance and escalation of placement concerns.
- Preceptor workload and sign-off queues.
- Institution-approved forms and placement completion reports.

This module is a future option, not an assumed gap. Kenya already has public-facing products such as ClinPlacer and CAP that describe placement coordination, rotation scheduling, student tracking and digital logbooks. ClinStep should investigate interoperability and capability-assessment gaps before attempting to compete in placement operations. Build placement scheduling only if interviews reveal a specific underserved workflow and a pilot partner validates it.

### 6. ClinStep Workforce — organisational capability intelligence
Audience: hospitals, health networks, NGOs, county health departments and workforce planners.

- Role- and unit-based competency frameworks.
- Onboarding, preceptorship, return-to-practice and continuing professional development programmes.
- Credential, training and competency renewal reminders.
- Aggregated skills-gap views by cadre, unit, location and time.
- Training demand, supervisor capacity and development-programme reporting.
- Workforce development planning that separates completed training from demonstrated capability.

Do not create simplistic employee rankings or use unvalidated scores for hiring, discipline, deployment or promotion. Workforce analytics should support development and safe staffing decisions, with human governance and context.

### 7. ClinStep Evidence — clinical education content and standards operations
Audience: content authors, clinical reviewers, professional bodies and institutions.

- Versioned content registry with source, licence, author, reviewer, qualification and review date.
- Curriculum and competency framework mapping.
- Review queues, change logs, expiry reminders, safety reports and withdrawal workflows.
- Structured item banks and assessment blueprints.
- Content-quality and evidence-gap dashboards.
- Institutional variants without silently overwriting the global source record.

This is the trust layer that makes the rest of the platform credible.

## Learning science and assessment evidence

The learning engine should use evidence-informed educational methods, while being precise about what each method can demonstrate:

- Retrieval practice: prompt learners to recall concepts before showing explanations. A 2025 state-of-the-art review in health professions education describes retrieval practice as a robust learning strategy for memory and comprehension. https://pubmed.ncbi.nlm.nih.gov/40723757/
- Distributed practice: revisit material across time rather than relying on one concentrated session. A 2026 systematic review and meta-analysis covering 21,415 learners reported improved objective test performance with spaced repetition compared with standard study approaches. The authors also call for more work on long-term outcomes and optimal delivery. https://pubmed.ncbi.nlm.nih.gov/41601436/
- Simulation spacing: do not assume that better recall or repeated simulation automatically improves patient outcomes. A 2025 systematic review found possible retention advantages for some spaced simulation outcomes, but no included studies demonstrated improvements in patient care practices or patient outcomes. https://pubmed.ncbi.nlm.nih.gov/41347740/
- Competency alignment: map learning outcomes and assessments to a locally approved programme framework. WHO's Global Competency and Outcomes Framework for UHC identifies people-centredness, decision-making, communication, collaboration, evidence-informed practice and personal conduct as broad domains for competency-based health-worker education. https://www.who.int/publications/i/item/9789240034662

Product implications:
1. Use retrieval practice, outcome-mapped feedback and suggested spaced revisit schedules in the student learning loop.
2. Treat interval selection as a transparent study recommendation, not a validated prediction of forgetting, clinical risk or competence.
3. Keep knowledge checks, simulation performance and educator-observed practice as separate evidence types.
4. Validate learning gains with pre/post measures and delayed retention checks; do not claim improved clinical performance or patient outcomes without appropriate studies.
5. Use educator-reviewed scenarios and rubrics for any higher-stakes assessment; automated scoring must not silently become a credential.

## Assessment validity and simulation quality

A platform that records performance evidence must be more rigorous than a platform that displays quiz scores. Assessment must begin with a defined intended interpretation and use, not with a scoring widget.

The evidence base gives several warnings:
- A systematic review of technology-enhanced simulation assessment found that validity evidence was sparse and concentrated in particular specialties and assessment types; many studies had important methodological and reporting limitations. https://pubmed.ncbi.nlm.nih.gov/23619073/
- The NCBI Bookshelf review on validating simulation assessment tools distinguishes knowledge/application measures from observed performance methods such as OSCE, Mini-CEX and DOPS. It emphasises alignment with learning objectives, reliable scoring and multiple methods for complex competence. https://www.ncbi.nlm.nih.gov/sites/books/NBK560531/
- A 2025 scoping review of communication-skills assessment found varied validity evidence across OSCE and other simulated performance assessments, with inter-rater reliability and internal structure commonly reported but not interchangeable with complete validity arguments. https://bmjopen.bmj.com/content/15/9/e096799

Product requirements:
1. Every assessment has a declared purpose: formative practice, progress feedback, selection, credentialing or another explicit use. Do not reuse a formative tool for high-stakes decisions without new validation.
2. Map tasks and items to the intended construct and curriculum outcomes. Record blueprint coverage and identify under-represented outcomes.
3. For simulated performance, retain scenario version, learner instructions, environment, rubric version, assessor identity/role, timestamps, accommodations and any technical interruption.
4. Rubrics must define observable behaviours and rating anchors. Train assessors, pilot the rubric, examine inter-rater agreement and document disagreements.
5. Use multiple observations, tasks and contexts before drawing conclusions about broad clinical capability. A single scenario, a single checklist or a digital score cannot establish general competence.
6. Keep formative feedback separate from summative decisions. Provide a transparent correction, appeal and reassessment path for consequential outcomes.
7. Evaluate fairness across cadre, language, disability, device quality and access to prior learning resources. Monitor differential performance before using results for progression decisions.
8. Report evidence limitations alongside any aggregate score. Do not market reliability statistics as proof of validity or patient benefit.

ClinStep's first simulation experiences should remain low-stakes formative learning. High-stakes assessment, OSCE administration, educator sign-off and credentialing require a validated assessment programme, qualified assessors, governance and institutional authority.

## The shared capability record

The core data model should distinguish these concepts rather than collapse them into a single progress percentage:

1. **Learning activity:** what someone studied or completed.
2. **Knowledge evidence:** responses to a defined knowledge assessment.
3. **Simulation evidence:** actions and decisions inside a specified simulation.
4. **Observed performance:** an authenticated assessor's observation against a defined rubric.
5. **Credential:** an external qualification or registration verified against an authoritative issuer where legally and technically possible.

Each record must carry identity, role, context, timestamp, source, framework/rubric version, assessor provenance where relevant, status, expiry/review rules and correction history. Evidence can be incomplete, disputed, expired or superseded. Do not silently convert one evidence type into another.

## Architecture direction

Build a modular monolith first, with explicit domain boundaries and stable contracts. Do not split into microservices before independent scaling, ownership or regulatory boundaries justify it.

Proposed domains:
- Identity, organisation and access control.
- Programme, curriculum and competency frameworks.
- Learning content and delivery.
- Simulation runtime and scenario definitions.
- Assessment plans, attempts, rubrics and moderation.
- Portfolio and evidence provenance.
- Placement and supervision.
- Workforce programmes and analytics.
- Content governance, audit and safety reporting.
- Notifications, exports and integrations.

Cross-cutting requirements:
- Role- and organisation-scoped authorization; least privilege by default.
- Immutable audit events for publication, approval, assessment sign-off and evidence changes.
- Versioned competency frameworks, content, rubrics and scenarios.
- Tenant isolation and institution-controlled retention.
- Data minimisation, encryption, secure backups and incident response.
- Accessible mobile UX and low-connectivity operation.
- Interoperability through documented APIs and standard data formats; evaluate FHIR only where actual health-information exchange is needed.
- Export, portability and deletion workflows appropriate to the record type.
- Observability and operational recovery.

The existing static-first student preview remains a separate low-friction entry point. Add accounts and backend services only when a real multi-user workflow requires them. The localStorage record is not a suitable foundation for educator sign-off, identity, shared portfolios or institutional reporting.

## Kenya-first trust and regulatory posture

The first institutional discovery market should be Kenya, while keeping the product model adaptable to other jurisdictions.

Relevant primary sources to review with qualified counsel and institutional partners:
- Kenya Digital Health Act No. 15 of 2023 and the Digital Health Agency's current certification framework and standards: https://www.dha.go.ke/publications
- The Digital Health (Data Exchange Component) Regulations, Legal Notice 77 of 2025. Regulation 2 defines a digital health solution to include provision of education and training support for e-Health initiatives: https://new.kenyalaw.org/akn/ke/act/ln/2025/77/eng@2025-04-11/source
- The Digital Health (Health Information Management Procedures) Regulations, Legal Notice 76 of 2025, including provisions on certification of digital health solutions: https://www.dha.go.ke/uploads/The_Digital_Health_Health_Information_Management_Procedures_Regulations_2025_d3437d6834.pdf
- Kenya Data Protection Act 2019, including data-protection-by-design and rules for processing health data: https://kenyalaw.org/akn/ke/act/2019/24/eng%402022-12-31
- Kenya's current health-sector legislation and applicable professional regulator requirements.

Important classification caution: Legal Notice 77 of 2025 expressly includes education and training support for e-Health initiatives within its definition of a digital health solution. This does not, by itself, settle whether every general health-professions learning platform falls within the applicable certification and data-exchange obligations; the statutory wording, intended purpose, users, functionality, data processed and integrations must be assessed together. Do not assume ClinStep is exempt because it is educational, and do not assume every student learning feature automatically triggers the same requirements as a clinical service-delivery system. Obtain a written Kenya-specific regulatory opinion before institutional deployment, processing health data, connecting to health systems or expanding into e-health workforce operations. Determine applicable Digital Health Agency certification, data-controller/processor registration, impact assessment, security and interoperability requirements.

Initial product rule: use fictional or properly de-identified learning cases only. Do not collect patient-identifiable data, patient records, treatment decisions or clinical workflow data in the student preview.

## Market landscape and differentiation

The market is not empty, and several products already span multiple parts of this problem:

| Category / example | Publicly described capabilities | Strategic implication |
|---|---|---|
| Compassly | Competency libraries, role-assigned requirements, supervised assessment/sign-off, preceptorship programmes, lifelong learning passport, certificates, expiry/renewal and organisation-level reporting. Its public pages describe 20,000+ clinical staff users. Sources: https://www.compassly.com/ and https://www.compassly.com/competencies | Do not position competency passports, sign-off or renewal as novel features. Study its evidence provenance, permissions, portability and mobile workflows. |
| Exxat Prism | Clinical placement/student management, student learning activities and competency management mapping didactic and experiential assessments to frameworks. Sources: https://help.exxatprism.com/hc/en-us/articles/32019646426257-Competency-Framework-Configuration-and-Management and https://help.exxatprism.com/hc/en-us/articles/15910072618513-Overview-of-Student-Page | Placement operations and curriculum competency mapping are established categories. Understand their institutional integration depth and target-market fit. |
| ClinPlacer (Kenya) | Publicly describes placement requests, facility capacity, rotation planning, student tracking/logbooks, supervisor workflows, audit trails, reporting and an AI-assisted master rota. Sources: https://clinplacer.com/ and https://clinplacer.com/features | This is a direct local competitor in clinical placement operations. Do not build a generic placement scheduler as ClinStep's initial wedge. Investigate real customer adoption, implementation quality and capability gaps; consider integration rather than replacement. Marketing claims are not independently verified here. |
| Centralized Attachments Portal (CAP) (Kenya) | Publicly describes placement/attachment coordination, digital logbooks, supervisor sign-off, clinical rotations and academic clearance. Source: https://gitea.attachments.co.ke/horizon | Another local product in the placement/logbook category. Validate whether it overlaps with the same buyers and workflows; do not assume its market share or customer count. |
| HealthStream | Workforce education, competency management and clinical judgment assessment; its November 2026 product update describes a planned competency passport and configurable frameworks for early 2027. Source: https://community.healthstream.com/viewdocument/clinical-development-notification-2026-11-november | Expect established enterprise vendors to keep expanding into longitudinal capability records. |
| Body Interact | Screen-based virtual patients, AI-driven conversations, evolving physiology, large scenario libraries and performance analytics. Sources: https://bodyinteract.com/virtual-patient-simulator/ and https://web.bodyinteract.com/WebGL/ | Clinical reasoning simulation is an established, sophisticated category. Do not promise high-fidelity AI patient simulation without a clinically validated scenario engine and substantial content investment. |
| Laerdal SimCapture | Simulation session capture, OSCE workflows, assessment/evaluation, video debriefing and simulation-centre management. Source: https://laerdal.com/simcapture/ | Simulation operations, debrief and performance analytics already have mature enterprise offerings. A lightweight student-first simulator should complement, not imitate, a full simulation-centre platform. |
| Oxford Medical Simulation | VR and screen-based clinical simulations, autonomous practice, scenario debriefs, framework alignment and cohort analytics. Source: https://oxfordmedicalsimulation.com/en-gb/platform/ | Immersive scenario training and analytics are competitive areas; ClinStep needs a distinct low-cost, low-bandwidth use case rather than a weaker VR clone. |
| Other clinical education management vendors | Exxat, Trajecsys, Typhon, eMedley and CORE are identified in the clinical/experiential education management category, including placement coordination, student competency tracking, fieldwork assessment and compliance documentation. Source: https://www.cbinsights.com/esp/healthcare-%26-life-sciences/health-data-%26-analytics/clinical-%26-experiential-education-management-software | Build a feature-by-feature and procurement comparison only after interviewing target institutions; public marketing pages do not establish implementation quality or local adoption. |

ClinStep should not claim an uncontested market or a unique end-to-end concept. In Kenya, placement coordination is already directly addressed by ClinPlacer and other attachment/logbook platforms; internationally, competency passports and workforce development are addressed by Compassly and HealthStream, while Exxat covers academic/experiential competency tracking. ClinStep's strongest initial differentiation hypothesis is therefore **clinical capability development**: high-quality, locally governed simulation, clinical reasoning rehearsal, outcome-aligned assessment and evidence of learning that can complement existing placement systems. The larger platform can connect this development evidence to supervised observations and workforce development through integrations, rather than duplicating scheduling and logbook products by default.

Potential differentiation hypotheses to test:
- One coherent data model across student learning, simulation, clinical placement and employed-workforce development.
- Support for multiple cadres and locally governed competency frameworks rather than a medical-student-only experience.
- Low-bandwidth and intermittent-connectivity workflows designed for lower-cost Android devices and shared devices.
- Portability of learner-owned evidence without weakening the institution's authority over its own sign-offs.
- Transparent provenance, reviewer governance and auditability without enterprise-scale implementation burden.

These are hypotheses, not proven advantages. Validate them through competitor demos, user interviews, procurement research and paid pilots.

## Business model hypotheses

Validate willingness to pay separately by buyer:
- Free learner access for foundational learning and selected simulations.
- Institutional subscription for content governance, cohorts, educator tools, assessment and placement operations.
- Facility subscription for onboarding, preceptorship, competency renewal and workforce dashboards.
- Paid content development and implementation services only where institutions request them and authorship/licensing is clear.
- Grants or partnerships for validated open educational resources and low-resource training pilots.

Do not monetize learner data, sell individual competency scores, or make access to essential safety information depend on payment.

## Validation strategy and success measures

Start with one programme, one institution and one tightly scoped learning/assessment workflow.

Research before building:
1. Interview students, lecturers, clinical instructors, placement coordinators, preceptors, department heads, HR/workforce leads and regulators.
2. Map the actual workflow, current forms, delays, duplicate data entry, approval steps and existing software.
3. Identify who experiences the problem, who owns the budget, who approves procurement and who bears implementation/support costs.
4. Obtain permission to use curricula, assessment rubrics and any institutional content.
5. Co-design a prototype with users and test on real low-end Android devices and unreliable networks.

Measure:
- Time to prepare and run an assessment or placement workflow.
- Completion and abandonment by task.
- Educator time spent on administration.
- Agreement between trained assessors using the same rubric.
- Quality and completeness of evidence records.
- Learner improvement on defined outcomes, with appropriate study design.
- Retention of learning and transfer to supervised practice where ethically and methodologically measurable.
- Accessibility, offline reliability and support burden.
- Institution renewal and willingness to pay.

Do not claim reduced patient harm, improved clinical outcomes or workforce productivity without suitable evaluation and evidence.

## Strategic sequence

### Stage A — Make the current student product dependable
- Finish the existing product-system rebuild.
- Validate the learning loop with one qualified educator and a small student cohort.
- Complete mobile, accessibility, low-connectivity and content-quality testing.
- Maintain transparent governance and formative assessment boundaries.

### Stage B — Prove one institutional workflow
Choose one: educator-reviewed content publishing, structured assessment, or supervised placement evidence. Select based on interviews and a willing pilot partner. Do not build all three simultaneously.

### Stage C — Build the trusted evidence layer
Introduce secure identity, roles, organization tenancy, audit trail, versioned frameworks, consent/sharing controls and verified assessor provenance. Complete threat modelling and privacy impact work before launch.

### Stage D — Expand across the workforce lifecycle
Connect student portfolio, graduate transition, facility onboarding, preceptorship and continuing development. Add workforce analytics only after evidence quality and governance are established.

### Stage E — Interoperate and scale
Build institution and regulator integrations only with documented requirements, agreements, security review and appropriate standards. Expand country-by-country with local framework mapping and regulatory assessment.

## Non-negotiable product principles

- Safety before feature breadth.
- Human accountability for clinical approval and high-stakes decisions.
- Evidence provenance over gamified scores.
- Separate learning, simulation, observed performance and credentials.
- No fabricated clinical sources, reviewer identities or institutional endorsements.
- Privacy by design; no patient data in learning products by default.
- Open access to core learning where feasible.
- Accessible, low-bandwidth, mobile-first delivery.
- No claims of accreditation, certification, competence or clinical impact without the relevant authority and evidence.
