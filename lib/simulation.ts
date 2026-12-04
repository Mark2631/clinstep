export type SimulationChoice = {
  label: string;
  aligned: boolean;
  feedback: string;
};

export type SimulationDecision = {
  id: string;
  title: string;
  context: string;
  prompt: string;
  objective: string;
  options: SimulationChoice[];
};

export type SimulationScenario = {
  id: string;
  title: string;
  subtitle: string;
  pathway: string;
  level: string;
  duration: string;
  version: string;
  reviewer: string | null;
  reviewStatus: "awaiting_qualified_review" | "approved";
  purpose: string;
  role: string;
  setting: string;
  briefing: string;
  objectives: string[];
  groundRules: string[];
  decisions: SimulationDecision[];
  debrief: {
    carryForward: string[];
    reflectionPrompt: string;
    boundary: string;
  };
  source: { label: string; url: string; note: string };
};

/**
 * Product interaction prototype only.
 * The scenario is fictional and has not had qualified clinical review.
 * It must not be used to guide patient care or assess clinical competence.
 */
export const handoverScenario: SimulationScenario = {
  id: "incomplete-handover-v1",
  title: "The incomplete handover",
  subtitle: "Turn a vague update into a clear, structured team communication.",
  pathway: "Communication and patient safety",
  level: "Foundation",
  duration: "8–10 min",
  version: "0.1-draft",
  reviewer: null,
  reviewStatus: "awaiting_qualified_review",
  purpose:
    "A formative communication exercise about recognising missing information, making uncertainty visible and structuring a handover. It is not a clinical decision or treatment scenario.",
  role: "Learner receiving a handover during a supervised placement",
  setting: "A fictional ward handover. All names, locations and details are invented.",
  briefing:
    "A colleague is handing over a concern about a patient but has only provided a vague summary. Your task is to clarify what is known, identify what remains uncertain and organise the information for the next team member.",
  objectives: [
    "Recognise when a handover lacks information needed for shared understanding.",
    "State uncertainty clearly rather than filling gaps with assumptions.",
    "Use the SBAR structure to organise a concise team message."
  ],
  groundRules: [
    "This is a fictional learning exercise, not a real patient encounter.",
    "There may be more than one reasonable way to communicate; feedback explains the learning objective behind each choice.",
    "Follow the current policy and escalation process of your own institution in real practice.",
    "You may leave and restart at any time. This exercise does not assess hands-on competence."
  ],
  decisions: [
    {
      id: "clarify",
      title: "Clarify the handover",
      context:
        "The outgoing colleague says: “Room 4 was unsettled overnight. Keep an eye on them. Someone might need to review them.” The colleague is preparing to leave the handover area.",
      prompt: "What is the most useful next response?",
      objective: "Recognise and clarify missing handover information.",
      options: [
        {
          label:
            "Ask for a structured handover covering the immediate concern, relevant background, current assessment, actions already taken and the next-step or escalation plan.",
          aligned: true,
          feedback:
            "This response makes the information gap explicit and invites a structured exchange. A handover should leave the receiving team with a shared understanding of the situation and what remains to be done."
        },
        {
          label:
            "Acknowledge the comment and assume the receiving team will discover the missing details later.",
          aligned: false,
          feedback:
            "This leaves the concern vague and transfers an unresolved information gap to the next person. Clarify what is known, what is uncertain and what needs follow-up."
        },
        {
          label:
            "Ask only whether the patient was comfortable and then end the handover.",
          aligned: false,
          feedback:
            "A single detail does not resolve the wider gap. The purpose of the exercise is to establish a clear, structured picture rather than rely on one reassuring detail."
        }
      ]
    },
    {
      id: "uncertainty",
      title: "Make uncertainty visible",
      context:
        "Your colleague cannot confirm the latest information or whether the concern was communicated to the responsible team. The information is incomplete.",
      prompt: "How should you handle information that has not been confirmed?",
      objective: "Avoid assumptions and identify how missing information will be verified.",
      options: [
        {
          label:
            "Name what is unconfirmed, verify it through the appropriate source and responsible team, and use the local escalation process if concern remains.",
          aligned: true,
          feedback:
            "Good communication distinguishes known facts from assumptions. Make the gap visible, seek verification and follow the organisation's approved process for unresolved concerns."
        },
        {
          label:
            "Use what usually happens in similar situations to fill in the missing details.",
          aligned: false,
          feedback:
            "A familiar pattern is not evidence about this fictional case. Do not create facts to make a handover sound complete."
        },
        {
          label:
            "Leave out the uncertainty so the handover remains short.",
          aligned: false,
          feedback:
            "Conciseness should not hide uncertainty. The receiving person needs to know which information is missing and what remains to be checked."
        }
      ]
    },
    {
      id: "structure",
      title: "Structure the message",
      context:
        "You are preparing to relay the concern to another team member. You want the message to be concise and easy to follow.",
      prompt: "Which sequence represents the SBAR communication framework?",
      objective: "Recall the purpose and sequence of the SBAR structure.",
      options: [
        {
          label: "Situation → Background → Assessment → Recommendation or Request",
          aligned: true,
          feedback:
            "Correct. SBAR stands for Situation, Background, Assessment and Recommendation (or Request). It is a structure for organising communication, not a substitute for local policy or clinical judgement."
        },
        {
          label: "Recommendation → Situation → Background → Assessment",
          aligned: false,
          feedback:
            "This begins with the request before giving the context. In SBAR, the situation is introduced first, followed by relevant background, assessment and the recommendation or request."
        },
        {
          label: "Background → Assessment → Situation → Recommendation",
          aligned: false,
          feedback:
            "This order does not follow the SBAR sequence. Begin with the situation, then provide relevant background, assessment and the recommendation or request."
        }
      ]
    }
  ],
  debrief: {
    carryForward: [
      "Acknowledge what is known and make missing information explicit.",
      "Do not turn assumptions into facts. Verify unclear information through the appropriate source.",
      "Use a shared communication structure such as SBAR when it fits the situation.",
      "Use the local policy and escalation route for real clinical concerns."
    ],
    reflectionPrompt:
      "Which part of the handover was easiest to clarify, and what would you do differently the next time information is incomplete?",
    boundary:
      "This is a short formative digital exercise. It cannot assess real-world communication under pressure, clinical judgement, practical skill or patient outcomes."
  },
  source: {
    label: "AHRQ TeamSTEPPS — SBAR communication tool",
    url: "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
    note:
      "Used as a reference for the meaning and sequence of SBAR only. It is not a local clinical protocol. Scenario content and feedback remain pending qualified educator review."
  }
};
