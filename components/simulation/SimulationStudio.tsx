"use client";

import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "./SimulationStudio.module.css";
import { handoverScenario } from "../../lib/simulation";

type Workspace = "learner" | "educator";
type View = "library" | "prebrief" | "running" | "debrief";
type PracticeRun = {
  id: string;
  scenarioId: string;
  completedAt: string;
  responses: number[];
  alignedCount: number;
};

const HISTORY_KEY = "clinstep-simulation-history-v1";

function readHistorySnapshot() {
  return typeof window === "undefined" ? "[]" : window.localStorage.getItem(HISTORY_KEY) || "[]";
}

function subscribeHistory(callback: () => void) {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("storage", callback);
  window.addEventListener("clinstep-simulation-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("clinstep-simulation-change", callback);
  };
}

function parseHistory(raw: string): PracticeRun[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is PracticeRun => {
      if (!item || typeof item !== "object") return false;
      const value = item as Record<string, unknown>;
      return (
        typeof value.id === "string" &&
        typeof value.scenarioId === "string" &&
        typeof value.completedAt === "string" &&
        Array.isArray(value.responses) &&
        value.responses.length === handoverScenario.decisions.length &&
        value.responses.every(
          (answer) => Number.isInteger(answer) && Number(answer) >= 0 && Number(answer) < 3
        ) &&
        Number.isInteger(value.alignedCount) &&
        Number(value.alignedCount) >= 0 &&
        Number(value.alignedCount) <= handoverScenario.decisions.length
      );
    });
  } catch {
    return [];
  }
}

function persistHistory(runs: PracticeRun[]) {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(runs.slice(0, 20)));
    window.dispatchEvent(new Event("clinstep-simulation-change"));
  } catch {
    // The simulation remains usable when browser storage is unavailable.
  }
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.3 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Status({ children }: { children: ReactNode }) {
  return <span className={styles.status}>{children}</span>;
}

function EducatorPreview({ onReturn }: { onReturn: () => void }) {
  return (
    <section className={styles.educatorPage} aria-labelledby="faculty-heading">
      <div className={styles.breadcrumb}>CLINSTEP <span>/</span> FACULTY STUDIO <span>/</span> SCENARIO REVIEW</div>
      <div className={styles.educatorHeader}>
        <div>
          <div className={styles.eyebrow}>FACULTY STUDIO · CONCEPT PREVIEW</div>
          <h1 id="faculty-heading">Build practice that can be trusted.</h1>
          <p>Scenario authoring and review should be as deliberate as the learning experience itself. This is a read-only preview of the proposed educator workflow.</p>
        </div>
        <button className={styles.secondaryButton} type="button" onClick={onReturn}>Return to learner view</button>
      </div>

      <div className={styles.governanceBanner}>
        <span className={styles.governanceMark}>!</span>
        <div>
          <strong>This scenario is not approved teaching content.</strong>
          <p>It is a draft interface demonstration. Clinical review, assessment review and institutional approval have not been completed.</p>
        </div>
      </div>

      <div className={styles.facultyGrid}>
        <section className={styles.facultyMain}>
          <div className={styles.panelHeader}>
            <div><div className={styles.eyebrow}>SCENARIO RECORD</div><h2>{handoverScenario.title}</h2></div>
            <Status>Draft · v{handoverScenario.version}</Status>
          </div>
          <p className={styles.facultyDescription}>{handoverScenario.purpose}</p>
          <div className={styles.metaGrid}>
            <div><span>Learning pathway</span><strong>{handoverScenario.pathway}</strong></div>
            <div><span>Intended level</span><strong>{handoverScenario.level}</strong></div>
            <div><span>Estimated duration</span><strong>{handoverScenario.duration}</strong></div>
            <div><span>Qualified reviewer</span><strong>Not assigned</strong></div>
          </div>
          <div className={styles.sectionRule} />
          <div className={styles.eyebrow}>MEASURABLE LEARNING OBJECTIVES</div>
          <ol className={styles.objectiveList}>
            {handoverScenario.objectives.map((objective) => <li key={objective}>{objective}</li>)}
          </ol>
          <div className={styles.sectionRule} />
          <div className={styles.eyebrow}>SCENARIO STRUCTURE</div>
          <div className={styles.structureList}>
            <div><span>01</span><div><strong>Prebrief</strong><small>Role, setting, objectives and ground rules</small></div><Status>Defined</Status></div>
            <div><span>02</span><div><strong>Decision sequence</strong><small>{handoverScenario.decisions.length} authored decision points with fixed response logic</small></div><Status>Draft</Status></div>
            <div><span>03</span><div><strong>Debrief</strong><small>Rationale, reflection and learning transfer prompts</small></div><Status>Draft</Status></div>
          </div>
        </section>

        <aside className={styles.facultyAside}>
          <div className={styles.eyebrow}>RELEASE GATES</div>
          <h2>Review before release</h2>
          <div className={styles.reviewGate}><span className={styles.gatePending}>01</span><div><strong>Clinical content review</strong><small>Qualified reviewer not yet assigned</small></div><Status>Pending</Status></div>
          <div className={styles.reviewGate}><span className={styles.gatePending}>02</span><div><strong>Assessment and rubric review</strong><small>Criteria require educator validation</small></div><Status>Pending</Status></div>
          <div className={styles.reviewGate}><span className={styles.gatePending}>03</span><div><strong>Learner usability pilot</strong><small>Not yet tested with an intended cohort</small></div><Status>Pending</Status></div>
          <div className={styles.reviewGate}><span className={styles.gatePending}>04</span><div><strong>Publication approval</strong><small>Requires authorised publisher</small></div><Status>Blocked</Status></div>
          <div className={styles.sourcePanel}>
            <span>REFERENCE FRAMEWORK</span>
            <a href={handoverScenario.source.url} target="_blank" rel="noreferrer">{handoverScenario.source.label} <ArrowIcon /></a>
            <p>{handoverScenario.source.note}</p>
          </div>
        </aside>
      </div>
      <p className={styles.previewBoundary}>Faculty Studio is a design preview only. There are no educator accounts, authoring controls, review submissions or publishing actions in this release.</p>
    </section>
  );
}

