# Agent Instructions — Explore Cambo

You are contributing to **Explore Cambo**, a bilingual Cambodia travel discovery and itinerary platform.

## 1. Read before changing code

Before implementing a feature:
1. Read `Explore-Cambo-Blueprint.md`.
2. Read `docs/PROJECT.md` and `docs/ARCHITECTURE.md`.
3. Read the relevant domain document (`DATABASE.md`, `API.md`, `DESIGN.md`, `CONTENT_GUIDE.md`, `TESTING.md`, or `SECURITY.md`).
4. Read the applicable skill in `.agents/skills/`.
5. Inspect the existing implementation before proposing structural changes.
6. Review the currently available account skills, connected plugins/connectors, and relevant tools before choosing workflows, providers, or integrations. Follow `docs/INTEGRATIONS_AND_ACCOUNT_TOOLS.md`.

Do not assume a feature exists because it is described here. The repository starts as a plan; mark implementation status honestly.

## 2. Product principles

- Build web first. Stabilize and version the API before beginning the mobile app.
- Support Khmer and English from the beginning.
- Treat Cambodia's administrative geography as structured, versioned reference data.
- Prefer trustworthy, sourced, recently verified destination information over volume.
- Never invent opening hours, prices, travel times, accessibility claims, historical facts, or image rights.
- Clearly distinguish verified facts, estimates, unknown values, and user-generated content.
- Do not silently overwrite a traveler's manual itinerary edits.
- Keep the experience responsive, accessible, fast, and usable on low-bandwidth connections.

## 3. Engineering rules

- TypeScript strict mode for application code.
- Validate all external input at system boundaries with shared Zod schemas.
- Keep business rules out of route handlers and UI components.
- Use explicit domain services and repository/data-access boundaries.
- Use database migrations; never rely on an undocumented manual schema edit.
- Use transactions for multi-record itinerary changes.
- Enforce authorization on the server for every private resource.
- Never expose secrets, database credentials, private media keys, or internal stack traces.
- Avoid `any`; if unavoidable, explain and isolate it.
- Prefer small reusable components and focused modules over giant files.
- Do not add a dependency without explaining the need and checking maintenance/licensing.
- Pin compatible dependency versions at implementation time; do not copy stale version numbers from planning documents.

## 4. Simple, readable implementation and naming

- Prefer the simplest implementation that fully satisfies the requirement. Simple must still mean functional, validated, secure, and tested.
- Do not remove necessary behavior, error handling, accessibility, or validation just to reduce line count.
- Avoid clever one-liners, deeply nested logic, unnecessary abstractions, duplicated code, and premature optimization.
- Use clear variable, function, component, and file names. A beginner should be able to guess a file's purpose from its name.
- Name files by feature + purpose, for example `place-search-form.tsx`, `place-card.tsx`, `trip-budget-summary.tsx`, `place-service.ts`, and `trip-validation.ts`.
- Avoid vague or repeated names such as `data.ts`, `helpers.ts`, `utils.ts`, `service.ts`, and `types.ts` when a more specific name is possible.
- Keep framework-required filenames such as Next.js `page.tsx` and `layout.tsx`; put feature-specific logic in clearly named neighboring files.
- Group related files by feature. Do not create a folder for a single file unless it improves clarity or matches a framework convention.
- Do not create a component, hook, helper, package, repository layer, or configuration file unless it has a real purpose now.
- Keep files focused and reasonably small, but do not split code into many tiny files that make a feature harder to follow.
- Add comments to explain non-obvious decisions and business rules, not to repeat what the code already says.
- When choosing between a short clever solution and a slightly longer readable solution, choose readability.

## 5. Design, UX, and accessibility

- Treat `docs/DESIGN.md` as a product requirement, not optional visual guidance.
- Read `docs/UX_RESEARCH_AND_REFERENCES.md` before designing major user-facing flows; use its reference analysis, journeys, research caveats, and usability tasks.
- Do not generate generic template UI. Each major section must solve a named traveler/admin task and pass the anti-template quality gate in the UX research document.
- Treat personas and findings as hypotheses until validated with real Cambodian and international travelers; never fabricate user research evidence.
- Explore Cambo must feel premium, warm, adventurous, contemporary, and distinctly Cambodian while remaining immediately understandable to first-time travelers.
- Optimize for task clarity before decoration: one primary purpose/action per screen, progressive disclosure, persistent context, clear feedback, and no dead ends.
- Design complete user journeys and all states (default, loading, empty, error, success, disabled, offline/slow network), not just attractive static screens.
- Never sacrifice readability for card density, animation, photography, or visual effects.
- Keep Khmer and English equally polished; test real Khmer copy, long labels, mixed scripts, line-height, and responsive wrapping.
- Use authentic, rights-cleared Cambodian imagery with responsive loading, meaningful alt text, and attribution metadata.
- Follow `docs/DESIGN.md` tokens and component rules.
- Use Lucide icons; do not use emoji as interface icons.
- Do not introduce gradients unless the design system is deliberately revised.
- Respect `prefers-reduced-motion`.
- Keep motion restrained and purposeful: use it for feedback, hierarchy, and meaningful transitions, not as constant decoration. Follow the duration, placement, and behavior rules in `docs/DESIGN.md`.
- Use CSS transitions first; use GSAP only for sequences that genuinely need coordination. Do not add another animation or 3D dependency without a documented product need and dependency review.
- Use 3D sparingly through lightweight CSS perspective/layering. Do not introduce Three.js, React Three Fiber, WebGL, or heavy 3D assets for decorative effects.
- Disable nonessential motion/tilt for `prefers-reduced-motion` and coarse-pointer/touch contexts. Provide a complete static fallback; never rely on motion or depth to communicate meaning.
- Never tilt or distort readable text, forms, maps, controls, or interactive hit targets. Keep maps geographically stable and check low-end mobile performance.
- Every interactive element needs keyboard support, visible focus, an accessible name, and appropriate disabled/loading states.
- Target WCAG 2.2 AA for the web experience.
- Test Khmer font coverage, line height, wrapping, truncation, and mixed Khmer/Latin content.

