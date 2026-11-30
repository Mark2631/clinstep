import type { Skill } from "../../lib/skills";
import { ReviewBadge } from "./ReviewBadge";

function DetailList({ items, empty }: { items: string[]; empty: string }) {
  if (!items.length) return <p className="procedure-empty">{empty}</p>;
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProcedureTab({ skill }: { skill: Skill }) {
  const procedure = skill.procedure;
  if (!procedure) return <div className="procedure-pending" role="status"><strong>No reviewed procedure is available for this skill.</strong><p>Use your programme’s current skills-lab guide and confirm the sequence with your educator.</p></div>;

  return (
    <section className="procedure-tab" aria-labelledby="procedure-title">
      <div className="procedure-heading">
        <div>
          <div className="eyebrow">PREPARATION & REFERENCE</div>
          <h2 id="procedure-title">Procedure and preparation</h2>
          <p>{procedure.summary}</p>
        </div>
        <ReviewBadge skill={skill} />
      </div>

      <div className="procedure-callout" role="note">
        <strong>Before practical work</strong>
        <p>This page is a study aid. It is not an institution-approved checklist and does not authorize independent patient care. Use your current programme and skills-lab materials under supervision.</p>
      </div>

      <div className="procedure-grid">
        <section className="procedure-panel">
          <h3>Preparation checklist</h3>
          <ul>
            <li>Find the current skills-lab guide or approved checklist for your programme.</li>
            <li>Confirm the equipment, terminology and sequence expected by your educator.</li>
            <li>Clarify uncertainties with the supervising educator before practical rehearsal.</li>
          </ul>
        </section>
        <section className="procedure-panel">
          <h3>Equipment</h3>
          <DetailList items={procedure.equipment} empty="No equipment list has been reviewed and published for this preview. Check the equipment list supplied by your institution." />
        </section>
      </div>

      <section className="procedure-panel procedure-safety" aria-labelledby="procedure-safety-title">
        <div className="eyebrow">SCOPE & SAFETY</div>
        <h3 id="procedure-safety-title">Safety information</h3>
        <div className="procedure-safety-grid">
          <div>
            <h4>Indications</h4>
            <DetailList items={procedure.indications} empty="No programme-specific indications are published in this preview." />
          </div>
          <div>
            <h4>Contraindications</h4>
            <DetailList items={procedure.contraindications} empty="No programme-specific contraindications are published in this preview." />
          </div>
        </div>
        <h4>Precautions</h4>
        <DetailList items={procedure.precautions} empty="Follow the current institutional procedure and educator guidance." />
        <h4>Escalation</h4>
        <p>{procedure.escalationNote}</p>
      </section>

      <section className="procedure-panel procedure-steps" aria-labelledby="procedure-steps-title">
        <div className="eyebrow">QUICK REFERENCE</div>
        <h3 id="procedure-steps-title">Sequence summary</h3>
        {procedure.steps.length ? (
          <>
            <p className="procedure-empty">This sequence is a conceptual learning aid, not an approved clinical procedure. Review the linked source and local teaching material.</p>
            <ol>
              {procedure.steps.slice().sort((a, b) => a.order - b.order).map((step) => (
                <li key={step.order} className={step.isCriticalSafetyStep ? "procedure-step--critical" : ""}>
                  <div className="procedure-step-title">
                    <strong>{step.instruction}</strong>
                    {step.isCriticalSafetyStep && <span className="critical-label"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6 14.2 13H1.8L8 1.6Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M8 5.2v3.6m0 2.1h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>Safety-critical</span>}
                  </div>
                  <p>{step.rationale}</p>
                  {step.commonErrors.length > 0 && <div className="procedure-errors"><b>Common errors to notice</b><ul>{step.commonErrors.map((error) => <li key={error}>{error}</li>)}</ul></div>}
                  {step.media?.videoId && skill.lessons.some((lesson) => lesson.videoId === step.media?.videoId) && <a className="procedure-step-media-link" href={`https://www.youtube.com/watch?v=${step.media.videoId}&t=${Math.max(0, Math.floor(step.media.timestamp))}s`} target="_blank" rel="noreferrer">▶ {step.media.label}</a>}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="procedure-pending">
            <strong>No reviewed practical sequence is available yet.</strong>
            <p>ClinStep will not invent or publish procedure steps without a qualified clinical review and programme-specific source mapping.</p>
          </div>
        )}
      </section>
    </section>
  );
}
