export type MasteryState = "not_started" | "studying" | "knowledge_checked" | "educator_observed";
export type StudyNote = { id: string; skillId: string; title: string; body: string; createdAt: string; updatedAt: string };
export type PracticeAttempt = { activityId: string; type: "scenario" | "sequence" | "spotError"; attemptedAt: string; correct: boolean };
export type AssessmentAttempt = {
  attemptedAt: string;
  score: number;
  correct: number;
  total: number;
  generalCorrect?: number;
  generalTotal?: number;
  safetyCriticalCorrect?: number;
  safetyCriticalTotal?: number;
  missedOutcomeIds?: string[];
};
export type SkillProgressRecord = {
  masteryState: MasteryState;
  updatedAt: string;
  lessonsCompleted: string[];
  practiceAttempts: PracticeAttempt[];
  assessmentAttempts: AssessmentAttempt[];
  selfRating?: 1 | 2 | 3 | 4 | 5;
  educatorSignoff?: { by: string; qualification: string; date: string; note?: string };
};
export type GovernanceStatus = "not_reviewed" | "in_review" | "reviewed";
export type LearningOutcome = { id: string; title: string };
export type SkillGovernance = {
  author: string;
  reviewer: string | null;
  reviewerQualification: string | null;
  version: string;
  reviewedDate: string | null;
  nextReviewDate: string | null;
  status: GovernanceStatus;
};
export type ProcedureStep = {
  order: number;
  instruction: string;
  rationale: string;
  isCriticalSafetyStep: boolean;
  commonErrors: string[];
  media?: { videoId?: string; timestamp: number; label: string };
};
export type SkillProcedure = {
  equipment: string[];
  indications: string[];
  contraindications: string[];
  precautions: string[];
  escalationNote: string;
  steps: ProcedureStep[];
  status: "not_reviewed" | "reviewed";
  summary: string;
};
export type ScenarioBranch = {
  prompt: string;
  options: { label: string; correct: boolean; feedback: string }[];
};
export type ScenarioOption = {
  label: string;
  feedback: string;
  correct: boolean;
  followUp?: ScenarioBranch;
};
export type PracticeItem =
  | { type: "scenario"; id: string; title: string; context: string; prompt: string; options: ScenarioOption[] }
  | { type: "sequence"; id: string; title: string; prompt: string; steps: string[]; correctOrder: number[]; explanation: string }
  | { type: "spotError"; id: string; title: string; prompt: string; walkthrough: { label: string; description: string; feedback: string }[]; correctIndex: number; explanation: string };

