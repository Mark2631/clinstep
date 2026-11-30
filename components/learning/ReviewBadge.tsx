import type { Skill } from "../../lib/skills";

export function ReviewBadge({ skill, compact = false }: { skill: Skill; compact?: boolean }) {
  const governance = skill.governance;
  const reviewed = governance.status === "reviewed"
    && Boolean(governance.reviewer && governance.reviewerQualification && governance.reviewedDate);
  const inReview = governance.status === "in_review";
  const label = reviewed
    ? compact ? "Reviewed" : `Reviewed · v${governance.version} · ${governance.reviewedDate}`
    : inReview ? "Under review" : compact ? "Not reviewed" : "Student preview · not clinically reviewed";
  const details = reviewed
    ? `Reviewed by ${governance.reviewer}, ${governance.reviewerQualification}`
    : "No qualified clinical reviewer or review date is recorded for this student-preview skill.";

  return (
    <span className={`review-badge review-badge--${reviewed ? "reviewed" : inReview ? "in-review" : "preview"}`} title={details} aria-label={label}>
      <span aria-hidden="true" className="review-badge__dot" />
      {label}
    </span>
  );
}
