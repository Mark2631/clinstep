"use client";

import { useState } from "react";
import type { PracticeItem, PracticeAttempt } from "../../lib/skills";

export function PracticeLab({
  items,
  onAttempt,
  onContinue,
}: {
  items: PracticeItem[];
  onAttempt: (attempt: Omit<PracticeAttempt, "attemptedAt">) => void;
  onContinue: () => void;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [choice, setChoice] = useState<number | null>(null);
  const [scenarioChecked, setScenarioChecked] = useState(false);
  const [branchChoice, setBranchChoice] = useState<number | null>(null);
  const [branchChecked, setBranchChecked] = useState(false);
  const [sequenceOrder, setSequenceOrder] = useState<number[]>(() =>
    items[0]?.type === "sequence" ? items[0].steps.map((_, index) => index) : [],
  );
  const [sequenceChecked, setSequenceChecked] = useState(false);
  const [errorChoice, setErrorChoice] = useState<number | null>(null);
  const [errorChecked, setErrorChecked] = useState(false);

  const active = items.find((item) => item.id === activeId) ?? items[0];
  if (!active) {
    return (
      <div className="empty-learning">
        <h3>Rehearsal is not available yet.</h3>
        <p>This learning route does not contain a practice activity.</p>
      </div>
    );
  }

  function selectItem(id: string) {
    const next = items.find((item) => item.id === id);
    setActiveId(id);
    setChoice(null);
    setScenarioChecked(false);
    setBranchChoice(null);
    setBranchChecked(false);
    setSequenceOrder(next?.type === "sequence" ? next.steps.map((_, index) => index) : []);
    setSequenceChecked(false);
    setErrorChoice(null);
    setErrorChecked(false);
  }

  function moveSequenceItem(index: number, direction: -1 | 1) {
    setSequenceOrder((current) => {
      const destination = index + direction;
      if (destination < 0 || destination >= current.length) return current;
      const next = current.slice();
      [next[index], next[destination]] = [next[destination], next[index]];
      return next;
    });
    setSequenceChecked(false);
  }

  const modes = items.map((item) => ({
    id: item.id,
    label: item.type === "scenario" ? "Scenario" : item.type === "sequence" ? "Sequence" : "Spot the error",
  }));

  return (
    <section className="practice-lab" aria-label="Rehearsal activities">
      <div className="practice-lab-heading">
        <div>
          <div className="eyebrow">ACTIVE REHEARSAL</div>
          <h2>Rehearse the decision, not just the answer.</h2>
          <p>Work through the activity, check your response and read the reasoning. These fictional exercises support learning; they do not assess hands-on competence.</p>
        </div>
      </div>

      <div className="practice-mode-tabs" role="group" aria-label="Choose rehearsal activity">
        {modes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={active.id === mode.id ? "active" : ""}
            onClick={() => selectItem(mode.id)}
            aria-pressed={active.id === mode.id}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {active.type === "scenario" && (
        <div className="practice-lab-card practice-question">
          <div className="eyebrow">FICTIONAL SCENARIO</div>
          <h3>{active.title}</h3>
          <div className="scenario-card"><span>CONTEXT</span><p>{active.context}</p></div>
          <h4>{active.prompt}</h4>
          <div className="practice-lab-options">
            {active.options.map((option, index) => (
              <button
                key={option.label}
                type="button"
                className={"practice-option " + (choice === index ? "chosen" : "")}
                onClick={() => {
                  setChoice(index);
                  setScenarioChecked(false);
                  setBranchChoice(null);
                  setBranchChecked(false);
                }}
                aria-pressed={choice === index}
              >
                <span>{String.fromCharCode(65 + index)}</span>{option.label}
              </button>
            ))}
          </div>
          {choice !== null && !scenarioChecked && (
            <button
              className="primary-button"
              type="button"
              onClick={() => {
                setScenarioChecked(true);
                onAttempt({ activityId: active.id, type: "scenario", correct: active.options[choice].correct });
              }}
            >
              Check answer
            </button>
          )}
          {choice !== null && scenarioChecked && (
            <div className={active.options[choice].correct ? "practice-lab-feedback practice-feedback is-correct" : "practice-lab-feedback practice-feedback is-review"} role="status">
              <strong>{active.options[choice].correct ? "Reasoning aligned" : "Review this choice"}</strong>
              <p>{active.options[choice].feedback}</p>
            </div>
          )}
          {choice !== null && scenarioChecked && !active.options[choice].followUp && (
            <button className="primary-button practice-continue" type="button" onClick={onContinue}>Continue to knowledge check</button>
          )}
          {choice !== null && scenarioChecked && active.options[choice].followUp && (
            <div className="practice-branch">
              <div className="eyebrow">NEXT DECISION</div>
              <h4>{active.options[choice].followUp!.prompt}</h4>
              {active.options[choice].followUp!.options.map((option, index) => (
                <button
                  key={option.label}
                  type="button"
                  className={branchChoice === index ? "chosen" : ""}
                  onClick={() => { setBranchChoice(index); setBranchChecked(false); }}
                  aria-pressed={branchChoice === index}
                >
                  {option.label}
                </button>
              ))}
              {branchChoice !== null && !branchChecked && (
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => {
                    setBranchChecked(true);
                    onAttempt({ activityId: active.id + ":branch", type: "scenario", correct: active.options[choice].followUp!.options[branchChoice].correct });
                  }}
                >
                  Check follow-up
                </button>
              )}
              {branchChoice !== null && branchChecked && (
                <div role="status" className={active.options[choice].followUp!.options[branchChoice].correct ? "branch-feedback is-correct" : "branch-feedback is-review"}>
                  {active.options[choice].followUp!.options[branchChoice].feedback}
                </div>
              )}
            </div>
          )}
          {choice !== null && scenarioChecked && active.options[choice].followUp && branchChecked && (
            <button className="primary-button practice-continue" type="button" onClick={onContinue}>Continue to knowledge check</button>
          )}
        </div>
      )}

      {active.type === "sequence" && (
        <div className="practice-lab-card">
          <div className="eyebrow">SEQUENCE RECONSTRUCTION</div>
          <h3>{active.title}</h3>
          <p>{active.prompt}</p>
          <ol className="sequence-list" aria-label="Reorder these steps">
            {sequenceOrder.map((stepIndex, index) => (
              <li key={stepIndex}>
                <span className="sequence-position" aria-label={`Position ${index + 1}`}>{index + 1}</span>
                <strong>{active.steps[stepIndex]}</strong>
                <div className="sequence-controls">
                  <button type="button" onClick={() => moveSequenceItem(index, -1)} disabled={index === 0} aria-label={`Move ${active.steps[stepIndex]} up`}>↑</button>
                  <button type="button" onClick={() => moveSequenceItem(index, 1)} disabled={index === sequenceOrder.length - 1} aria-label={`Move ${active.steps[stepIndex]} down`}>↓</button>
                </div>
              </li>
            ))}
          </ol>
          <button className="primary-button" type="button" disabled={sequenceChecked} onClick={() => {
            const correct = sequenceOrder.every((value, index) => value === active.correctOrder[index]);
            setSequenceChecked(true);
            onAttempt({ activityId: active.id, type: "sequence", correct });
          }}>
            Check sequence
          </button>
          {sequenceChecked && (
            <div className={sequenceOrder.every((value, index) => value === active.correctOrder[index]) ? "practice-lab-feedback is-correct" : "practice-lab-feedback is-review"} role="status">
              <strong>{sequenceOrder.every((value, index) => value === active.correctOrder[index]) ? "Correct order" : "Review the order"}</strong>
              <p>{active.explanation}</p>
            </div>
          )}
        </div>
      )}

      {active.type === "spotError" && (
        <div className="practice-lab-card">
          <div className="eyebrow">ERROR RECOGNITION</div>
          <h3>{active.title}</h3>
          <p>{active.prompt}</p>
          <div className="spot-error-list">
            {active.walkthrough.map((item, index) => (
              <button
                key={item.label}
                type="button"
                className={errorChoice === index ? "chosen" : ""}
                onClick={() => { setErrorChoice(index); setErrorChecked(false); }}
                aria-pressed={errorChoice === index}
              >
                <span>{index + 1}</span><b>{item.label}</b><small>{item.description}</small>
              </button>
            ))}
          </div>
          {errorChoice !== null && !errorChecked && (
            <button className="primary-button" type="button" onClick={() => {
              setErrorChecked(true);
              onAttempt({ activityId: active.id, type: "spotError", correct: errorChoice === active.correctIndex });
            }}>
              Check selection
            </button>
          )}
          {errorChoice !== null && errorChecked && (
            <div role="status" className={errorChoice === active.correctIndex ? "practice-lab-feedback is-correct" : "practice-lab-feedback is-review"}>
              <strong>{errorChoice === active.correctIndex ? "You found the error" : "Not the error — examine the other parts"}</strong>
              <p>{active.walkthrough[errorChoice].feedback}</p>
              {errorChoice === active.correctIndex && <p>{active.explanation}</p>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