export type Lesson = { title: string; minutes: number; paragraphs: string[]; bullets?: string[]; videoId?: string; videoTitle?: string; videoSource?: string; };
export type Question = { prompt: string; options: string[]; answer: number; explanation: string; mapsToOutcome?: string; isCriticalSafetyItem?: boolean; };
export type Skill = {
  id: string; title: string; category: string; discipline: string; programmeMappings: Programme[]; level: string; duration: string; description: string;
  image: string; imageAlt: string; imageCredit?: string; imageSource?: string; source: string; sourceUrl: string; references?: {label:string;url:string}[]; lessons: Lesson[];
  practice: { title: string; context: string; prompt: string; options: ScenarioOption[] };
  assessment: Question[];
  learningOutcomes: LearningOutcome[];
  governance: SkillGovernance;
  procedure?: SkillProcedure;
  practiceItems: PracticeItem[];
};
export const photoTeam = "https://images.unsplash.com/photo-1783519890730-3436fd0bf965?auto=format&fit=crop&w=1600&q=85";
export const photoSkills = "https://images.unsplash.com/photo-1758653500388-36b051468d09?auto=format&fit=crop&w=1200&q=82";
export const photoVitals = "https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?auto=format&fit=crop&w=1200&q=82";
export const photoSafety = "https://images.unsplash.com/photo-1666886573590-5815157da865?auto=format&fit=crop&w=1200&q=82";
export const photoPrecautions = "https://images.unsplash.com/photo-1676313496812-f8fc7c4304cf?auto=format&fit=crop&w=1200&q=82";
export const photoIdentification = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=82";
const courseContent: Omit<Skill, "learningOutcomes" | "governance" | "procedure" | "practiceItems" | "discipline" | "programmeMappings">[] = [
{
 id:"hand-hygiene", title:"Hand hygiene in healthcare", category:"Infection prevention", level:"Foundations", duration:"25 min",
 description:"Understand the five moments for hand hygiene and compare handrub with handwashing using WHO learning resources.",
 image:photoTeam, imageAlt:"U.S. Navy Medicine personnel completing a scenario-based clinical training exercise in a hospital simulation room", imageCredit:"Navy Medicine", imageSource:"https://unsplash.com/photos/medical-students-practice-on-a-dummy-in-a-hospital-bed-tz6R39IjUQE",
 source:"World Health Organization", sourceUrl:"https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene/training-tools",
 lessons:[
  {title:"Why clean hands matter",minutes:4,videoId:"ZnSjFr6J9HI",videoTitle:"WHO: How to handrub? With alcohol-based formulation",paragraphs:["Hand hygiene is a core infection prevention measure. In healthcare, hands can transfer microorganisms between people, equipment and the care environment.","This course uses the World Health Organization (WHO) hand hygiene resources. It is a guided study route, not a substitute for your institution’s current infection-prevention policy or supervised skills assessment."],bullets:["Recognise when hand hygiene is needed.","Identify the five moments described by WHO.","Distinguish handrub from handwashing."]},
  {title:"The five moments",minutes:5,paragraphs:["WHO organises hand hygiene around five moments in the care process. The moments help a health worker recognise when hand hygiene is needed in relation to the patient and the care environment."],bullets:["Before touching a patient.","Before a clean or aseptic procedure.","After body fluid exposure risk.","After touching a patient.","After touching patient surroundings." ]},
  {title:"Alcohol-based handrub",minutes:6,videoId:"ZnSjFr6J9HI",videoTitle:"WHO: How to handrub? With alcohol-based formulation",paragraphs:["WHO recommends alcohol-based handrub when hands are not visibly soiled and the product is appropriate for the care context. The complete handrub procedure takes 20–30 seconds.","The WHO demonstration shows coverage of all hand surfaces. Follow the product instructions and the current policy used by your institution."],bullets:["Use enough product to cover all hand surfaces.","Rub all surfaces using the demonstrated sequence.","Continue until hands are dry."]},
  {title:"Handwashing with soap and water",minutes:6,videoId:"3PmVJQUCm4E",videoTitle:"WHO: How to handwash? With soap and water",paragraphs:["WHO advises washing with soap and water when hands are visibly soiled. The full procedure takes 40–60 seconds.","The WHO demonstration includes wetting hands, applying soap, rubbing all surfaces, rinsing and drying thoroughly with a single-use towel. Follow local policy and available facilities."],bullets:["Wet hands and apply enough soap.","Rub all hand surfaces using the demonstrated sequence.","Rinse and dry thoroughly."]},
  {title:"Review and key points",minutes:4,paragraphs:["The central distinction in this learning route is when to use each method. Revisit the WHO resources and your local institutional guidance before skills-lab practice."],bullets:["Hand hygiene is linked to the five moments.","Use handrub when appropriate and hands are not visibly soiled.","Use soap and water when hands are visibly soiled."]}
 ],
 practice:{title:"Choose the right moment",context:"You have finished examining a patient and are about to leave the bedside. The patient surroundings are within reach.",prompt:"Which WHO moment is most directly relevant after touching the patient surroundings?",options:[
  {label:"Before touching a patient",feedback:"That moment applies before patient contact, not after contact with the surroundings.",correct:false},
  {label:"After touching patient surroundings",feedback:"Correct. WHO identifies contact with patient surroundings as the fifth moment.",correct:true},
  {label:"Before a clean or aseptic procedure",feedback:"That moment applies before a clean or aseptic procedure.",correct:false}
 ]},
 assessment:[
  {prompt:"Which method is recommended when hands are visibly soiled?",options:["Alcohol-based handrub","Soap and water","Gloves alone"],answer:1,explanation:"WHO guidance says to wash hands with soap and water when hands are visibly soiled."},
  {prompt:"How many moments are included in the WHO framework?",options:["Three","Four","Five"],answer:2,explanation:"The WHO framework describes five moments for hand hygiene."},
  {prompt:"What is the recommended duration for the complete handrub procedure?",options:["20–30 seconds","40–60 seconds","Two minutes"],answer:0,explanation:"WHO describes 20–30 seconds for handrubbing and 40–60 seconds for handwashing."}
 ]
},
{
 id:"clinical-communication",title:"Clear communication in clinical teams",category:"Clinical communication",level:"Foundations",duration:"20 min",
 description:"Learn a structured way to share important information, clarify understanding and make a clear request within a care team.",
 image:photoSkills,imageAlt:"Healthcare professional using a stethoscope during a clinical examination", imageCredit:"Navy Medicine", imageSource:"https://unsplash.com/photos/doctor-listens-to-patients-chest-with-stethoscope-bJGlmBnsFs8",
 source:"Agency for Healthcare Research and Quality · TeamSTEPPS",sourceUrl:"https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
 lessons:[
  {title:"Why structured communication helps",minutes:4,paragraphs:["Clinical teams exchange information across roles, shifts and settings. A structured approach can make a message easier to follow and can help a team member raise a concern clearly.","This route introduces SBAR as a communication framework. It does not provide patient-specific advice. Use the communication and escalation procedures required by your institution."],bullets:["Keep the message focused.","Share relevant context.","Make the request or next step explicit."]},
  {title:"The four parts of SBAR",minutes:6,videoId:"nbJPAumzJrc",videoTitle:"AHRQ TeamSTEPPS: SBAR in Inpatient Medical Teams",paragraphs:["SBAR stands for Situation, Background, Assessment and Recommendation or Request. The Agency for Healthcare Research and Quality (AHRQ) describes it as a structured way to communicate information about a patient, team member or issue requiring attention."],bullets:["Situation — what is happening now?","Background — what context is relevant?","Assessment — what have you observed or understood?","Recommendation / Request — what action or clarification are you asking for?"]},
  {title:"Close the communication loop",minutes:5,paragraphs:["A message is not complete simply because it has been sent. Closed-loop communication uses a response or repeat-back to confirm that the message was received and understood.","AHRQ TeamSTEPPS includes tools such as check-back, call-out and handoff. Select the approach that fits the situation and local team practice."],bullets:["Address the right person.","Use clear, specific language.","Confirm that the message was understood."]},
  {title:"Review and reflection",minutes:5,paragraphs:["Think about a recent handover or group task. Where did information become unclear? What could have been stated more directly? How could the receiver confirm the message?","Discuss examples with your lecturer or clinical supervisor. Do not enter real patient details into this learning activity."]}
 ],
 practice:{title:"Build a clearer handover",context:"A fictional student is handing over a routine task to a colleague. The colleague does not know why the task is pending.",prompt:"Which opening best uses the Situation part of SBAR?",options:[
  {label:"I need help with something when you have time.",feedback:"This does not explain the current situation or why the message matters.",correct:false},
  {label:"I am handing over the pending observation record because the scheduled check has not yet been documented.",feedback:"Correct. It states the current situation clearly without adding unsupported assumptions.",correct:true},
  {label:"The previous shift did not do its job.",feedback:"This is judgemental and does not communicate the situation clearly.",correct:false}
 ]},
 assessment:[
  {prompt:"What does the B in SBAR stand for?",options:["Behaviour","Background","Baseline"],answer:1,explanation:"B stands for Background: relevant context for the current situation."},
  {prompt:"What is the purpose of a check-back?",options:["To confirm the message was understood","To replace documentation","To avoid speaking to the receiver"],answer:0,explanation:"A check-back closes the communication loop by confirming shared understanding."},
  {prompt:"Which part makes the requested next step explicit?",options:["Situation","Background","Recommendation / Request"],answer:2,explanation:"The final part communicates what is needed or requested."}
 ]
},
{
 id:"patient-safety",title:"Foundations of patient safety",category:"Patient safety",level:"Foundations",duration:"22 min",
 description:"Explore safety culture, teamwork, speaking up and learning from incidents through a WHO curriculum resource.",
 image:photoSafety,imageAlt:"Healthcare professional holding a stethoscope in a clinical setting", imageCredit:"Nappy", imageSource:"https://unsplash.com/photos/a-person-holding-a-stethoscope-vkqr2zpOPhQ",
 source:"World Health Organization · Patient Safety Curriculum Guide",sourceUrl:"https://www.who.int/publications/i/item/9789241501958",
 lessons:[
  {title:"Patient safety is a team responsibility",minutes:5,paragraphs:["Patient safety education considers how people, processes, equipment and the care environment interact. A systems perspective looks beyond individual blame and asks how safer conditions can be created.","The WHO multi-professional Patient Safety Curriculum Guide was developed for learners in nursing, medicine, midwifery, dentistry and pharmacy."],bullets:["Notice hazards and changing conditions.","Communicate concerns early through local channels.","Work within your role, training and supervision."]},
  {title:"Teamwork and speaking up",minutes:6,paragraphs:["Teamwork depends on sharing information, monitoring the situation and supporting colleagues. Speaking up respectfully is one way to bring a concern to the attention of the appropriate person.","If a situation may put someone at risk, follow the escalation process taught by your institution. This course does not replace emergency procedures or clinical judgement."],bullets:["Be specific about what you noticed.","State the concern without blame.","Use the approved escalation pathway."]},
  {title:"Learning from incidents",minutes:6,paragraphs:["An incident or near miss can reveal weaknesses in a process. Learning-focused review asks what happened, what conditions contributed and what changes may reduce recurrence.","Reporting requirements, definitions and timeframes vary by institution and jurisdiction. Follow the current policy and never include identifiable patient information in this demo."],bullets:["Record facts rather than assumptions.","Use the official reporting route.","Protect confidentiality."]},
  {title:"Review and reflection",minutes:5,paragraphs:["Consider a fictional example: a handover note is missing a key detail. A learning-focused response clarifies the information, uses the local escalation process where needed and considers how the handover process could be improved.","Discuss how your programme teaches safety culture and incident reporting with an educator."]}
 ],
 practice:{title:"Respond to a near miss",context:"In a fictional skills-lab exercise, you notice that a shared equipment tray has not been checked between sessions. No patient is involved.",prompt:"What is the most appropriate learning-focused first response?",options:[
  {label:"Ignore it because nobody was harmed.",feedback:"Near misses and process gaps can still reveal risks. Follow the local reporting and escalation process.",correct:false},
  {label:"Raise the concern with the responsible supervisor and follow the lab process.",feedback:"Correct. Raise the concern through the appropriate local route and follow the skills-lab process.",correct:true},
  {label:"Post a photo of the tray in a public group chat.",feedback:"Do not expose potentially sensitive information or bypass the approved reporting route.",correct:false}
 ]},
 assessment:[
  {prompt:"What does a systems approach to safety examine?",options:["Only individual mistakes","People, processes and the care environment","Only the final outcome"],answer:1,explanation:"A systems approach considers how multiple factors interact and shape safety."},
  {prompt:"What should a learner do after noticing a safety concern?",options:["Use the institution’s escalation process","Wait until the end of the term","Share it publicly online"],answer:0,explanation:"Use the approved local escalation and reporting channels."},
  {prompt:"What is a useful purpose of reviewing a near miss?",options:["Assign blame immediately","Identify process improvements","Avoid documenting it"],answer:1,explanation:"Learning from near misses can reveal process changes that reduce future risk."}
 ]
},
{
 id:"vital-signs",title:"Vital signs: a guided introduction",category:"Clinical skills",level:"Foundations",duration:"24 min",
 description:"Build a structured understanding of common observations, measurement context and when to seek supervision.",
 image:photoVitals,imageAlt:"Healthcare worker in scrubs holding a stethoscope",imageCredit:"Patty Brito",imageSource:"https://unsplash.com/photos/woman-in-scrubs-holding-heart-shaped-stethoscope-Y-3Dt0us7e0",
 source:"RegisteredNurseRN · educational video resource",sourceUrl:"https://www.youtube.com/watch?v=JpGuSxDQ8js",
 lessons:[
  {title:"Why observations matter",minutes:7,videoId:"JpGuSxDQ8js",videoTitle:"RegisteredNurseRN: How to Check Vital Signs",paragraphs:["Vital signs are observations that help a care team understand a person's current condition and changes over time. Their meaning depends on the person, context, measurement method and the wider clinical picture.","This lesson links to a demonstration from RegisteredNurseRN. The video is an external educational resource; it is not a substitute for your programme's current skills checklist or local clinical policy."],bullets:["Know which observations your programme expects you to study.","Use the equipment and method taught in your skills lab.","Do not interpret a number in isolation."]},
  {title:"A structured approach to measurement",minutes:6,paragraphs:["A reliable observation begins with preparation: explain what you are doing, use the correct equipment, follow the taught measurement method and record the result in the required format.","The exact equipment, sequence, measurement sites and documentation rules depend on the observation and your institution's approved procedure."],bullets:["Confirm the correct person and explain the task.","Use equipment appropriate to the measurement.","Follow the approved technique and document accurately."]},
  {title:"Context, change and escalation",minutes:6,paragraphs:["A single reading is only one part of an assessment. Consider the person's baseline, symptoms, measurement conditions and any change over time. Do not use this learning route to make a patient-care decision.","If an observation is unexpected, unclear or concerning, work within your training, inform the supervising clinician and follow the escalation process taught by your institution."],bullets:["Compare with the relevant baseline and context.","Check technique and equipment only within your training.","Seek supervision and follow local escalation guidance."]},
  {title:"Review before skills-lab practice",minutes:5,paragraphs:["Before a practical session, review your institution's checklist and the equipment you will use. Ask your educator which measurement methods, documentation requirements and escalation rules apply to your programme.","This digital route checks concepts only. It cannot assess positioning, equipment handling, measurement accuracy or other hands-on performance."]}
 ],
 practice:{title:"Respond to an unexpected observation",context:"In a fictional supervised skills-lab scenario, a reading appears inconsistent with the student's previous observation. The student is not working independently.",prompt:"What is the safest next step within the student's role?",options:[
  {label:"Decide the reading is wrong and ignore it.",feedback:"Do not dismiss an unexpected observation. It may need review and escalation.",correct:false},
  {label:"Inform the supervising clinician and follow the local process.",feedback:"Correct. The learner should seek supervision and follow the institution's escalation process.",correct:true},
  {label:"Change the documented value to match the previous reading.",feedback:"Never alter a result to make it fit an expectation. Record accurately using local documentation rules.",correct:false}
 ]},
 assessment:[
  {prompt:"What is the best way to interpret a single observation?",options:["In isolation","Alongside context, baseline and other findings","Only by comparing it with a classmate"],answer:1,explanation:"Observations must be considered in context and alongside the person's baseline and wider clinical picture."},
  {prompt:"What should a student do if an observation is unexpected or concerning?",options:["Seek supervision and follow local escalation guidance","Ignore it if the person looks comfortable","Change the record"],answer:0,explanation:"Students should work within their training, inform the supervising clinician and follow local policy."},
  {prompt:"Can an online lesson assess hands-on measurement technique?",options:["Yes, completely","Only if the learner watches twice","No, hands-on performance requires supervised assessment"],answer:2,explanation:"A video or knowledge check cannot assess physical technique or practical competence."}
 ]
},

{
 id:"standard-precautions",title:"Standard precautions in healthcare",category:"Infection prevention",level:"Foundations",duration:"28 min",
 description:"Understand the risk-based principles that help protect patients, healthcare workers and care environments across settings.",
 image:photoPrecautions,imageAlt:"Medical textbooks and a stethoscope arranged for student study",imageCredit:"Bermix Studio",imageSource:"https://unsplash.com/photos/a-stethoscope-sitting-on-top-of-a-pile-of-books-00heEp9LFP0",
 source:"World Health Organization · Infection prevention and control pre-service curriculum (2025)",sourceUrl:"https://www.who.int/publications/i/item/9789240109964",references:[{label:"CDC · Standard Precautions for All Patient Care",url:"https://www.cdc.gov/infection-control/hcp/basics/standard-precautions.html"},{label:"CDC · Core Infection Prevention Practices",url:"https://www.cdc.gov/infection-control/hcp/core-practices/"}],
 lessons:[
  {title:"Why standard precautions matter",minutes:6,paragraphs:["Standard precautions are a foundation for preventing transmission of infection during healthcare. They apply to patient care broadly and are selected using an assessment of likely exposure and the care context.","The US Centers for Disease Control and Prevention (CDC) describes standard precautions as applying to all patient care. The World Health Organization's 2025 pre-service curriculum is designed for students across nursing, medicine, midwifery, dentistry, public health and allied health programmes.","This is a concept-level learning route. It does not teach a complete PPE procedure or replace your institution's infection-prevention manual."],bullets:["Think about exposure risk, not assumptions about a patient's diagnosis.","Use the current precautions and procedures taught by your institution.","Protect patients, healthcare workers and the care environment."]},
  {title:"Risk assessment and personal protective equipment",minutes:7,videoId:"tB_u8EJt1iE",videoTitle:"CDC: Donning and Doffing PPE in Clinical Laboratories",videoSource:"Centers for Disease Control and Prevention",paragraphs:["Personal protective equipment (PPE) is selected according to the anticipated exposure and the task. Gloves, gowns, masks, respirators and eye protection do not all serve the same purpose, and PPE does not replace hand hygiene or other infection-prevention measures.","The correct selection, fit, sequence, removal and disposal depend on the hazard, equipment, setting and local protocol. Learn the approved process from your educator and practice it under supervision."],bullets:["Identify the likely exposure before selecting PPE.","Use the correct equipment for the task and risk.","Follow the local procedure for fit, use, removal and disposal."]},
  {title:"Hand hygiene, respiratory hygiene and the environment",minutes:6,paragraphs:["Standard precautions include hand hygiene, respiratory hygiene and cough etiquette, safe handling of equipment, and appropriate cleaning of the care environment. These measures work together rather than as isolated actions.","The CDC overview links hand hygiene, PPE, respiratory hygiene, patient placement, equipment handling and environmental cleaning as elements of standard precautions."],bullets:["Hand hygiene remains essential before and after relevant care activities.","Use respiratory hygiene and cough etiquette measures in the care setting.","Follow approved cleaning and reprocessing instructions for equipment."]},
  {title:"Putting the principles together",minutes:5,paragraphs:["Consider the task, the possible exposure, the patient and the environment before care begins. Apply the precautions required by the setting, use the correct equipment and follow local policy when the situation changes.","If you are uncertain about the required precautions or PPE, pause and ask the supervising clinician. Do not improvise a procedure from an online lesson."],bullets:["Use a risk-based approach.","Do not treat gloves as a replacement for hand hygiene.","Ask for supervision when the correct precautions are unclear."]},
  {title:"Review before supervised practice",minutes:4,paragraphs:["Before a skills-lab session, read the current institutional infection-prevention policy and identify the PPE and environmental precautions expected for the exercise.","This route checks understanding of principles only. It does not assess PPE selection, fit, donning, doffing or practical competence."] }
 ],
 practice:{title:"Choose precautions for a care task",context:"In a fictional skills-lab scenario, a learner is preparing for a task where contact with body fluids may reasonably be anticipated. The learner is unsure which protective equipment is required by the local protocol.",prompt:"What is the most appropriate response?",options:[
  {label:"Use the same gloves for every task and skip hand hygiene.",feedback:"Gloves do not replace hand hygiene, and PPE selection must reflect the anticipated exposure and task.",correct:false},
  {label:"Assess the exposure risk, check the local protocol and ask the supervisor if unsure.",feedback:"Correct. Standard precautions use risk assessment and the approved local procedure.",correct:true},
  {label:"Choose equipment based only on what another student is wearing.",feedback:"Another person's choice may not match this task or exposure risk. Follow the approved risk-based process.",correct:false}
 ]},
 assessment:[
  {prompt:"What guides PPE selection under standard precautions?",options:["The anticipated exposure and task","The patient's appearance alone","What equipment is easiest to find"],answer:0,explanation:"PPE selection is based on risk assessment and the task, following local policy."},
  {prompt:"Which statement about gloves is correct?",options:["Gloves replace hand hygiene","Gloves are needed for every interaction","Gloves do not replace hand hygiene"],answer:2,explanation:"Hand hygiene remains a separate and essential infection-prevention measure."},
  {prompt:"What should a student do when unsure which precautions apply?",options:["Improvise a sequence","Ask the supervisor and follow local protocol","Continue without checking"],answer:1,explanation:"Students should work within their training and seek supervision when the correct precautions are unclear."}
 ]
},
{
 id:"patient-identification",title:"Patient identification and safer care",category:"Patient safety",level:"Foundations",duration:"24 min",
 description:"Explore why identification errors happen, how teams reduce risk and why reliable communication matters.",
 image:photoIdentification,imageAlt:"Laptop and stethoscope arranged for healthcare learning and study",imageCredit:"National Cancer Institute",imageSource:"https://unsplash.com/photos/person-sitting-while-using-laptop-computer-and-green-stethoscope-near-NFvdKIhxYlU",
 source:"World Health Organization · Patient Safety Solutions",sourceUrl:"https://www.who.int/teams/integrated-health-services/patient-safety/research/patient-safety-solutions",
 lessons:[
  {title:"Why identification is a patient-safety issue",minutes:5,paragraphs:["Identification errors can occur when care teams rely on assumptions, incomplete information, interruptions or similar names and circumstances. A mismatch can affect many parts of care, including tests, records and transitions between teams.","The World Health Organization identifies patient identification as a patient-safety solution and includes the topic in its multi-professional patient-safety curriculum."],bullets:["Treat identification as a safety process, not an administrative formality.","Be alert to interruptions and incomplete information.","Never assume that a familiar face or location is enough."]},
  {title:"Reliable checks and local policy",minutes:6,paragraphs:["Healthcare organisations define the approved identifiers and verification process for their setting. The exact identifiers, timing and exceptions must come from current institutional policy and the learner's programme.","This lesson does not prescribe a universal bedside script. Learn the process used by your placement site and ask your educator how it applies in different situations, including when a person cannot communicate."],bullets:["Use the identifiers required by the current local policy.","Resolve discrepancies before proceeding with the task.","Do not invent or guess missing identity information."]},
  {title:"Interruptions, handovers and team communication",minutes:6,paragraphs:["Identification risks can increase when information is transferred between people or systems. Clear handovers, confirmation of key details and speaking up about discrepancies help teams notice problems before they reach a patient.","Structured communication frameworks such as SBAR can help a learner explain a concern. Use the escalation route and documentation rules required by the institution."],bullets:["State the discrepancy clearly and promptly.","Confirm that the receiving team has understood the concern.","Use the approved escalation and documentation process."]},
  {title:"A systems approach to preventing mix-ups",minutes:4,paragraphs:["Patient safety is influenced by the design of workflows, records, labels, communication and the care environment. A systems approach looks for conditions that make errors more likely rather than relying only on individual memory.","If a near miss occurs in a learning or care setting, follow the institution's reporting process. Do not include identifiable patient information in ClinStep activities."],bullets:["Notice confusing or inconsistent information.","Pause and seek help when records or identifiers do not match.","Report concerns through the approved local route."]},
  {title:"Review and reflection",minutes:3,paragraphs:["Think about a fictional handover where two records contain conflicting details. What should the learner do before continuing? Who should be informed? Which local policy explains the correct process?","Use this route to prepare questions for your lecturer or clinical supervisor. It does not replace an institution's identification policy or supervised practice."]}
 ],
 practice:{title:"Resolve an identification discrepancy",context:"In a fictional simulation, the details on a task list do not match the information presented in the approved training record. A colleague says to continue because the name looks familiar.",prompt:"What should the learner do?",options:[
  {label:"Continue because the name looks familiar.",feedback:"Familiarity is not a reliable safety check. A discrepancy must be resolved before proceeding.",correct:false},
  {label:"Pause, avoid guessing and escalate the discrepancy through the local process.",feedback:"Correct. Stop the task, do not assume identity and seek the appropriate supervisor or team member.",correct:true},
  {label:"Edit the record to make the details match.",feedback:"Do not alter records to remove a discrepancy. Follow the approved correction and escalation process.",correct:false}
 ]},
 assessment:[
  {prompt:"Why should a learner follow the institution's approved identification process?",options:["Identifiers and workflow requirements are defined by local policy","All hospitals use an identical process","It removes the need to communicate"],answer:0,explanation:"The approved identifiers and process must be learned from the current institution-specific policy."},
  {prompt:"What is the safest response to conflicting identification details?",options:["Choose the most familiar name","Pause and escalate the discrepancy","Correct the record from memory"],answer:1,explanation:"Do not guess or alter information. Pause and follow the approved escalation process."},
  {prompt:"Which approach helps reduce risk during handover?",options:["Assume the next team knows the context","Leave out unresolved concerns","Communicate the concern and confirm understanding"],answer:2,explanation:"Clear communication and confirmation help teams identify and resolve discrepancies."}
 ]
}

];
export const programmes=[
  "All programmes",
  "Medical laboratory",
  "Public health",
  "Clinical medicine and community health",
  "Medical microbiology",
  "Health records and information management",
  "Community health development",
  "Medicine (MBChB)",
  "Dentistry / oral health",
  "Nursing and midwifery",
  "Pharmacy",
  "Medical imaging and radiography",
  "Physiotherapy and rehabilitation",
  "Nutrition and dietetics",
  "Occupational therapy",
  "Medical engineering",
  "Other healthcare programme"
] as const;
export type Programme=typeof programmes[number];
export const disciplines=[
  "All disciplines",
  "Clinical communication",
  "Clinical skills",
  "Infection prevention",
  "Patient safety"
] as const;
export type Discipline=typeof disciplines[number];

