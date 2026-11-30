"use client";

import { useId, useState, type FormEvent } from "react";
import type { Skill } from "../../lib/skills";

export function ClinicalIssueReport({ skill }: { skill: Skill }) {
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState("urgent");
  const [section, setSection] = useState("Procedure");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("");
  const panelId = useId();

  async function shareReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const report = [
      "CLINSTEP CLINICAL CONTENT CONCERN",
      `Skill: ${skill.title} (${skill.id})`,
      `Content version: ${skill.governance.version}`,
      `Severity: ${severity === "urgent" ? "Potential safety concern — urgent review requested" : "Non-urgent content correction"}`,
      `Section: ${section}`,
      `Details: ${details.trim()}`,
      "",
      "No patient-identifiable information has been included.",
      "This report was prepared from the public student preview."
    ].join("\n");

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: "ClinStep clinical content concern", text: report });
        setStatus("The report was shared using your device's share sheet. It has not been submitted directly to ClinStep.");
        return;
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(report);
      setStatus("The report was copied. Send it to the ClinStep project maintainers through your usual contact channel; this preview has no report-submission backend.");
    } catch {
      setStatus("Sharing and clipboard access are unavailable in this browser. Copy the report details manually.");
    }
  }

  return (
    <section className="clinical-issue-report">
      <button type="button" className="clinical-report-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
        Report a clinical content concern
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <form id={panelId} className="clinical-report-form" onSubmit={shareReport}>
          <p>Use this route for a possible clinical inaccuracy, unsafe wording, outdated source or incorrect sequence. Do not include patient names, records, photographs or other identifiable health information.</p>
          <label>Urgency
            <select value={severity} onChange={(event) => setSeverity(event.target.value)}>
              <option value="urgent">Potential patient-safety concern — urgent review</option>
              <option value="routine">Non-urgent content correction</option>
            </select>
          </label>
          <label>Where is the issue?
            <select value={section} onChange={(event) => setSection(event.target.value)}>
              <option>Overview</option><option>Learn</option><option>Procedure</option><option>Practice</option><option>Assess</option><option>Reference / media</option>
            </select>
          </label>
          <label>Describe the concern
            <textarea value={details} onChange={(event) => setDetails(event.target.value)} rows={4} minLength={8} required placeholder="Describe the wording, step or source that should be checked." />
          </label>
          <button type="submit" className="primary-button">Prepare report</button>
          {status && <p className="clinical-report-status" role="status">{status}</p>}
        </form>
      )}
    </section>
  );
}
