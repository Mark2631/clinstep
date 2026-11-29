# ClinStep UX, Information Architecture and Accessibility Standards

**Status:** Working product standard  
**Applies to:** Public student preview and future authenticated versions

## 1. Product UX principle

ClinStep is a learning environment, not a general-purpose portal. Every page should help a learner answer three questions:

1. Where am I?
2. What can I do here?
3. What is the next useful step?

Use clear labels, predictable navigation and progressive disclosure. Do not make the learner understand the internal structure of the software.

## 2. Information architecture

### Global navigation

- **Home** — resume learning and discover a small set of relevant learning paths.
- **Explore** — search and browse the complete course catalogue.
- **My learning** — saved courses, recent activity and progress.
- **Profile** — local learner preferences and programme selection.
- **About** — what ClinStep is, its limitations and how content is governed.

Keep the primary navigation stable across screens. On mobile, use a compact bottom navigation for the most frequent destinations and an accessible menu for secondary destinations. Do not create separate navigation systems that use different labels for the same destination.

### Learning hierarchy

`Discipline → Programme → Course unit → Learning path → Lesson → Activity`

A learning path contains:

1. Overview — scope, objectives, level, estimated time, source and content status.
2. Learn — concepts, explanations, demonstrations and references.
3. Practise — guided rehearsal, fictional scenarios and explanatory feedback.
4. Assess — knowledge checks mapped to learning objectives.
5. Review — result, missed concepts and a clear route back to relevant learning.

A learner must always be able to return to the course outline and understand their current position. Avoid deep navigation that hides context. Use breadcrumbs or an equivalent back-to-course control when the hierarchy is more than one level deep.

## 3. Page hierarchy

### Home

1. Clear value proposition and one primary action.
2. Continue learning, only when meaningful progress exists.
3. Course/discipline discovery.
4. A small number of featured learning paths.
5. Student-preview notice and safety boundary.

Do not show fabricated learner counts, decorative analytics or progress metrics without underlying data.

### Explore

1. Page title and short explanation.
2. Search.
3. Course/programme filters.
4. Result count and matching course cards.
5. Helpful empty state with a clear reset action.

Search and filters must work together, preserve understandable state and never hide the entire catalogue without a way to recover.

### Course overview

1. Course title and plain-language summary.
2. Discipline/programme and learner level.
3. Learning objectives.
4. Estimated time and content/review status.
5. Primary action to start or continue.
6. Ordered lesson outline.
7. Publisher, references and last-reviewed information where available.

### Lesson

1. Course context and lesson position.
2. One descriptive lesson heading.
3. Short readable content sections.
4. Demonstration media with captions/transcript or a text alternative where available.
5. Relevant source links close to the supported content.
6. Previous/next lesson and a clear completion action.

### Practice and assessment

- Explain the task before the learner begins.
- Make the current question/step and progress clear.
- Provide specific feedback after an answer.
- Explain why an answer is appropriate; do not rely on colour alone.
- Distinguish knowledge checks from hands-on skill assessment.
- End with a result and a relevant next action, never a dead end.

## 4. Navigation and interaction rules

- Use one clear page title and a logical heading order.
- Use links for navigation and buttons for actions.
- Give controls descriptive accessible names.
- Show the current navigation location programmatically, not only with colour.
- Preserve visible keyboard focus.
- Provide a skip link to the main content.
- Menus expose their expanded/collapsed state.
- Touch targets should be comfortably usable on small screens; aim for at least 44 CSS pixels where practical.
- Avoid hover-only functionality.
- Provide empty, loading, success and error states for asynchronous or stateful actions.
- Confirm destructive actions and provide a recovery path where possible.
- Do not use icon-only controls without an accessible name.

## 5. Accessibility target

Target **WCAG 2.2 Level AA** as the baseline. This is an implementation target, not a claim of formal certification.

Review the four WCAG principles:

- **Perceivable:** text alternatives, captions, sufficient contrast, adaptable layouts and no colour-only meaning.
- **Operable:** keyboard access, visible focus, adequate target size and no keyboard traps.
- **Understandable:** predictable navigation, clear instructions, consistent labels and useful error messages.
- **Robust:** semantic HTML, accessible names/states and compatibility with assistive technologies.

Also test zoom/reflow, reduced motion, screen-reader landmarks and form labels. Automated checks are useful but do not replace manual keyboard and assistive-technology testing.

## 6. Health education content standards

- Use plain language and explain unfamiliar terms.
- State learning objectives and learner level.
- Separate educational concepts from approved clinical procedure instructions.
- Attribute external resources and identify their publisher.
- Keep source links close to the relevant content.
- Display review date and version for approved clinical modules.
- Never present unreviewed content as approved instruction.
- Do not use interface photography as evidence of a clinical technique.
- Never claim that completing a digital quiz demonstrates psychomotor competence or clinical readiness.

Clinical content governance remains defined in [CLINICAL_CONTENT_GOVERNANCE.md](./CLINICAL_CONTENT_GOVERNANCE.md).

## 7. Mobile and low-connectivity standards

- Design for small Android screens first, then scale up.
- Keep the initial page light; avoid unnecessary animation and large media downloads.
- Do not autoplay video.
- Provide direct links to original video sources as a fallback.
- Use responsive image sizes and meaningful alt text.
- Keep core text available even when media fails.
- Test with throttled connections, interrupted requests and real devices.
- Do not claim offline availability until it has been tested in airplane mode.

## 8. Validation checklist

Before a release, test:

- A first-time learner can identify the product and begin a course without coaching.
- A returning learner can resume the correct course and lesson.
- A learner can find a course using search and filters, then clear filters.
- Every navigation item leads to a real destination.
- Every learning stage has a clear start, completion and next step.
- Keyboard users can skip navigation and operate the main journey.
- Mobile navigation announces its state and does not cover essential content.
- Text remains readable at 200% zoom and on 360px-wide screens.
- Focus indicators, contrast and reduced-motion behaviour are checked.
- Media failure leaves a useful text or external-link fallback.
- No student is asked to enter identifiable patient information.
- No content is represented as clinically approved without the required review.

## 9. Reference standards and guidance

- W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/wcag/).
- W3C WAI, [WCAG 2 Overview](https://www.w3.org/WAI/standards-guidelines/wcag/).
- NHS Digital Service Manual, [Accessibility guidance for design](https://service-manual.nhs.uk/accessibility/design).
- NHS Digital Service Manual, [Accessibility guidance for content](https://service-manual.nhs.uk/accessibility/content).
- NHS Digital Service Manual, [Standard for creating health content](https://service-manual.nhs.uk/content/standard-for-creating-health-content).
- Nielsen Norman Group, [Information Architecture vs. Sitemaps](https://www.nngroup.com/articles/information-architecture-sitemaps/).
- Nielsen Norman Group, [Information Architecture: Study Guide](https://www.nngroup.com/articles/ia-study-guide/).

Use these as principles and testable references. Do not copy another product's brand, page layouts or proprietary content.