/**
 * Only the six programme tags already represented in the current preview are
 * active. Additional programmes are listed for discovery but remain empty
 * until content is mapped and reviewed with their educators.
 */
export const previewProgrammes: Programme[] = [
  "Medical laboratory",
  "Public health",
  "Clinical medicine and community health",
  "Medical microbiology",
  "Health records and information management",
  "Community health development"
];
export const courseProgrammes:Record<string,Programme[]>={
 "hand-hygiene":previewProgrammes,
 "clinical-communication":previewProgrammes,
 "patient-safety":previewProgrammes,
 "vital-signs":[
   "Clinical medicine and community health",
   "Community health development",
   "Public health"
 ],
 "standard-precautions":previewProgrammes,
 "patient-identification":[
   "Clinical medicine and community health",
   "Health records and information management",
   "Public health",
   "Community health development"
 ]
};

const outcomeMap: Record<string, LearningOutcome[]> = {
  "hand-hygiene": [
    { id: "method-choice", title: "Distinguish when handrub and handwashing are appropriate." },
    { id: "five-moments", title: "Identify the five moments for hand hygiene." },
    { id: "method-duration", title: "Recall the durations stated in the linked WHO learning route." }
  ],
  "clinical-communication": [
    { id: "sbar-components", title: "Identify the four parts of the SBAR communication framework." },
    { id: "closed-loop", title: "Explain how a check-back confirms shared understanding." },
    { id: "clear-handover", title: "Choose clear, specific and non-judgemental wording in a fictional handover." }
  ],
  "patient-safety": [
    { id: "systems-approach", title: "Describe how people, processes and the care environment interact in patient safety." },
    { id: "escalation", title: "Identify an appropriate local route for raising a safety concern." },
    { id: "learning-from-incidents", title: "Explain how review of incidents and near misses can support improvement." }
  ],
  "vital-signs": [
    { id: "observation-context", title: "Explain why observations must be interpreted in context." },
    { id: "supervision", title: "Recognise when a learner should seek supervision." },
    { id: "measurement-limits", title: "Describe the limits of a digital knowledge check for hands-on measurement." }
  ],
  "standard-precautions": [
    { id: "precautions-purpose", title: "Explain the purpose of standard precautions." },
    { id: "local-policy", title: "Recognise the role of current institutional infection-prevention policy." },
    { id: "supervised-practice", title: "Identify the limits of concept-level learning for practical technique." }
  ],
  "patient-identification": [
    { id: "identifier-policy", title: "Explain why approved patient-identification processes matter." },
    { id: "discrepancy-response", title: "Choose a safe response to conflicting identification information." },
    { id: "handover-communication", title: "Explain how clear communication supports safe handover." }
  ]
};