## 6. Data and content integrity

- Preserve official administrative codes as strings (leading zeroes matter).
- Store Khmer and English names separately; do not infer translations from transliteration.
- Keep source URL, publisher, verification date, contributor, and review state for factual content.
- Keep currency explicit (USD or KHR); never silently convert using an unstated rate.
- Store timestamps in UTC and display them in the user's locale/time zone.
- Respect photo ownership, licenses, attribution, and takedown requests.

## 7. Security and privacy

- Follow `docs/SECURITY.md`.
- Hash passwords using a modern password-hashing algorithm; never store plaintext passwords.
- Use secure, HTTP-only, same-site cookies for browser sessions where applicable.
- Apply CSRF protection when cookie-authenticated mutations require it.
- Rate-limit authentication, account recovery, uploads, and expensive search/planning endpoints.
- Validate file type, size, content, and ownership for uploads.
- Log security-relevant events without logging passwords, tokens, or sensitive personal data.
- Collect the minimum personal data required for the feature.

## 8. Testing and completion

For each change:
1. Add or update unit tests.
2. Add integration tests for API/database behavior.
3. Add end-to-end coverage for critical user journeys when relevant.
4. Run formatting, linting, type-checking, tests, and build checks that exist.
5. Test loading, empty, error, and success states.
6. Check keyboard access and responsive layouts for UI changes.
7. Update docs and `docs/TODO.md`.

Never claim tests passed unless they were actually run. Never mark a roadmap item complete based only on code being written; include evidence.


## 10. Account skills, plugins, connectors, and tools (mandatory)

Before planning a substantial feature, choosing an external provider, or starting a new development phase:
1. Check the skills actually available in the current AI assistant account/session. Read relevant skill instructions before using them; never guess a skill name or URI.
2. Check available connected plugins/connectors and their usable actions. Distinguish **connected/usable**, **available but not installed**, **pending**, and **unavailable**. A marketplace search result is not proof that an integration is connected.
3. Check built-in tools and existing project dependencies first. Prefer a capability already available over adding another service or package.
4. Search the plugin directory only when an external capability is genuinely needed and no current tool/connection can provide it. Choose the smallest useful set.
5. Never install, connect, authorize, or change permissions without the user's explicit approval. Explain any connection the user must complete.
6. Verify that a connected integration exposes the exact actions and data needed. Do not assume a plugin supports arbitrary APIs, production credentials, or direct application runtime access.
7. Keep AI assistant account tools separate from Explore Cambo's production integrations. An AI assistant connector may help with research or project work but is not automatically a backend service that the deployed website can call.
8. Record the check date, relevant available skills/tools, connection status, decision, and any limitation in `docs/INTEGRATIONS_AND_ACCOUNT_TOOLS.md`. Recheck when starting a later phase because account availability can change.

Do not add dependencies, paid APIs, or external services just because they appear in a search result. Compare functionality, Cambodia coverage, pricing, quotas, licensing, data privacy, reliability, and maintenance before recommending one.

## 11. Change reporting

At the end of a task, report:
- What changed and why.
- Exact paths changed.
- Commands/tests run and their results.
- Known limitations, risks, and follow-up tasks.
- Any migration, environment variable, or manual setup required.

Keep progress notes factual. Do not rewrite unrelated files or change public API contracts without documenting the reason.


## Early homepage exception (2026-12-28)

The homepage may be built before Phase 5 in a minimal `apps/web` Next.js setup.
It needs no database or API. Sample content must be clearly labelled as demo data.
This does not mark Phase 1 or Phase 5 as complete.

## AI assistant tools

Before starting a task, check available AI assistant capabilities, tools, skills, plugins,
connectors, and relevant integrations when they can materially help the task.
