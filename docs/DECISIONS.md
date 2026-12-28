# Architecture and Product Decisions

Record important decisions here. Each entry should include context, decision, consequences, date, and status.

## ADR-001 — Web first, mobile later

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** The project needs discovery and trip-planning validation before maintaining two client platforms.
- **Decision:** Build responsive web and stabilize the versioned API before starting Expo mobile.
- **Consequences:** Faster MVP focus; API contracts must be designed for future mobile use.

## ADR-002 — Modular monolith API

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** Initial scope is broad but team size and operational needs do not justify microservices.
- **Decision:** Use one Express API organized into domain modules.
- **Consequences:** Simpler deployment and transactions; maintain strict module boundaries.

## ADR-003 — Generic administrative-area hierarchy

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** Cambodian administrative structures use different types and can change over time.
- **Decision:** Model administrative areas with explicit type, parent, official code, and source/version metadata.
- **Consequences:** Import validation and UI labels must account for area type; do not assume a universal province-district-commune chain.

## ADR-004 — Explainable rule-based itinerary generation first

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** A paid AI dependency is not necessary to validate the planner's core value.
- **Decision:** Start with deterministic ranking and scheduling rules; expose reasons and warnings.
- **Consequences:** Ranking logic can be tested; recommendations may initially be less personalized.

## ADR-005 — Map rendering and road routing are separate concerns

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** MapLibre renders maps but does not supply a complete routing dataset/service.
- **Decision:** Use a map style/tile provider and a separate routing adapter.
- **Consequences:** Provider licensing, attribution, quota, and coverage must be reviewed independently.

## ADR-006 — Source-aware destination facts

- **Status:** Proposed
- **Date:** 2026-12-26
- **Context:** Travel information changes and incorrect facts can harm trip planning.
- **Decision:** Store provenance and verification state for factual fields.
- **Consequences:** Admin workflows need review tools; UI must communicate uncertainty.

## How to add a decision

```md
## ADR-008 — Decision title

- **Status:** Proposed | Accepted | Superseded
- **Date:** YYYY-MM-DD
- **Context:**
- **Decision:**
- **Alternatives considered:**
- **Consequences:**
- **References:**
```


## ADR-007 - Next.js, early homepage, and AI assistant wording

- **Status:** Accepted
- **Date:** 2026-12-28
- **Context:** The homepage is wanted before the full roadmap is complete.
- **Decision:** Use Next.js, React, TypeScript, and Tailwind CSS. Build the homepage first in a minimal apps/web with labelled demo data. Use general "AI assistant" wording in documentation.
- **Consequences:** No database or API yet. Phase 1 and Phase 5 remain incomplete.