const questionOutcomeMap: Record<string, string[]> = {
  "hand-hygiene": ["method-choice", "five-moments", "method-duration"],
  "clinical-communication": ["sbar-components", "closed-loop", "clear-handover"],
  "patient-safety": ["systems-approach", "escalation", "learning-from-incidents"],
  "vital-signs": ["observation-context", "supervision", "measurement-limits"],
  "standard-precautions": ["precautions-purpose", "local-policy", "supervised-practice"],
  "patient-identification": ["identifier-policy", "discrepancy-response", "handover-communication"]
};

const sbarSteps: ProcedureStep[] = [
  { order: 1, instruction: "Situation — state what is happening now.", rationale: "A concise opening gives the receiver an immediate frame for the message.", isCriticalSafetyStep: false, commonErrors: ["Opening with a vague request before explaining the current issue."] },
  { order: 2, instruction: "Background — provide the relevant context.", rationale: "Relevant background helps the receiver understand why the situation matters.", isCriticalSafetyStep: false, commonErrors: ["Including unrelated history or omitting context needed to understand the issue."] },
  { order: 3, instruction: "Assessment — share what you have observed or understood.", rationale: "This separates observations and current understanding from background information.", isCriticalSafetyStep: false, commonErrors: ["Presenting an assumption as an observed fact."] },
  { order: 4, instruction: "Recommendation / Request — make the requested next step explicit.", rationale: "A clear request tells the receiver what response or clarification is needed.", isCriticalSafetyStep: false, commonErrors: ["Ending without a specific request or next step."] }
];