export function SimulationHistorySummary({ onOpen }: { onOpen: () => void }) {
  const raw = useSyncExternalStore(subscribeHistory, readHistorySnapshot, () => "[]");
  const history = useMemo(() => parseHistory(raw), [raw]);
  const latest = history[0];

  return (
    <section className={styles.historySummary} aria-labelledby="simulation-practice-heading">
      <div className={styles.historySummaryCopy}>
        <div className={styles.eyebrow}>PRACTICE BEYOND THE LESSON</div>
        <h2 id="simulation-practice-heading">Simulation practice</h2>
        <p>Rehearsals are part of your learning record. They remain on this device and are not a credential or an assessment of workplace competence.</p>
        {latest && <small>Last rehearsal: {new Date(latest.completedAt).toLocaleDateString()} · {latest.alignedCount} of {handoverScenario.decisions.length} responses aligned with the exercise objectives.</small>}
      </div>
      <div className={styles.historySummaryStats}>
        <div><strong>{history.length}</strong><span>Completed runs</span></div>
        <div><strong>{history.length ? Math.round(history.reduce((sum, run) => sum + run.alignedCount, 0) / history.length) + " / " + handoverScenario.decisions.length : "—"}</strong><span>Average aligned responses</span></div>
        <button className={styles.primaryButton} type="button" onClick={onOpen}>Open Simulation Studio <ArrowIcon /></button>
      </div>
    </section>
  );
}

