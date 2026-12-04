"use client";

import { useMemo, useState } from "react";
import styles from "./IntelligenceStudio.module.css";

type Metric = { label: string; value: string; note: string };
type Workstream = { name: string; status: "Shell ready" | "Planned"; description: string };

const metrics: Metric[] = [
  { label: "Practice sessions", value: "—", note: "No connected learner records" },
  { label: "Competency signals", value: "—", note: "No validated observations" },
  { label: "Review coverage", value: "0 / 0", note: "No approved scenarios in this preview" },
];
const workstreams: Workstream[] = [
  { name: "Simulation evidence", status: "Shell ready", description: "A future view of scenario attempts mapped to versioned learning objectives." },
  { name: "Competency framework", status: "Planned", description: "Profession- and programme-specific skills with observable behaviour descriptors." },
  { name: "Educator observation", status: "Planned", description: "Human-reviewed evidence from skills-lab and supervised practice." },
  { name: "Institution cohorts", status: "Planned", description: "Privacy-preserving cohort themes and training needs after governance approval." },
];

export function IntelligenceStudio({ onOpenSimulation }: { onOpenSimulation: () => void }) {
  const [tab, setTab] = useState<"overview" | "competencies" | "integrations">("overview");
  const integrations = useMemo(() => [
    { name: "Scenario engine", purpose: "Deterministic case state and decision rules", state: "Frontend demo" },
    { name: "AI dialogue adapter", purpose: "Bounded fictional dialogue with output validation", state: "Architecture only" },
    { name: "Learning record", purpose: "Learner-owned browser-local practice history", state: "Local only" },
    { name: "Institution systems", purpose: "Identity, LMS and cohort connections", state: "Not connected" },
    { name: "AR / VR devices", purpose: "Immersive practice and optional sensor signals", state: "Future interface" },
  ], []);

  return (
    <section className={styles.page} aria-labelledby="intelligence-title">
      <div className={styles.eyebrow}>CLINSTEP INTELLIGENCE · CONCEPT PREVIEW</div>
      <div className={styles.hero}>
        <div>
          <p className={styles.kicker}>FROM PRACTICE TO INSIGHT</p>
          <h1 id="intelligence-title">Clinical readiness intelligence</h1>
          <p className={styles.lead}>A future workspace for understanding what learners practise, where learning needs reinforcement and what still requires educator observation.</p>
        </div>
        <div className={styles.heroNote}><span>PRODUCT BOUNDARY</span><strong>Learning signals are not proof of clinical competence.</strong><small>This preview contains no patient records, institutional data or validated competency decisions.</small></div>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Intelligence workspace">
        <button role="tab" aria-selected={tab === "overview"} className={tab === "overview" ? styles.activeTab : ""} onClick={() => setTab("overview")}>Overview</button>
        <button role="tab" aria-selected={tab === "competencies"} className={tab === "competencies" ? styles.activeTab : ""} onClick={() => setTab("competencies")}>Competency map</button>
        <button role="tab" aria-selected={tab === "integrations"} className={tab === "integrations" ? styles.activeTab : ""} onClick={() => setTab("integrations")}>System architecture</button>
      </div>

      {tab === "overview" && <>
        <div className={styles.sectionHead}><div><h2>Readiness signals</h2><p>Live metrics will appear only when validated data sources are connected.</p></div><span className={styles.previewTag}>NO LIVE DATA</span></div>
        <div className={styles.metrics}>{metrics.map((metric) => <article className={styles.metric} key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.note}</small></article>)}</div>
        <div className={styles.columns}>
          <article className={styles.panel}><div className={styles.panelLabel}>01 · PRACTICE LOOP</div><h3>Turn rehearsal into a learning plan</h3><p>Connect a scenario objective to a specific behaviour, review the learner’s response and recommend another practice opportunity.</p><ol><li>Rehearse a governed scenario</li><li>Compare actions with an approved rubric</li><li>Reflect and identify a learning need</li><li>Repeat, then seek educator observation</li></ol><button className={styles.primary} onClick={onOpenSimulation}>Open Simulation Studio ↗</button></article>
          <article className={styles.panel}><div className={styles.panelLabel}>02 · INSTITUTION VIEW</div><h3>Find training needs, not rankings</h3><p>Future cohort insights should surface common learning gaps without reducing learners to a leaderboard or claiming that simulated performance predicts patient outcomes.</p><div className={styles.emptyState}><strong>No cohort data connected</strong><span>Institution workspace is a planned integration.</span></div></article>
        </div>
      </>}

      {tab === "competencies" && <>
        <div className={styles.sectionHead}><div><h2>Competency map</h2><p>Illustrative domains for a future governed framework. Not a validated competency standard.</p></div><span className={styles.previewTag}>FRAMEWORK SHELL</span></div>
        <div className={styles.domainList}>
          {[
            ["Communication & handover","Structure, clarity, closed-loop communication and escalation"],
            ["Patient safety","Identification, situational awareness and risk communication"],
            ["Clinical reasoning","Gathering information, recognising uncertainty and explaining rationale"],
            ["Teamwork","Role clarity, coordination, speaking up and shared understanding"],
            ["Practical skills","Skills-lab rehearsal and educator-observed performance"],
          ].map(([name, description], index) => <article key={name}><span>0{index + 1}</span><div><strong>{name}</strong><p>{description}</p></div><small>Mapping pending review</small></article>)}
        </div>
      </>}

      {tab === "integrations" && <>
        <div className={styles.sectionHead}><div><h2>Integration architecture</h2><p>Connection points are represented as shells. No credentials, external services or patient systems are connected.</p></div><span className={styles.previewTag}>NOT CONNECTED</span></div>
        <div className={styles.integrationList}>{integrations.map((item) => <article key={item.name}><div><strong>{item.name}</strong><p>{item.purpose}</p></div><span>{item.state}</span></article>)}</div>
        <div className={styles.note}>The scenario engine must own case facts and transitions. Any future language model is restricted to expression and must not independently create clinical facts, change case state or approve content.</div>
      </>}
      <footer className={styles.footer}>Concept interface · Local frontend only · No clinical or institutional decision-making</footer>
    </section>
  );
}