const communicationFollowUps: ScenarioBranch[] = [
  { prompt: "What should follow a clear Situation statement in SBAR?", options: [
    { label: "Background", correct: true, feedback: "Correct. The relevant context follows the Situation." },
    { label: "Recommendation / Request", correct: false, feedback: "The request comes after Background and Assessment." },
    { label: "Skip directly to the conclusion", correct: false, feedback: "SBAR is structured so the receiver gets context before the request." }
  ]},
  { prompt: "Which part of the message is missing when the current issue is not stated?", options: [
    { label: "Situation", correct: true, feedback: "Correct. Situation explains what is happening now." },
    { label: "Recommendation / Request", correct: false, feedback: "A request does not replace a clear statement of the current issue." }
  ]},
  { prompt: "How could the message be made more constructive?", options: [
    { label: "Describe the observable issue without assigning blame", correct: true, feedback: "Correct. Specific, neutral wording keeps attention on the issue and the next step." },
    { label: "Name and blame the previous shift", correct: false, feedback: "Blame does not clarify the current situation or improve shared understanding." }
  ]}
];

const communicationExercises: PracticeItem[] = [
  {
    type: "sequence",
    id: "sbar-sequence",
    title: "Rebuild the SBAR sequence",
    prompt: "Move each part into the correct order, then check your sequence.",
    steps: ["Recommendation / Request", "Situation", "Assessment", "Background"],
    correctOrder: [1, 3, 2, 0],
    explanation: "SBAR follows Situation, Background, Assessment, then Recommendation / Request."
  },
  {
    type: "spotError",
    id: "sbar-spot-error",
    title: "Spot the communication error",
    prompt: "Select the part of this fictional handover that makes the message harder to follow.",
    walkthrough: [
      { label: "Opening", description: "The speaker begins with a request before explaining the current issue.", feedback: "This is the error: the Recommendation / Request is given before the Situation and relevant Background." },
      { label: "Context", description: "The speaker then gives the relevant background.", feedback: "This part is in a reasonable position, but it cannot repair an unclear opening on its own." },
      { label: "Close", description: "The receiver repeats the agreed next step.", feedback: "Confirming the next step supports shared understanding." }
    ],
    correctIndex: 0,
    explanation: "A clear SBAR message starts with the Situation, then gives Background and Assessment before the Recommendation / Request."
  }
];