export function SimulationStudio({ onExploreSkills }: { onExploreSkills: () => void }) {
  const historyRaw = useSyncExternalStore(subscribeHistory, readHistorySnapshot, () => "[]");
  const history = useMemo(() => parseHistory(historyRaw), [historyRaw]);
  const [workspace, setWorkspace] = useState<Workspace>("learner");
  const [view, setView] = useState<View>("library");
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [checkedChoice, setCheckedChoice] = useState<number | null>(null);
  const [responses, setResponses] = useState<number[]>([]);
  const [completedRun, setCompletedRun] = useState<PracticeRun | null>(null);

  const scenario = handoverScenario;
  const currentDecision = scenario.decisions[stepIndex];
  const selectedOption = checkedChoice === null ? null : currentDecision.options[checkedChoice];
  const previousRun = history[0];

  function beginScenario() {
    setStepIndex(0);
    setSelectedChoice(null);
    setCheckedChoice(null);
    setResponses([]);
    setCompletedRun(null);
    setView("prebrief");
  }

  function checkResponse() {
    if (selectedChoice === null) return;
    setCheckedChoice(selectedChoice);
    setResponses((current) => {
      const next = current.slice(0, stepIndex);
      next[stepIndex] = selectedChoice;
      return next;
    });
  }

  function advanceScenario() {
    if (checkedChoice === null) return;
    if (stepIndex < scenario.decisions.length - 1) {
      setStepIndex((current) => current + 1);
      setSelectedChoice(null);
      setCheckedChoice(null);
      return;
    }

    const finalResponses = [...responses.slice(0, stepIndex), checkedChoice];
    const alignedCount = finalResponses.reduce(
      (count, answer, index) => count + (scenario.decisions[index].options[answer]?.aligned ? 1 : 0),
      0
    );
    const run: PracticeRun = {
      id: "run-" + Date.now().toString(36),
      scenarioId: scenario.id,
      completedAt: new Date().toISOString(),
      responses: finalResponses,
      alignedCount
    };
    persistHistory([run, ...history]);
    setCompletedRun(run);
    setResponses(finalResponses);
    setView("debrief");
  }

  function restartScenario() {
    beginScenario();
  }

  if (workspace === "educator" && view === "library") {
    return <EducatorPreview onReturn={() => setWorkspace("learner")} />;
  }

  if (view === "prebrief") {
    return (
      <section className={styles.studio} aria-labelledby="prebrief-heading">
        <div className={styles.breadcrumb}>CLINSTEP <span>/</span> SIMULATE <span>/</span> PREBRIEF</div>
        <button className={styles.backLink} type="button" onClick={() => setView("library")}>← Back to simulation library</button>
        <div className={styles.prebriefLayout}>
          <div className={styles.prebriefMain}>
            <div className={styles.eyebrow}>BEFORE YOU BEGIN · {scenario.duration.toUpperCase()}</div>
            <h1 id="prebrief-heading">Enter the scenario with a clear purpose.</h1>
            <p className={styles.lead}>{scenario.briefing}</p>
            <div className={styles.briefCard}>
              <span className={styles.cardLabel}>YOUR ROLE</span>
              <strong>{scenario.role}</strong>
              <p>{scenario.setting}</p>
            </div>
            <div className={styles.briefSection}>
              <div className={styles.eyebrow}>LEARNING OBJECTIVES</div>
              <ul>{scenario.objectives.map((objective) => <li key={objective}><CheckIcon />{objective}</li>)}</ul>
            </div>
          </div>
          <aside className={styles.prebriefAside}>
            <div className={styles.eyebrow}>GROUND RULES</div>
            <ul>{scenario.groundRules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            <div className={styles.noticeCard}>
              <strong>Fictional case · formative practice</strong>
              <p>No real patient data is used. The exercise is a learning prototype, not a clinical instruction or competence assessment.</p>
            </div>
            <button className={styles.primaryButton} type="button" onClick={() => setView("running")}>Start simulation <ArrowIcon /></button>
          </aside>
        </div>
      </section>
    );
  }

  if (view === "running") {
    return (
      <section className={styles.studio} aria-labelledby="simulation-heading">
        <div className={styles.breadcrumb}>CLINSTEP <span>/</span> SIMULATE <span>/</span> ACTIVE REHEARSAL</div>
        <div className={styles.runHeader}>
          <div><div className={styles.eyebrow}>FORMATIVE SIMULATION · FICTIONAL CASE</div><h1 id="simulation-heading">{scenario.title}</h1></div>
          <button className={styles.secondaryButton} type="button" onClick={() => setView("library")}>Exit simulation</button>
        </div>
        <div className={styles.progressTrack} role="group" aria-label={"Decision " + (stepIndex + 1) + " of " + scenario.decisions.length}>
          <div className={styles.progressLabels}><span>DECISION {String(stepIndex + 1).padStart(2, "0")} / {String(scenario.decisions.length).padStart(2, "0")}</span><span>{Math.round(((stepIndex + 1) / scenario.decisions.length) * 100)}% through</span></div>
          <div className={styles.progressBar}><span style={{ width: ((stepIndex + 1) / scenario.decisions.length) * 100 + "%" }} /></div>
          <div className={styles.progressSteps}>{scenario.decisions.map((decision, index) => <span key={decision.id} className={index <= stepIndex ? styles.progressStepActive : ""}>{String(index + 1).padStart(2, "0")} · {decision.title}</span>)}</div>
        </div>

        <div className={styles.activeSimulation}>
          <aside className={styles.scenarioRail}>
            <div className={styles.caseAvatar} aria-hidden="true"><span>CS</span><i /></div>
            <div className={styles.eyebrow}>SIMULATED COLLEAGUE</div>
            <h2>Outgoing team member</h2>
            <p>Role-play dialogue for a fictional handover. No patient identity or record is present.</p>
            <div className={styles.railMeta}><span>CASE</span><strong>CS-SIM-001</strong></div>
            <div className={styles.railMeta}><span>SETTING</span><strong>Teaching ward · fictional</strong></div>
            <div className={styles.railNote}>Use the local policy and escalation process in real practice.</div>
          </aside>

          <div className={styles.decisionPanel}>
            <div className={styles.decisionTopline}><span className={styles.eyebrow}>YOUR NEXT DECISION</span><Status>Formative only · not a clinical assessment</Status></div>
            <h2>{currentDecision.title}</h2>
            <blockquote className={styles.dialogue}>{currentDecision.context}</blockquote>
            <h3>{currentDecision.prompt}</h3>
            <div className={styles.choiceList} role="group" aria-label="Choose your response">
              {currentDecision.options.map((option, index) => (
                <button
                  key={option.label}
                  type="button"
                  className={styles.choice + (selectedChoice === index ? " " + styles.choiceSelected : "") + (checkedChoice !== null && checkedChoice === index ? " " + styles.choiceChecked : "")}
                  onClick={() => {
                    if (checkedChoice !== null) return;
                    setSelectedChoice(index);
                  }}
                  aria-pressed={selectedChoice === index}
                  disabled={checkedChoice !== null}
                >
                  <span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>

            {selectedChoice !== null && checkedChoice === null && (
              <button className={styles.primaryButton} type="button" onClick={checkResponse}>Check response <ArrowIcon /></button>
            )}

            {selectedOption && (
              <div className={styles.responseFeedback} role="status">
                <div className={styles.feedbackMark}>{selectedOption.aligned ? <CheckIcon /> : "↺"}</div>
                <div><strong>{selectedOption.aligned ? "Aligned with this learning objective" : "A point to reconsider"}</strong><p>{selectedOption.feedback}</p></div>
              </div>
            )}

            {checkedChoice !== null && (
              <div className={styles.decisionActions}>
                <p>Review the rationale, then continue. You can revisit the complete debrief at the end.</p>
                <button className={styles.primaryButton} type="button" onClick={advanceScenario}>
                  {stepIndex < scenario.decisions.length - 1 ? "Next decision" : "Finish simulation"} <ArrowIcon />
                </button>
              </div>
            )}
          </div>
        </div>
        <p className={styles.runningBoundary}>Do not enter real patient information. This fictional exercise is not a source of patient-care instructions.</p>
      </section>
    );
  }

  if (view === "debrief" && completedRun) {
    return (
      <section className={styles.studio} aria-labelledby="debrief-heading">
        <div className={styles.breadcrumb}>CLINSTEP <span>/</span> SIMULATE <span>/</span> DEBRIEF</div>
        <div className={styles.debriefHero}>
          <div className={styles.eyebrow}>SIMULATION COMPLETE · FORMATIVE REFLECTION</div>
          <h1 id="debrief-heading">Make the learning carry forward.</h1>
          <p>The exercise is complete. Review the reasoning behind each choice before you leave the simulation.</p>
          <div className={styles.debriefMeta}><span><ClockIcon />{new Date(completedRun.completedAt).toLocaleString()}</span><span>{scenario.decisions.length} decision points reviewed</span></div>
        </div>

        <div className={styles.debriefSummary}>
          <div><span>RESPONSES ALIGNED WITH OBJECTIVES</span><strong>{completedRun.alignedCount} / {scenario.decisions.length}</strong><small>Formative feedback only · not a score of competence</small></div>
          <div><span>WHAT TO REVIEW</span><strong>{scenario.decisions.length - completedRun.alignedCount}</strong><small>Decision points to revisit in the rationale below</small></div>
        </div>

        <div className={styles.debriefColumns}>
          <div className={styles.debriefReviews}>
            <div className={styles.sectionHeading}><div className={styles.eyebrow}>DECISION REVIEW</div><h2>Your choices, with context.</h2></div>
            {scenario.decisions.map((decision, index) => {
              const answer = completedRun.responses[index];
              const option = decision.options[answer];
              return (
                <article className={styles.debriefItem} key={decision.id}>
                  <div className={styles.debriefItemTop}><span>DECISION {String(index + 1).padStart(2, "0")}</span><Status>{option.aligned ? "Aligned" : "Revisit"}</Status></div>
                  <h3>{decision.title}</h3>
                  <p className={styles.selectedResponse}><strong>Your response:</strong> {option.label}</p>
                  <p>{option.feedback}</p>
                  <small>Learning focus: {decision.objective}</small>
                </article>
              );
            })}
          </div>
          <aside className={styles.debriefAside}>
            <div className={styles.eyebrow}>TAKE THIS INTO YOUR NEXT PRACTICE</div>
            <h2>Four reminders</h2>
            <ol>{scenario.debrief.carryForward.map((item) => <li key={item}>{item}</li>)}</ol>
            <div className={styles.reflectionCard}><strong>Pause and reflect</strong><p>{scenario.debrief.reflectionPrompt}</p></div>
            <a className={styles.sourceLink} href={scenario.source.url} target="_blank" rel="noreferrer">Read the source framework <ArrowIcon /></a>
          </aside>
        </div>
        <div className={styles.debriefActions}>
          <button className={styles.primaryButton} type="button" onClick={restartScenario}>Repeat simulation <ArrowIcon /></button>
          <button className={styles.secondaryButton} type="button" onClick={() => setView("library")}>Back to simulation library</button>
          <button className={styles.textButton} type="button" onClick={onExploreSkills}>Explore related learning <ArrowIcon /></button>
        </div>
        <p className={styles.boundaryNote}>{scenario.debrief.boundary}</p>
      </section>
    );
  }

  const completedCount = history.length;
  const alignedAverage = history.length
    ? Math.round(history.reduce((total, run) => total + run.alignedCount, 0) / history.length)
    : 0;

  return (
    <section className={styles.studio} aria-labelledby="studio-heading">
      <div className={styles.studioTopline}>
        <div className={styles.breadcrumb}>CLINSTEP <span>/</span> SIMULATE</div>
        <div className={styles.workspaceSwitch} role="group" aria-label="Choose workspace preview">
          <button type="button" className={workspace === "learner" ? styles.switchActive : ""} onClick={() => setWorkspace("learner")} aria-pressed={workspace === "learner"}>Learner</button>
          <button type="button" className={workspace === "educator" ? styles.switchActive : ""} onClick={() => setWorkspace("educator")} aria-pressed={workspace === "educator"}>Faculty preview</button>
        </div>
      </div>

      <div className={styles.studioIntro}>
        <div className={styles.studioIntroCopy}>
          <div className={styles.eyebrow}><span className={styles.liveDot} /> SIMULATION STUDIO</div>
          <h1 id="studio-heading">Practise the conversation before the pressure.</h1>
          <p>Step into a fictional clinical-team scenario, make decisions, then review the reasoning. Repeatable preparation for supervised practice—not a substitute for it.</p>
          <div className={styles.introTags}><span>Structured scenarios</span><span>Guided debrief</span><span>Open access</span></div>
        </div>
        <div className={styles.introVisual} aria-label="Illustration representing a structured simulation sequence">
          <div className={styles.visualOrb}><span>CS</span></div>
          <div className={styles.visualOrbit + " " + styles.visualOrbitOne} />
          <div className={styles.visualOrbit + " " + styles.visualOrbitTwo} />
          <div className={styles.visualNode + " " + styles.visualNodeOne}><span>01</span><b>Brief</b></div>
          <div className={styles.visualNode + " " + styles.visualNodeTwo}><span>02</span><b>Decide</b></div>
          <div className={styles.visualNode + " " + styles.visualNodeThree}><span>03</span><b>Reflect</b></div>
        </div>
      </div>

      <div className={styles.previewBanner}>
        <strong>STUDENT PREVIEW</strong>
        <span>This is a draft educational scenario pending qualified review. It uses fictional details only and does not provide clinical instructions.</span>
      </div>

      <div className={styles.libraryLayout}>
        <div className={styles.featuredScenario}>
          <div className={styles.featuredTopline}><span>FEATURED REHEARSAL</span><Status>{scenario.level} · {scenario.duration}</Status></div>
          <div className={styles.featuredArt} aria-hidden="true">
            <div className={styles.artGrid} />
            <div className={styles.artPulse}><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <div className={styles.artNote}><small>CASE FILE</small><strong>CS-SIM-001</strong><span>COMMUNICATION</span></div>
          </div>
          <div className={styles.featuredBody}>
            <div className={styles.eyebrow}>{scenario.pathway.toUpperCase()}</div>
            <h2>{scenario.title}</h2>
            <p>{scenario.subtitle}</p>
            <div className={styles.featuredMeta}><span><ClockIcon />{scenario.duration}</span><span>3 decision points</span><span>Guided debrief</span></div>
            <button className={styles.primaryButton} type="button" onClick={beginScenario}>Begin scenario <ArrowIcon /></button>
          </div>
        </div>

        <aside className={styles.practiceAside}>
          <div className={styles.panelHeader}><div className={styles.eyebrow}>YOUR PRACTICE</div><Status>Saved on this device</Status></div>
          <div className={styles.practiceStats}>
            <div><span>Completed runs</span><strong>{completedCount}</strong></div>
            <div><span>Average aligned responses</span><strong>{history.length ? alignedAverage + " / " + scenario.decisions.length : "—"}</strong></div>
          </div>
          {previousRun ? (
            <div className={styles.lastRun}>
              <span>LAST COMPLETED</span>
              <strong>{scenario.title}</strong>
              <small>{new Date(previousRun.completedAt).toLocaleDateString()} · {previousRun.alignedCount}/{scenario.decisions.length} aligned with objectives</small>
            </div>
          ) : (
            <div className={styles.emptyHistory}>
              <span className={styles.emptyHistoryIcon}><ClockIcon /></span>
              <strong>Your first rehearsal starts here.</strong>
              <p>Completed practice sessions appear here. The record remains in this browser and is not a credential.</p>
            </div>
          )}
          <div className={styles.localNote}>No account required · No cloud sync · No patient information</div>
        </aside>
      </div>

      <div className={styles.secondaryScenarios}>
        <div className={styles.sectionHeading}><div><div className={styles.eyebrow}>THE SIMULATION LIBRARY</div><h2>More scenarios, built with educators.</h2></div><span>Roadmap</span></div>
        <div className={styles.comingGrid}>
          <article><span className={styles.comingIcon}>02</span><div className={styles.eyebrow}>PATIENT SAFETY</div><h3>The identity discrepancy</h3><p>Practise pausing when patient details do not match and communicating the discrepancy.</p><Status>Planned · review required</Status></article>
          <article><span className={styles.comingIcon}>03</span><div className={styles.eyebrow}>INTERPROFESSIONAL TEAMWORK</div><h3>When the picture changes</h3><p>Practise speaking up, sharing new information and using the local escalation pathway.</p><Status>Planned · review required</Status></article>
        </div>
      </div>

      <div className={styles.simulationMethod}>
        <div><div className={styles.eyebrow}>THE CLINSTEP METHOD</div><h2>Brief. Decide. Reflect.</h2><p>Each simulation should start with clear objectives, create a safe space to practise and end with a planned debrief—not just a score.</p></div>
        <div className={styles.methodSteps}><div><span>01</span><strong>Prebrief</strong><small>Role, purpose, context and ground rules</small></div><div><span>02</span><strong>Rehearse</strong><small>Decisions with visible reasoning and feedback</small></div><div><span>03</span><strong>Debrief</strong><small>Reflection, rationale and next practice</small></div></div>
      </div>

      <div className={styles.governanceStrip}>
        <div><div className={styles.eyebrow}>CONTENT GOVERNANCE</div><strong>Human review before clinical release.</strong><p>Every scenario needs a qualified reviewer, traceable references, version history and a clear educational scope. AI cannot approve clinical content.</p></div>
        <button className={styles.textButton} type="button" onClick={() => setWorkspace("educator")}>View faculty review model <ArrowIcon /></button>
      </div>
    </section>
  );
}
