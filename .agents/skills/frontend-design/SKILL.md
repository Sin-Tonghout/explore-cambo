# Skill: Frontend Design

## Purpose
Build polished, accessible, bilingual Explore Cambo web interfaces consistent with `docs/DESIGN.md`.

## Before coding
- Read `AGENTS.md`, `docs/PROJECT.md`, and `docs/DESIGN.md`.
- Identify the user task and page state.
- Inspect existing components and tokens before creating new ones.

## Experience quality bar
- Design for a real traveler, not a portfolio screenshot. Every screen needs a clear user goal, one dominant primary action, understandable labels, and a useful next step.
- Make the product feel warm, premium, contemporary, adventurous, and recognizably Cambodian. Use authentic licensed local photography and the established forest/ivory/sandstone visual system.
- Prefer editorial hierarchy, strong typography, generous spacing, and restrained details over generic card grids, excessive rounded containers, glass effects, or decorative gradients.
- Design the complete journey and all interaction states before calling a screen complete. Never deliver only the happy path.
- Make first-time use self-explanatory; do not assume users understand Cambodian administrative geography, travel jargon, or map conventions.

## Simple and readable code
- Build the smallest complete solution that meets the feature requirements; do not remove necessary functionality to make code shorter.
- Prefer clear names and straightforward logic over clever shortcuts or compressed code.
- Use descriptive filenames such as `destination-card.tsx`, `destination-gallery.tsx`, and `trip-day-editor.tsx`.
- Keep feature-specific components in their feature folder; share a component only when multiple features genuinely use it.
- Keep framework-required filenames such as `page.tsx`, but move substantial UI into a clearly named component file.
- Avoid generic repeated filenames (`helpers.ts`, `utils.ts`, `data.ts`, `types.ts`) and unnecessary hooks, wrappers, folders, and abstractions.
- Do not split a small component into several files without a clear benefit. Keep each file focused and easy to scan.

## Rules
- Use Next.js App Router, React, TypeScript, and the project's chosen Tailwind setup.
- Use server components by default where appropriate; add client components only for interaction.
- Use reusable components and feature folders.
- Use semantic HTML and accessible names.
- Use Lucide icons, never emoji as interface icons.
- Use the design tokens; do not invent a new palette per page.
- Design loading, empty, error, success, disabled, offline/slow-network, and unsaved-change states.
- Preserve search/filter/map context and user edits across navigation where expected.
- Make map interactions available through an equivalent accessible list; never rely on drag-and-drop or hover alone.
- Put source, verification date, and estimated/unknown labels beside relevant travel facts.
- Use clear action verbs, persistent form labels, field-level validation, and confirmation for destructive actions.
- Test Khmer font coverage, line height, overflow, and mixed-script content.
- Keep forms understandable and show field-level validation.
- Avoid unnecessary client-side JavaScript and oversized animation packages.

## Definition of done
- Responsive at mobile/tablet/desktop widths, including 360 px without page-level horizontal scrolling.
- A representative traveler task has been usability-tested; visual inspection alone is not sufficient.
- Keyboard usable with visible focus.
- Contrast and reduced motion reviewed.
- Khmer/English layout checked.
- Type check, lint, and relevant tests pass.
- Exact changed paths and test results reported.


## Research-led, human-centered design

Before designing a major screen, read `docs/UX_RESEARCH_AND_REFERENCES.md` and `docs/DESIGN.md`. Use the reference products as pattern research, not visual templates to clone. Start from the user's real task, context, and likely constraints. Design the complete flow, including alternate paths, empty/error/offline/permission states, and mobile behavior. Use realistic Cambodian place content and bilingual Khmer/English examples. Never invent ratings, user counts, research findings, prices, opening hours, or destination facts. Complex workflows require wireframes and an interactive prototype before polished implementation. Validate with task-based usability sessions and document what changed from feedback. Reject generic card walls, decorative dashboards, gratuitous gradients, meaningless motion, and controls that do not work.