export const skills: Skill[] = courseContent.map((course) => {
  const outcomes = outcomeMap[course.id] ?? [{ id: course.id + "-overview", title: "Explain the main concepts and learning boundaries in this study route." }];
  const outcomeIds = questionOutcomeMap[course.id] ?? outcomes.map((outcome) => outcome.id);
  const practiceOptions = course.id === "clinical-communication"
    ? course.practice.options.map((option, index) => ({ ...option, followUp: communicationFollowUps[index] }))
    : course.practice.options;
  const practice = { ...course.practice, options: practiceOptions };
  const practiceItems: PracticeItem[] = [
    { type: "scenario", id: course.id + "-scenario", title: practice.title, context: practice.context, prompt: practice.prompt, options: practice.options },
    ...(course.id === "clinical-communication" ? communicationExercises : [])
  ];

  return {
    ...course,
    discipline: course.category,
    programmeMappings: courseProgrammes[course.id] ?? [],
    practice,
    learningOutcomes: outcomes,
    governance: {
      author: "Not recorded in the public preview",
      reviewer: null,
      reviewerQualification: null,
      version: "0.1.0",
      reviewedDate: null,
      nextReviewDate: null,
      status: "not_reviewed"
    },
    procedure: {
      equipment: [],
      indications: [],
      contraindications: [],
      precautions: [
        "This is a concept-level study route, not an institution-approved procedure checklist.",
        "Use the current skills-lab guide and institutional policy for local steps, equipment and terminology.",
        "Do not attempt patient-care activities independently on the basis of this digital material."
      ],
      escalationNote: "For uncertainty or a safety concern during training or placement, seek the supervising educator or clinician and follow the institution's escalation process.",
      steps: course.id === "clinical-communication" ? sbarSteps : [],
      status: "not_reviewed",
      summary: course.id === "clinical-communication"
        ? "SBAR is a communication framework for structuring a message. It is not a clinical procedure."
        : "A programme-specific practical sequence has not yet been published for this student-preview route."
    },
    practiceItems,
    assessment: course.assessment.map((question, index) => ({
      ...question,
      mapsToOutcome: outcomeIds[index] ?? outcomes[0].id,
      // No item is marked safety-critical until a qualified clinical reviewer approves that classification.
      isCriticalSafetyItem: false
    }))
  };
});

export const courses: Course[] = skills;
export type Course = Skill;
