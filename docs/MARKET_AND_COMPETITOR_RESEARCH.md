# ClinStep — Market, Competitor and Delivery Research

**Snapshot:** 29 November 2026. Public desk research only; this is not a market-size estimate or proof of willingness to pay.

## 1. Kenya-specific access constraints

A Kenya Methodist University repository record describes a cross-sectional study of 259 nursing students at KMTC Nairobi. It reports that 65.1% faced challenges accessing reliable internet and 50.2% faced challenges accessing a computer. A conducive study space was also a challenge for 53.2% of respondents.

Source: Chebii, Mutinda and Njuguna (2023), *Assessment of Satisfaction with Online Learning Environment Among Nursing Students in Kenya Medical Training College (KMTC) Nairobi*. https://repository.kemu.ac.ke/items/e99f956c-3bbe-40ff-8360-cee88c7c5e60

A 2015 University of Nairobi study of 292 final-year health-sciences students reported 88% smartphone ownership and near-universal use for learning among respondents; barriers included device availability, technical know-how, internet access, app costs and limited device memory. This is older evidence and should not be treated as a current smartphone penetration estimate.

Source: *Use of mobile learning technology among final year medical students in Kenya* (2015). https://pmc.ncbi.nlm.nih.gov/articles/PMC4546722/

**Product consequences**
- Treat Android phones as the primary initial device, but validate actual student device mix.
- Keep core content text-first and avoid autoplay video.
- Compress optional media and provide transcripts.
- Avoid large libraries or heavy animations in the initial experience.
- Design for interrupted sessions and weak connectivity.
- Keep essential learning accessible without accounts.
- Test with real student data bundles and low-end phones, not only developer Wi-Fi.

These studies are local signals from specific cohorts, not nationally representative estimates.

## 2. Clinical simulation design

The WHO Europe guide on simulation in nursing and midwifery education emphasizes planning, implementation and evaluation. Its scenario-planning guidance includes learning objectives, scenario description, roles, equipment, clinical parameters, triggers, exit strategies and debrief points. It also emphasizes trained facilitators and structured debriefing.

Sources:
- WHO, *Simulation Training in Nursing and Midwifery Education* (2018): https://www.who.int/publications/i/item/simulation-training-in-nursing-and-midwifery-education
- WHO technical document: https://iris.who.int/bitstream/handle/10665/345156/WHO-EURO-2018-3296-43055-60253-eng.pdf

ClinStep can adapt the instructional structure without pretending to recreate a physical skills lab. A digital scenario should state its objectives, learner role, context, decision points, feedback, stopping conditions and debrief. It should never claim to assess tactile or psychomotor performance.

## 3. Competitor feature comparison

The comparison below is based on public product pages, not independent product testing.

| Provider | Publicly described strengths | Strategic implication for ClinStep |
|---|---|---|
| Geeky Medics | OSCE guides, checklists, videos, interactive stations, quizzes and virtual patients | Do not compete on a generic checklist catalogue; investigate local curriculum mapping and educator approval |
| Laerdal vSim for Nursing | Browser/tablet virtual patient encounters, expert-authored scenarios, guided learning, feedback and faculty insights | Acknowledge mature simulation competitors; focus initial product on lightweight preparation rather than high-fidelity simulation |
| Oxford Medical Simulation | Virtual reality/virtual patient simulation and institutional learning workflows | Avoid expensive hardware dependency in the initial student product |
| WHO simulation guidance | Educator-oriented planning, objectives, facilitation, debrief and evaluation | Use structured instructional design and debrief rather than quiz-only interactions |

Sources:
- Geeky Medics: https://geekymedics.com/ and https://app.geekymedics.com/
- Laerdal vSim for Nursing: https://www.laerdal.com/products/courses-learning/virtual-simulation/vsim-for-nursing/
- Oxford Medical Simulation: https://oxfordmedicalsimulation.com/
- WHO simulation guide: https://www.who.int/publications/i/item/simulation-training-in-nursing-and-midwifery-education

## 4. Product differentiation hypotheses

Potential differentiation, to be tested rather than assumed:
1. Course/unit/year mapping for a clearly identified Kenyan programme.
2. Educator-reviewed local content with source edition, reviewer and review date visible.
3. A simple Learn → Practise → Assess → Reflect loop, not a disconnected content directory.
4. Mobile-first delivery that tolerates weak connectivity and low storage.
5. Transparent boundaries between digital rehearsal and hands-on competence.
6. Open access to core student learning without forcing account creation.

The first moat is not code. It is trusted, maintained and locally relevant content plus relationships with educators and institutions.

## 5. Market-validation sequence

**Stage A — Problem interviews**
- 10–15 students in one programme and institution.
- Ask about their last skills assessment, what they were expected to do, how they prepared, where they struggled and what resources they used.
- 3–5 clinical educators/lecturers to understand assessment alignment, common learner errors, content review burden and adoption constraints.

**Stage B — Prototype usability**
- 5–8 students using ordinary Android phones.
- Observe without coaching.
- Measure time to start, ability to understand the learning objective, completion of the three stages, understanding of feedback and ability to resume.
- Record connectivity interruptions, text legibility, navigation confusion and accidental taps.

