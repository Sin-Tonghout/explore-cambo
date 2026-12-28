# Architecture

## 1. Architecture goals

- One authoritative API for web and future mobile clients.
- Clear separation between transport, domain logic, and persistence.
- Shared contracts without coupling the UI to database models.
- Secure ownership and role enforcement.
- Support iterative MVP delivery without premature microservices.

## 2. Recommended deployment shape

Start as a **modular monolith**:
- Next.js web application.
- Express API application.
- One MySQL database.
- Optional object storage for media.
- External map tile/style and routing providers.

Do not split into microservices until independent scaling or team ownership provides a measurable reason.

## 3. Project structure and file naming

Start with a small, understandable structure. Add folders and packages only when the code actually needs them. This is a guide, not a requirement to create every file on day one.

```text
explore-cambo/
├── AGENTS.md
├── README.md
├── Explore-Cambo-Blueprint.md
├── docs/
├── apps/
│   ├── web/
│   │   ├── public/
│   │   └── src/
│   │       ├── app/                 # Next.js routes; framework names stay as required
│   │       ├── components/          # shared UI used in more than one feature
│   │       ├── features/
│   │       │   ├── places/
│   │       │   │   ├── place-card.tsx
│   │       │   │   ├── place-search-form.tsx
│   │       │   │   └── place-filters.tsx
│   │       │   └── trips/
│   │       │       ├── trip-day-list.tsx
│   │       │       └── trip-budget-summary.tsx
│   │       └── lib/                 # shared API, localization, and small utilities
│   └── api/
│       ├── prisma/
│       └── src/
│           ├── config/
│           ├── middleware/
│           ├── modules/
│           │   ├── places/
│           │   │   ├── place-routes.ts
│           │   │   ├── place-service.ts
│           │   │   └── place-schemas.ts
│           │   └── trips/
│           │       ├── trip-routes.ts
│           │       ├── trip-service.ts
│           │       └── trip-schemas.ts
│           ├── shared/
│           └── server.ts
└── package.json
```

### Naming rules

- Use `kebab-case` for filenames and folders: `place-search-form.tsx`, `trip-budget-summary.tsx`.
- Use descriptive feature + responsibility names. The filename should tell a developer what the file contains without opening it.
- Keep framework-required filenames (`page.tsx`, `layout.tsx`, `route.ts`) where the framework expects them. Put the actual feature UI or logic in clearly named files and import it.
- Avoid vague names (`stuff.ts`, `common.ts`, `helpers.ts`) and repeated generic names (`service.ts`, `types.ts`, `index.ts`) when a more specific name is practical.
- Keep related files together inside their feature folder. Do not create a folder for every single file.
- Use shared `components/` only for components genuinely used by multiple features. Keep feature-only components inside their feature folder.
- Keep API routes, validation schemas, and business logic close together inside the owning API module.

### Keep the architecture simple

- Build the MVP as one web app, one API app, and one database. Do not start with microservices.
- Do not create `packages/`, a monorepo toolchain, shared UI packages, or a mobile app until there is a concrete need. Add them when code is truly shared or the next product phase requires them.
- For a small feature, a route handler calling a focused service and Prisma may be enough. Add a repository or adapter only when it solves a real testing, reuse, or provider-switching problem.
- Do not create empty folders, placeholder modules, or layers just to make the structure look enterprise-ready.
- Keep each file focused, but avoid splitting a straightforward feature into many tiny files. Prefer readable code over the fewest possible lines.


## 4. API module boundaries

- `auth`: registration, login, logout, session lifecycle.
- `users`: profile and account settings.
- `geography`: official administrative hierarchy and imports.
- `places`: place records, translations, categories, hours, costs, images.
- `search`: query parsing and filtering.
- `recommendations`: candidate selection and ranking.
- `trips`: trip, day, activity, member, share-link operations.
- `budgets`: expenses and exchange-rate calculations.
- `routing`: provider adapter and route estimates.
- `community`: reviews, stories, reports, submissions.
- `media`: upload validation and metadata.
- `admin`: privileged operations, moderation, audit logs.

Each module owns its routes, schemas, and business logic. Keep data access straightforward; introduce a separate repository only when it provides a clear benefit. Avoid circular module dependencies.

## 5. Request flow

```text
HTTP request
  -> request ID / security headers / CORS
  -> body size and rate limits
  -> authentication (where required)
  -> authorization / ownership policy
  -> Zod request validation
  -> route handler
  -> domain service
  -> repository / Prisma
  -> MySQL
  -> response serializer
  -> structured log
```

Routes should be thin. Services enforce business rules. Repositories isolate persistence. Serializers prevent accidental exposure of internal fields.

## 6. Web architecture

Use Next.js App Router. Prefer server components for public, data-heavy pages where appropriate; use client components only for interactive UI such as map controls, filters, and itinerary editing. Keep server-only secrets out of client bundles.

Organize by route and feature:
- `app/[locale]/...`
- `components/ui`
- `features/discovery`
- `features/planner`
- `features/map`
- `features/account`
- `lib/api`
- `lib/i18n`

## 7. Data fetching and cache

- TanStack Query for interactive client-side server state.
- Define cache lifetime by content type and freshness requirement.
- Public destination content can be cached; admin and private trip data require authorization-aware caching.
- Invalidate affected trip queries after edits.
- Do not cache private API responses in shared public caches.

## 8. Map and routing boundaries

MapLibre renders maps; it does not itself provide authoritative map tiles, geocoding, or road routing. Select separate providers and review:
- Usage rights and attribution.
- API keys and domain restrictions.
- Request quotas and pricing.
- Caching and offline-use rules.
- Data freshness and coverage in Cambodia.
- Routing mode and limitations.

Use an adapter interface so the provider can be replaced. Return estimated travel time with source and retrieval timestamp. If unavailable, say so rather than inventing a duration.

## 9. Background jobs

Introduce a queue only when needed for:
- Image processing.
- Bulk geography imports.
- Email notifications.
- Expensive recommendation generation.
- Scheduled content freshness checks.

Jobs must be retry-safe and idempotent where possible.

## 10. Observability

- Structured logs with request/correlation ID.
- Health endpoint for process and dependency status.
- Metrics for request count, latency, failures, queue depth, and database pool.
- Error monitoring with PII and secrets redacted.
- Audit trail for admin changes.

## 11. Key references

- Next.js App Router: https://nextjs.org/docs/app
- Next.js project organization: https://nextjs.org/docs/app/getting-started/project-structure
- Express routing: https://expressjs.com/en/guide/routing.html
- Express error handling: https://expressjs.com/en/5x/guide/error-handling/
- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/


## 12. Account tools versus production integrations

Before choosing external services, follow `INTEGRATIONS_AND_ACCOUNT_TOOLS.md` to inspect current account skills, plugins/connectors, and built-in tools. This review helps with research and provider discovery, but does not replace production engineering decisions.

An AI assistant skill is assistant guidance. An AI assistant connector is an account-level connection. Neither is automatically available to the Explore Cambo runtime. Production features must use an officially supported API/SDK or a backend integration that the project explicitly configures, secures, tests, and deploys. Keep credentials server-side.

For each proposed provider, document the required capability, API/SDK, Cambodia coverage, pricing and quotas, licensing/attribution, data protection, reliability, fallback behavior, and exit/replacement plan. Do not commit to a provider until these checks are complete.
