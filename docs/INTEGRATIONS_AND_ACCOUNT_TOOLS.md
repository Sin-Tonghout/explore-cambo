# Account Skills, Plugins, Connectors, and Integration Review

## Purpose

This document defines how Explore Cambo work should use the capabilities available in the user's current AI assistant account. It prevents unnecessary packages and services, and prevents the project from assuming that a listed plugin is already connected or usable.

## Mandatory review before major work

At the start of a substantial feature or project phase:

1. **List available skills.** Use the current account's skill listing. Read the full instructions for relevant skills before following them. Only use skill identifiers/URIs returned by the current listing; do not invent names.
2. **Inspect available tools and connectors.** Check which native tools and connected plugin/connector actions are actually exposed in the current session.
3. **Verify status.** Record whether each relevant integration is connected and usable, available but not installed, pending user action, disabled/unavailable, or irrelevant. A directory result alone does not establish a connection.
4. **Prefer what already works.** Use an existing native capability or connected integration before searching for another one.
5. **Search only for a real gap.** If a required external service is not accessible, search the plugin directory or provider documentation for the specific capability. Do not browse/install plugins just to increase the tool count.
6. **Ask before account changes.** Never install, connect, authorize, grant scopes, or change permissions without the user's explicit approval.
7. **Check production suitability separately.** An AI assistant plugin/connector is not automatically a production API for the Explore Cambo website. Confirm that the provider offers a documented API/SDK, permitted use, server-side authentication, suitable rate limits, and a deployment model.
8. **Record the decision.** Add the date, relevant findings, status, chosen approach, alternatives, and limitations below. Recheck in later phases because account capabilities can change.

## How to decide whether to use an account capability

| Capability type | What it means | Project rule |
|---|---|---|
| AI assistant skill | Instructions that guide the assistant | Read and follow it when relevant; do not add it as an application dependency. |
| Built-in AI assistant tool | A capability provided directly in the current session | Use it for suitable research or assistance; do not assume the deployed app can call it. |
| Connected plugin/connector | An account-level integration with confirmed actions and authorization | Use only for work supported by its exposed actions and granted access. |
| Available but not installed plugin | A discoverable option, not currently connected | Do not claim it is usable; ask before suggesting installation/connection if it is genuinely needed. |
| Production API/SDK | An external service explicitly integrated into Explore Cambo | Evaluate technical fit, pricing, terms, privacy, coverage, reliability, security, and fallback. |
| npm package/library | Code dependency used by the application | Add only when it solves a real requirement; verify maintenance, compatibility, license, and bundle/runtime impact. |

## Production integration checklist

Before adopting a provider, document:

- Feature and exact capability required (for example, map tiles, geocoding, routing, weather, translation, image storage, email, or payments).
- Provider API/SDK and official documentation.
- Cambodia coverage and quality, including rural areas where relevant.
- Pricing, free tier, quotas, rate limits, and likely operating cost.
- License, attribution, caching, and commercial-use restrictions.
- Data collected, privacy terms, retention, and data residency where relevant.
- API key restrictions and server-side secret handling.
- Availability, latency, support, and service limits.
- Fallback behavior when the provider is unavailable or data is missing.
- Data portability and the effort required to replace the provider.
- Tests using realistic Cambodian locations and expected failure cases.

Do not expose private API keys in browser code. Do not rely on an AI assistant account connector for production requests unless the provider explicitly supports that integration pattern and the project has implemented it securely.

## Initial account capability audit — 2026-12-27

This is a snapshot of what was visible during this documentation update. It is not a permanent guarantee; repeat the audit when implementation begins and at major phase boundaries.

### Skills visible in this session

- `plugin-management` — instructions for discovering plugins, checking dependencies and permissions, and suggesting or managing connections. This is relevant when a project feature needs an external account/service.

No other installed skill was returned by the current skill listing during this check.

### Tools visible in this session

- Plugin management tools for searching plugins, suggesting integrations, inspecting permissions/dependencies, and managing approved changes.
- File tools for working with project documents.
- Skill listing and reading tools.
- No travel-specific map, routing, weather, geocoding, or booking connector action was exposed in the current tool list during this check. This does not prove that no such service exists elsewhere in the account or plugin directory.

### Relevant plugin search findings

- **Tripsy** appeared in plugin discovery as a travel itinerary assistant, but its result reported `installed: false`. Treat it as available for consideration, not connected or usable. It may help with AI-assistant-side itinerary organization, but it is not a production API for Explore Cambo by default.
- **Figma** appeared as an available design connector with `installed: false`. It is not currently confirmed as connected.
- Other results such as Notion, Trello, Linear, Firecrawl, and Superpowers also reported `installed: false` in the searches performed; they are not assumed to be connected.
- Search results are not exhaustive. Search for a specific capability again when a real project need arises.

### Current decision

- Do not add Tripsy, Figma, or another plugin as a project dependency based only on discovery results.
- Continue using the planned application stack and evaluate production providers independently.
- For maps and routing, compare production map tile, geocoding, and routing APIs for Cambodia coverage, licensing, cost, quotas, and reliability. MapLibre is a rendering library, not a map-data or routing provider.
- Recheck available skills, connectors, and tools before making final provider choices.

## Audit log template

For each later review, append a dated entry using this format:

```md
### YYYY-MM-DD — [phase or feature]

- Skills checked:
- Relevant skills read:
- Native tools checked:
- Connected plugins/connectors and confirmed actions:
- Relevant but not connected options:
- Capability gap:
- Decision and reason:
- User approval or connection still required:
- Production API/provider validation needed:
```

## Related documents

- `AGENTS.md` — mandatory agent workflow and account capability rules.
- `Explore-Cambo-Blueprint.md` — product-level requirement.
- `docs/ARCHITECTURE.md` — production integration boundaries.
- `docs/TODO.md` — Phase 0 audit checklist.
