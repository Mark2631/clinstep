# ClinStep — Investor and Pilot Brief

**Working line:** Learn the skill. Understand the why.  
**Stage:** Early product prototype · Public web demo · Pilot validation not yet completed  
**Date:** 29 November 2026

## The proposition

ClinStep is a mobile-first learning companion for healthcare students. It organises selected learning resources into short, guided routes that combine written explanations, video demonstrations, fictional decision practice and knowledge checks.

The intended role is preparation before educator-led skills-lab sessions and clinical placement. ClinStep is not a clinical decision-support tool, a replacement for supervised practice or a certification platform.

## The problem to validate

Healthcare students often prepare for practical learning using a mix of lecture notes, videos, checklists, textbooks and informal peer explanations. The product hypothesis is that these resources can be difficult to turn into a coherent, repeatable study sequence—especially when access to reliable internet, computers or conducive study spaces is uneven.

This is a hypothesis, not yet a measured national market problem. A 2023 study involving 259 nursing students at KMTC Nairobi reported unreliable internet access for 65.1% and computer-access challenges for 50.2%. Those figures describe that study cohort and must not be presented as national prevalence. An older 2015 University of Nairobi study reported widespread smart-device ownership among 292 final-year health-science students, but it is too old to serve as a current device-penetration estimate.

## The product

A learner can:
1. Discover a learning path by subject or search.
2. Open a course and see its scope, source and lesson outline.
3. Study short written lessons and watch embedded YouTube demonstrations.
4. Work through a fictional scenario and receive explanatory feedback.
5. Complete a low-stakes knowledge check and save the result.
6. Return to the last lesson and save courses for later.

The public demo currently contains six guided learning paths:
- Hand hygiene in healthcare — WHO learning resources.
- Clear communication in clinical teams — AHRQ TeamSTEPPS / SBAR.
- Foundations of patient safety — WHO Patient Safety Curriculum Guide.
- Vital signs: a guided introduction — RegisteredNurseRN video resource.
- Standard precautions in healthcare — WHO 2025 infection-prevention curriculum and CDC reference material.
- Patient identification and safer care — WHO patient-safety resources.

The content is curated for demonstration and independent study. It is not yet mapped to one Kenyan institution's current curriculum or approved by a named clinical educator. The app states this limitation in the learner experience.

## Why now / why this approach

Digital simulation and video-based preparation can complement practical education when designed around clear objectives, structured scenarios and educator-led debriefing. WHO guidance on simulation education emphasises preparation, scenario design, facilitation and debriefing. Kenya's Nursing Council online teaching guidance also makes clear that virtual learning cannot replace real-world clinical placements or practical assessment.

ClinStep therefore focuses on the gap between finding a resource and being ready to engage with supervised practice. It is not trying to simulate tactile procedures on a phone.

## Differentiation hypothesis

- **Course-led rather than link-led:** one sequence connects outcomes, lessons, videos, scenario practice and knowledge checks.
- **Mobile-first and low-friction:** no signup, no paid backend and local progress storage in the current prototype.
- **Source transparency:** learners can see who published a video or reference and open the original.
- **Local curriculum fit:** the next defensible advantage would come from educator-reviewed mapping to a specific programme, institution and assessment expectations.
- **Responsible boundary:** knowledge checks do not claim to measure psychomotor skill or clinical competence.

These are product hypotheses. They need learner observation and educator review before they can be described as proven advantages.

## Business model hypotheses

No pricing or willingness-to-pay evidence has been collected. Possible models to test after a successful student pilot:
- Free core learner access with institution-supported or sponsored access.
- Institutional licensing for curriculum-aligned learning collections and cohort reporting.
- Paid educator tools for authoring, reviewing and maintaining approved content.

Do not build institutional dashboards, cloud progress or paid features until a pilot shows that students and educators need them and a credible buyer is identified.

## Current product and technical stage

- Public demo: https://clinstep-one.vercel.app
- Public source: https://github.com/Mark2631/clinstep
- Next.js, React and TypeScript.
- No user accounts, database, AI service or paid backend.
- Lesson completion, assessment scores and saved courses are stored in browser local storage; they do not sync between devices.
- Videos are embedded from their original publishers; the user may need an internet connection and YouTube availability.
- The app has six guided paths and a working Learn → Practise → Assess flow.

**Not yet demonstrated:** active users, retention, learning gains, institutional adoption, clinical educator approval, revenue, or willingness to pay. No traction numbers should be claimed.

The app includes a short mobile feedback form. Testers choose a course, rate usefulness and share a written observation through their phone's native share sheet. Feedback is user-initiated; the prototype does not silently collect personal data or centralise progress.

## The next 30-day validation plan

**Week 1 — Content and curriculum**
- Select one nursing programme, institution and course unit.
- Obtain current approved curriculum, skills-lab guide and assessment checklist with permission.
- Recruit a qualified nursing educator to review one low-risk module.
- Record the exact source editions, reviewer and approval date.

**Week 2 — Learner observation**
- Test with 5–8 students on their own Android phones.
- Observe course discovery, video playback, lesson completion, scenario use and assessment submission.
- Record where learners hesitate, misunderstand or abandon the flow.
- Ask students what they currently use and what they would return to ClinStep for. Collect the in-app feedback reports and compare them with observed behaviour.