**Stage C — Content pilot**
- One fully reviewed module first.
- Add two more only after the first is validated.
- Compare equivalent pre/post knowledge checks; do not treat them as practical competence scores.
- Collect educator feedback and student repeat-practice behaviour.

**Stage D — Commercial validation**
- Identify actual budget owner and procurement path.
- Test whether the student, parent, training institution or sponsor pays.
- Do not build payment/subscription flows until there is evidence of willingness to pay and a support model.

## 6. What not to build yet

- AI tutor, AI-generated procedure steps or automated clinical approval.
- VR or high-fidelity 3D patient simulations.
- Student uploads of clinical protocols.
- Public discussion forums without moderation.
- Leaderboards, streak pressure or badges that imply competence.
- Subscription/paywall logic before product-market evidence.
- Institution dashboards before an institution commits to a pilot.
- Backend/authentication solely for the appearance of technical sophistication.

## 7. Immediate decisions

1. Select the first programme, institution, year and unit.
2. Secure one qualified clinical educator reviewer.
3. Obtain current curriculum and approved teaching/assessment materials with permission.
4. Confirm student device and connectivity realities.
5. Pick a first learning objective that can be taught safely through digital rehearsal.
6. Run the first student usability test before adding more screens.


## 5. Learning-platform reference: Alison

A review of Alison's public product updates and learner help pages suggests several useful interaction patterns for ClinStep. Alison describes a course structure of Course → Module → Topic → Assessment. Its 2026 dashboard update groups active and completed courses together, simplifies navigation and makes course progress easier to understand. Its 2026 course-page redesign foregrounds learning outcomes, module lists and creator information before enrolment. Its video autoplay update aims to reduce unnecessary interruptions between video topics.

ClinStep should borrow the underlying usability principles, not Alison's visual identity or proprietary content:
- Tell learners what a course covers before they begin.
- Make the sequence and length of lessons visible.
- Keep progress attached to courses rather than presenting detached dashboard statistics.
- Put video and reading material inside the lesson flow.
- Make the next lesson obvious and preserve a clear way back to the course outline.
- Use a distinctive ClinStep identity, not a close visual imitation.

Sources:
- Alison, redesigned learner dashboard (2 June 2026): https://alison.com/press-room/mises-a-jour-nouveautes/alison-launches-redesigned-dashboard-to-help-learners-stay-on-track-and-achieve-their-learning-goals-more-easily
- Alison, redesigned course pages (17 September 2026): https://alison.com/press-room/product-updates-%26-new-features/alison-redesigns-course-pages-to-help-learners-choose-the-right-course-with-confidence
- Alison, course structure and assessment: https://helpcenter.alison.com/en/articles/8206243-how-do-alison-courses-work
- Alison, video autoplay (4 August 2026): https://alison.com/press-room/mises-a-jour-nouveautes/alison-introduces-auto-play-to-make-video-learning-flow-more-naturally

## 6. Seed content and video sourcing

The initial course feed is seeded with healthcare learning themes so the platform is not an empty shell. Two hand-hygiene routes are available and use official WHO YouTube demonstrations:
- WHO: How to handrub? With alcohol-based formulation — https://www.youtube.com/watch?v=ZnSjFr6J9HI
- WHO: How to handwash? With soap and water — https://www.youtube.com/watch?v=3PmVJQUCm4E

The course text links back to WHO's hand-hygiene training tools and key resources. These resources explain the five moments for hand hygiene and the distinction between handrub and handwashing. Other course cards are discovery placeholders with links to relevant public references; they are not presented as completed ClinStep courses.

Sources:
- WHO, IPC training resources: https://www.who.int/teams/integrated-health-services/infection-prevention-control/ipc-training-resources
- WHO, key resources on hand hygiene: https://www.who.int/campaigns/world-hand-hygiene-day/key-resources-on-hand-hygiene
- WHO, hand-hygiene video demonstrations: https://www.youtube.com/watch?v=ZnSjFr6J9HI and https://www.youtube.com/watch?v=3PmVJQUCm4E

## 7. Design and product implications

The first UI iteration has been replaced by a course-led feed and learning room. The next research and implementation work should focus on:
1. Test the course discovery and player journey on small Android screens and slower connections.
2. Verify YouTube embed behaviour and provide a direct watch link as fallback.
3. Add captions/transcripts or written alternatives where publishers provide them.
4. Source each new video from a credible public institution or qualified educator and retain attribution.
5. Build complete study routes only when source material and reviewer status are clear.
6. Validate the interface with healthcare students and a clinical educator before expanding procedure content.


The WHO also provides a free interactive learning game on the five moments for hand hygiene, developed collaboratively by the WHO Infection Prevention and Control Hub, WHO Academy, Marist University and Serious Games Interactive. ClinStep links to the external game rather than copying or rehosting it: https://5mgame.lxp.academy.who.int/ . WHO resource page: https://www.who.int/teams/integrated-health-services/infection-prevention-control/ipc-training-resources
