# ClinStep Architecture Decisions

## Current architecture
Static-first Next.js App Router, React and TypeScript. Interaction runs client-side. Learning catalogue and sample activity are authored in source. Minimal progress is stored in localStorage.

Why: current features do not require a server/database; open access should not require authentication; the core learning loop can be validated before backend complexity.

## Current data flow
- Catalogue and sample content: application source.
- Progress: localStorage key clinstep-progress-v1.
- No API routes, server actions, database, account profile, AI provider or analytics tracker.

localStorage is device/browser-specific, may be cleared and is unsuitable for sensitive information. Never store patient data or clinical records.

## Future modular boundaries
content; learning; assessment; governance; UI. Avoid microservices. A modular monolith is enough for this product.

## Backend decision gate
Add a backend only when validated needs exist for cross-device sync, educator workflow, institution cohorts or protected content authoring. Evaluate free-tier limits, data ownership, backups, access control and privacy first. Supabase may be evaluated later; it is not required for this release.

## Security and privacy
No secrets in browser code. No patient-identifiable data. Minimize student data. Validate future user content. Enforce authorization at the data layer. Separate author, clinical reviewer and publisher roles. Preserve audit history. No third-party trackers by default.

## Deployment
Vercel is the initial host. GitHub main should be the source of truth after Git integration. Verify production builds before declaring a release.