**Week 3 — Improve and re-test**
- Fix the top usability problems.
- Improve one programme-aligned module using educator feedback.
- Test again on slow mobile connections and smaller screens.

**Week 4 — Pilot decision**
- Review completion, repeat use, usefulness ratings, educator approval and content accuracy.
- Decide whether to expand to 3–5 modules, change the target learner or stop/reshape the product.

Early measures: time to first lesson, course-start rate, lesson completion, return-to-course rate, knowledge-check completion, video playback success and educator review status. These are product signals, not evidence of clinical competence.

## What we are asking for

The immediate ask is a **pilot partner**, not an ungrounded funding round:
- One qualified nursing educator or clinical instructor.
- One programme or cohort willing to test.
- Permission to map one learning path to current institutional material.
- A small student group for observed usability sessions.

If the pilot demonstrates repeated learner use, educator alignment and a clear institutional buyer, the team can build a stronger case for seed funding.

## Two-minute pitch

Healthcare students are expected to arrive at practical sessions ready to apply what they have learned, but their preparation is often spread across notes, videos, checklists and informal resources. We are testing whether a guided learning route can make that preparation clearer and easier to repeat.

ClinStep brings a course, its lessons, trusted demonstrations, a fictional practice scenario and a knowledge check into one mobile-first experience. A learner can start without an account, follow a sequence and return to their progress. The current demo includes hand hygiene, clinical communication, patient safety, vital-sign concepts, standard precautions and patient identification.

We are deliberately not claiming that a phone can teach or certify hands-on clinical competence. The goal is to help students build understanding before supervised skills-lab practice, while keeping clinical educators and local curriculum requirements central.

The product is at prototype stage. Our next step is a small pilot with one nursing educator and 5–8 students, using one programme-aligned module. We want to measure whether students use it, whether educators trust the content and whether it improves preparation enough to justify expanding the collection.

We are looking for a pilot partner and clinical content reviewer first. Funding conversations should follow evidence of use, curriculum fit and a credible institutional buyer.

## Research and reference links

- Kenya Methodist University repository study of KMTC Nairobi nursing students (2023): https://repository.kemu.ac.ke/items/e99f956c-3bbe-40ff-8360-cee88c7c5e60
- University of Nairobi study on mobile learning among health-science students (2015): https://pmc.ncbi.nlm.nih.gov/articles/PMC4546722/
- WHO, *Simulation Training in Nursing and Midwifery Education* (2018): https://www.who.int/publications/i/item/simulation-training-in-nursing-and-midwifery-education
- Nursing Council of Kenya, *Guidelines for Online Teaching and Learning* (2020): https://nckenya.org/wp-content/uploads/2024/05/Guidelines-for-Online-Teaching-and-Learning-2020.pdf
- AHRQ TeamSTEPPS SBAR tool: https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html
- WHO hand-hygiene training resources: https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene/training-tools

## Investor Q&A — concise answers

**Is it clinically approved?**  
Not yet. The current learning paths are curated resources and conceptual learning activities. A qualified educator must review any institution-specific procedure content before publication.

**How many students use it?**  
We do not yet have verified active-user or retention data. The next step is a measured 5–8 student pilot.

**How does it make money?**  
We have not validated pricing. Institutional licensing and educator-supported content are hypotheses to test after learner and buyer discovery.

**Why not just use YouTube?**  
YouTube hosts the demonstrations. ClinStep's hypothesis is that learners benefit from a structured route around those resources: learning outcomes, context, scenario rehearsal, knowledge checks and progress.

**Can it teach procedures?**  
It can organise preparation and demonstrate concepts. Hands-on technique, judgement and competence still require supervised practice and formal assessment.

**What is the moat?**  
There is no proven moat at prototype stage. The intended defensibility is trusted educator relationships, curriculum alignment, reviewed content operations and evidence of learner value—not the interface alone.


## Five-minute live demo sequence

1. **Home (30 seconds):** point out the real clinical-learning photography, subject categories and six seeded paths. Explain that these are curated routes, not claims of institutional approval.
2. **Open hand hygiene (60 seconds):** show the course scope, source, lesson outline and embedded WHO video. Open the video on YouTube if the room's network blocks embeds.
3. **Learn (60 seconds):** move through the lesson outline and mark one lesson complete. Show the visible progress change.
4. **Practise (45 seconds):** choose a response in the fictional scenario and explain why the feedback is shown immediately.
5. **Assess (60 seconds):** answer the knowledge check, submit and show the saved score. State explicitly that this is not a practical competency test.
6. **My Learning (45 seconds):** show lesson resume, saved courses and the local-only progress model.
7. **Close (40 seconds):** open About, explain the clinical boundary and state the pilot ask: one educator, one programme, 5–8 students.

**Demo preparation:** use a modern browser, test YouTube playback on the presentation network, open the site once before the meeting so images are cached, and keep a direct YouTube tab ready as a fallback. Local progress is browser-specific; use one device for the demo. Do not seed fake user counts or pretend a second device has synced.
