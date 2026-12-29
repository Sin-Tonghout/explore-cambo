# Roadmap and Task Tracker

**Rule:** Do not check a task until implementation and verification evidence exist.

## Phase 0 — Confirm the plan

- [ ] Review product scope and MVP exclusions.
- [ ] Audit currently available AI assistant account skills, connected plugins/connectors, and native tools; record status and relevant capabilities in `docs/INTEGRATIONS_AND_ACCOUNT_TOOLS.md`.
- [ ] Confirm brand palette and typography.
- [ ] Confirm local AMPPS/MySQL version.
- [ ] Verify Node.js and package-manager versions.
- [ ] Verify current Next.js, Express, Prisma, and Expo compatibility.
- [ ] Select map tile/style and routing providers after license/quota review and Cambodia coverage testing.
- [ ] Review any required external integrations and document API access, pricing, limits, privacy, and fallback behavior.
- [ ] Confirm source for official geography import.
- [ ] Decide session strategy and production hosting.

## Phase 1 — Workspace foundation

- [ ] Create pnpm workspace and root scripts.
- [ ] Add Turborepo only if task orchestration is useful.
- [ ] Create `apps/web` with Next.js App Router and strict TypeScript.
- [ ] Create `apps/api` with Express and strict TypeScript.
- [ ] Add shared contracts/validation packages where genuinely shared.
- [ ] Configure lint, format, type-check, and test scripts.
- [ ] Add `.gitignore`, `.env.example`, and CI workflow.
- [ ] Confirm local MySQL connection.
- [ ] Add health endpoint and structured request logging.

## Phase 2 — Database and domain foundation

- [ ] Create Prisma configuration compatible with selected version.
- [ ] Design initial schema and review migration SQL.
- [ ] Add migrations and seed fixtures.
- [ ] Add source/provenance tables.
- [ ] Test empty-database migration and restore process.

## Phase 3 — Authentication and users

- [ ] Registration and login.
- [ ] Secure session lifecycle and logout.
- [ ] Password recovery design.
- [ ] User profile.
- [ ] Role and permission middleware.
- [ ] Rate limiting and security tests.

## Phase 4 — Geography and places

- [ ] Acquire latest official geography dataset.
- [ ] Verify license, schema, codes, names, and hierarchy.
- [ ] Build import validator and repeatable import.
- [ ] Add geography API.
- [ ] Build place/category/translation schema.
- [ ] Build admin place CRUD and review states.
- [ ] Add provenance and freshness display.

## Phase 5 — Bilingual discovery web

- [ ] Locale routing and language switcher.
- [ ] Khmer/English translation structure.
- [ ] Homepage and Cambodia overview.
- [ ] Explore/search pages.
- [ ] Area detail pages.
- [ ] Place detail page.
- [ ] Responsive and accessibility review.

## Phase 6 — Maps and search

- [ ] Choose licensed tile/style provider.
- [ ] Implement MapLibre adapter.
- [ ] Add attribution and restricted API keys.
- [ ] Build viewport and area filters.
- [ ] Add geocoding only if needed.
- [ ] Select routing provider and test Cambodia coverage.
- [ ] Add stale/estimated route labels.

## Phase 7 — Recommendation and itinerary generation

- [ ] Define planner input schema.
- [ ] Build candidate filters.
- [ ] Implement explainable ranking.
- [ ] Add opening-hour and travel-buffer constraints.
- [ ] Return warnings for missing information.
- [ ] Add trip/day/activity persistence.
- [ ] Preserve locked and user-edited activities.
- [ ] Add concurrency/version checks.

## Phase 8 — Planner editor and budget

- [ ] Timeline editor.
- [ ] Keyboard-accessible reorder.
- [ ] Map synchronization.
- [ ] Add/move/remove/replace activities.
- [ ] Day regeneration preview.
- [ ] USD/KHR expense model.
- [ ] Exchange-rate source/date management.
- [ ] Budget recalculation tests.
- [ ] Save, duplicate, and revocable share links.

## Phase 9 — Community

- [ ] Favorites.
- [ ] Reviews and ratings.
- [ ] Stories.
- [ ] Place submissions.
- [ ] Reporting and moderation workflow.
- [ ] Anti-spam and rate limits.

## Phase 10 — Admin and moderation

- [ ] Dashboard.
- [ ] Geography management.
- [ ] Place and translation management.
- [ ] Media and rights management.
- [ ] User/role management.
- [ ] Moderation queues.
- [ ] Audit logs.
- [ ] Admin authorization tests.

## Phase 11 — Mobile

- [ ] Confirm API contract stability.
- [ ] Create Expo app.
- [ ] Authentication and account.
- [ ] Discovery and search.
- [ ] Map.
- [ ] Trip editor and saved trips.
- [ ] Khmer/English.
- [ ] Device testing and accessibility.

## Phase 12 — Hardening

- [ ] Full authorization review.
- [ ] API contract and E2E tests.
- [ ] WCAG 2.2 AA audit.
- [ ] Khmer typography QA.
- [ ] Performance and low-bandwidth testing.
- [ ] Database backup/restore drill.
- [ ] Security and dependency review.
- [ ] Content quality/freshness audit.

## Phase 13 — Deployment and release

- [ ] Production infrastructure and secrets.
- [ ] Database migration plan.
- [ ] Media storage and CDN.
- [ ] Domain, HTTPS, monitoring.
- [ ] Map provider production quota.
- [ ] Release checklist and rollback plan.
- [ ] Publish privacy policy, terms, and content correction process.

## Early homepage progress (2026-12-29)

- Done: first homepage in `apps/web` with a Khmer/English switch, demo search, three credited photos, and a "coming soon" planning section.
- Open: Khmer wording review, verification of destination text, accessibility check, automated tests.
- Phase 1 and Phase 5 are not complete.

## Early feature progress (2026-12-29)

- Done: search feedback, skip link, destination detail pages, and a simple trip planner saved in the browser.
- Open: budget tools, database and API, Khmer wording review, verified destination information, automated tests.
- No roadmap phase is complete.