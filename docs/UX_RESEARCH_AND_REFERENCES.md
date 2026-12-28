# Explore Cambo — UX Research, Reference Products & Experience Specification

**Status:** Research-informed design direction; validate with Cambodian travelers before treating assumptions as proven user findings.  
**Applies to:** Public website, destination discovery, place details, trip planner, budget, community, traveler account, and admin.  
**Purpose:** Prevent generic template-driven UI and make product decisions from real traveler tasks, usability evidence, content quality, and local context.

---

## 1. Product design position

Explore Cambo is not a tour-booking template, a generic travel blog, or an admin dashboard with destination cards. It is a Cambodia-focused travel companion that helps people move through a real journey:

1. Get inspired or solve a travel question.
2. Discover destinations and understand where they are.
3. Check practical information and decide whether a place suits them.
4. Build a realistic itinerary with other people when needed.
5. Understand expected costs and uncertainty.
6. Use the plan while travelling, then contribute useful information for others.

**Design promise:** Beautiful to explore, practical to plan, trustworthy to use.

The interface should feel locally informed and human. It should not imitate a global travel brand wholesale or rely on decorative cards, oversized gradients, glass effects, meaningless counters, random animations, or generic AI-generated copy.

## 2. Research basis and limitations

This document uses desk research from public travel-product case studies and design references. These sources reveal useful design patterns, but they are not direct research with Explore Cambo's target users. The team must validate assumptions with Cambodian residents, domestic travelers, and international visitors before locking important flows.

### Reference products and what to learn

| Reference | Relevant experience | Transferable lesson for Explore Cambo | Do not copy |
|---|---|---|---|
| [Visit Norway — website redesign case study](https://www.melissakerrdesign.com/portfolio-dynamic-pages/visit-norway-website-design) | Destination inspiration, multilingual editorial content, search, activity details | Keep navigation simple; combine immersive photography with practical information; use reusable editorial modules; surface hours and prices clearly | Norway's visual identity, landscape palette, or page composition verbatim |
| [Lonely Planet — destination page redesign](https://zachkeller.net/work/lonely-planet-destinations/) | Destination information architecture, map, quick travel tips, flexible content density | Structure destination pages into clear information zones; support both content-rich and content-light places; provide practical travel facts and map access | Dense guidebook layouts or its brand styling |
| [Tripadvisor traveler-first map experience](https://www.mapbox.com/press-releases/tripadvisor-launches-redesigned-traveler-first-map-experience-powered-by-mapbox) | Map-first nearby discovery on web and mobile | Style maps for traveler decisions: emphasize attractions and useful points of interest, reduce irrelevant road clutter, support nearby exploration | Treating a map provider's default road map as the finished product |
| [Google Travel Trips — UX case study](https://www.oliviajacome.com/case-study-google-trips) | Turning saved places into schedules; itinerary, map, context-aware suggestions | Connect saved places, map, schedule, and time-aware suggestions in one workflow; avoid forcing users to switch between many apps | Assuming the case study is an official Google product or that its concept has been validated for Cambodia |
| [Airbnb local destination planner — UX case study](https://www.gracesusilo.com/work/airbnb) | Inspiration before destination choice; group discovery | Let people start with interests and travel style when they do not know where to go; make group preferences and shared decisions visible | An endless recommendation feed or a location-first flow that forces early commitment |
| [Utrip destination discovery case study](https://www.racheltheuxdesigner.com/case-studies/destination-discovery) | Personalized destination discovery | Preserve user control, offer alternatives, and explain why a suggestion may fit | Opaque recommendation scores or a black-box planner |
| [Utrip trip planning case study](https://www.racheltheuxdesigner.com/case-studies/trip-planning) | Destination page and itinerary planning | Give travelers control to compare, change their minds, and shape the itinerary | Assuming automation should make all decisions |
| [GetYourGuide maps case study](https://www.roxannekrumm.com/project/gyg-maps) | Spatial orientation and activity discovery | Show how places relate geographically; help fill itinerary gaps with nearby options | Map markers without clear clustering, labels, or list alternatives |

### Research takeaways translated into requirements

1. Inspiration and utility must coexist. Photography creates interest, while practical facts help users decide.
2. Destination content must be modular. A major destination may have many sections; a small local attraction may have only a few verified facts. Neither should look broken or artificially padded.
3. Maps must answer traveler questions, not merely display roads. Users need to understand clusters, nearby options, and how a day can fit together.
4. Planning is fragmented. Search, saved places, itinerary, map, group decisions, and budget should connect rather than feel like separate mini-apps.
5. Users do not always know where they want to go. Offer interest-led discovery and a way to browse before answering a long form.
6. Recommendations must preserve agency. Explain why a place is suggested and let users skip, replace, edit, or reject suggestions.
7. Group planning needs shared context. Avoid sending people into a maze of screenshots and disconnected links.
8. Responsive design is not a scaled desktop. Mobile map, timeline, filters, and navigation need purpose-built interaction patterns.

## 3. User research plan — validate with real people

### Research questions

- How do Cambodian residents currently decide where to travel for a weekend or holiday?
- Which sources do local and international travelers trust for hours, prices, routes, and destination details?
- Do users search by province, district, attraction name, category, landmark, or simply by interest?
- How do people plan when they do not know the exact destination yet?
- What makes a multi-day itinerary feel realistic or unrealistic in Cambodia?
- How do groups agree on destinations, pace, transport, and budget?
- Which parts of the experience need Khmer first, English first, or both?
- What happens when the connection is slow, location permission is denied, or destination data is missing?

### Suggested participants

Recruit a small formative sample first (about 6–8 people), then expand based on what remains unclear. Include a mix of:

- Cambodian residents who take local day trips or weekend trips.
- A person who has organized a family or group trip.
- A student or budget-conscious traveler.
- A traveler who prefers nature, rural destinations, or less-known places.
- An international visitor unfamiliar with Cambodia's geography.
- A Khmer-first user and an English-first user; include people comfortable switching languages.
- At least one participant who primarily uses a phone and may have a slow or limited connection.

These are recruitment targets, not claims about fixed user personas or demographics.

### Interview approach

Ask participants to describe a recent real trip, not what they think they might do. Use prompts such as:

- “Show me how you decided where to go last time.”
- “What information did you need before leaving?”
- “What did you have to check in another app?”
- “What changed after you started travelling?”
- “How did your group decide on the final plan?”
- “What information would make you hesitate to trust this destination page?”

Do not lead participants toward features or ask only whether they like a proposed design. Observe their current behavior and the language they naturally use.

### Synthesis deliverables

- Research notes with anonymized participant IDs.
- Affinity map of recurring behaviors and pain points.
- Evidence-backed jobs-to-be-done.
- Journey map for discovery, planning, and in-trip use.
- Prioritized usability problems.
- Design decisions linked to research evidence.
- Open questions and assumptions requiring further validation.

Do not invent quotes, survey statistics, personas, or research outcomes. Mark unvalidated personas and assumptions as hypotheses.

## 4. Experience principles

### 4.1 Help people decide, not just browse

Every discovery surface should answer at least one real question: What is this place? Where is it? Is it suitable for me? What will it cost? What should I do next?

### 4.2 Keep the user in control

Recommendations are optional starting points. Users can inspect the reason, compare alternatives, skip questions, change preferences, and manually edit results.

### 4.3 Reduce planning fragmentation

A saved place should be addable to a trip. A trip activity should open its place detail. A map selection should highlight its itinerary item. A cost should be traceable to the activity or expense it belongs to.

### 4.4 Be honest about uncertainty

Use explicit labels such as **Verified**, **Last checked [date]**, **Estimated**, **User submitted**, and **Not confirmed**. Never imply live availability, confirmed opening hours, or precise travel time without supporting data.

### 4.5 Respect real travel conditions

Design for bright outdoor screens, one-handed phone use, interrupted connections, unfamiliar place names, different transport modes, and travelers who may be tired or in a hurry.

### 4.6 Make the next step obvious

Use clear action labels such as “Add to trip”, “Get directions”, “Save place”, “View on map”, and “Edit day”. Avoid vague actions such as “Discover more” when the actual action is specific.

## 5. Key user journeys and experience requirements

### Journey A — “I have a free weekend. Where should I go?”

1. Open Home.
2. Choose “Explore by interest” or search without creating an account.
3. Select an interest such as waterfalls, food, history, beaches, or quiet nature.
4. Browse a small, curated set of destinations with location and practical context.
5. Narrow by travel distance/region, budget range, or trip length when reliable data exists.
6. Open a place, check details, and save or add it to a trip.

**Design implication:** Do not make the hero search the only way to explore. Include an interest-led entry for people without a destination in mind.

### Journey B — “I know the place, but need to understand it.”

1. Search a destination by Khmer or English name.
2. See the correct result with its province/district context.
3. Open the destination page.
4. Scan a short summary and practical facts.
5. Check the map, nearby places, gallery, and source/verification details.
6. Save, share, get directions, or add it to a trip.

**Design implication:** Search results must disambiguate similar names and preserve the query when users return.

### Journey C — “Help me plan three days with my friends.”

1. Start a trip without being forced to register immediately.
2. Enter trip duration, starting area, group size, interests, pace, and transport; make optional details skippable.
3. Review the proposed day-by-day itinerary and understand that it is a draft.
4. Compare map and timeline to see whether stops make geographic sense.
5. Replace or move activities, add meal/rest breaks, and lock decisions the group has made.
6. Add expected shared and per-person expenses.
7. Invite friends or share a view-only link.
8. Save the trip and show a clear saved state.

**Design implication:** Avoid a long multi-step wizard with no preview. Let users see examples and browse places before committing to all preferences.

### Journey D — “We are already travelling; what is nearby?”

1. Open Explore or the trip map.
2. Choose “Near me” only after permission, with a manual area alternative.
3. See useful nearby places, categories, distance estimates, and data freshness.
4. Select a result to see a concise bottom sheet with practical facts.
5. Add it to today or open directions.

**Design implication:** Location permission must be optional. If denied, allow manual search by province, district, or landmark.

### Journey E — “I found incorrect information.”

1. Open the destination page.
2. Choose “Suggest an edit” or “Report information”.
3. Select the field and explain the correction; attach evidence where appropriate.
4. See a confirmation and a submission reference/status.
5. Receive an update when reviewed if notifications are enabled.

**Design implication:** Put correction/report actions near the relevant facts, not only in a hidden footer.

## 6. Page design specifications

### 6.1 Home — editorial discovery, not a card wall

**Primary user question:** “What can I explore in Cambodia, and where do I start?”

Suggested composition:

1. Calm, compact navigation with Explore, Trip Planner, Stories, language, and account.
2. Hero using one strong, authentic Cambodian photograph; concise headline; search; one primary CTA.
3. “Explore by interest” row with understandable labels and clear destinations.
4. Featured destination/editorial story with a strong image and useful context.
5. Curated regional collections; do not show all 25 provinces as a giant repetitive grid.
6. “Plan a trip” explanation with a real example of the workflow.
7. Recent or useful travel stories.
8. Trust/support area explaining data verification and how to suggest corrections.
9. Footer with real support, policies, and navigation.

Avoid: auto-playing hero video, carousel-only navigation, fake counters, fake ratings, repeated identical cards, or multiple competing hero buttons.

### 6.2 Explore — search and map as equal tools

Desktop:
- Search/filter toolbar with visible applied filters.
- Results count and sort controls.
- List/grid with enough text to compare places.
- Map panel that can be resized or expanded.

Mobile:
- Search at the top.
- Horizontal filter access with a full-screen filter sheet for many options.
- Clear “List” and “Map” switch.
- Map markers open a bottom sheet; results remain accessible in list form.
- Keep query and filters when switching views.

Each result should communicate: image, place name, province/district, category, short reason to visit, and trustworthy facts when available. Do not show unverified ratings or prices as if factual.

### 6.3 Destination detail — editorial story plus practical guide

Recommended order:
1. Breadcrumb and geographic context.
2. Large image/gallery and place name.
3. One concise overview and primary actions.
4. Quick facts: location, hours, cost, duration, accessibility—only when known.
5. About/highlights and useful visitor tips.
6. Map and directions.
7. Nearby places and suggested combinations.
8. Reviews/stories and visitor photos, with moderation and provenance.
9. Sources, last verified date, and suggest-a-correction action.

Use modular sections. If hours or prices are unknown, show “Not confirmed” and keep the page useful; do not fill space with invented content.

### 6.4 Trip planner — a calm planning workspace

Desktop layout:
- Top trip summary: trip name, dates/duration, travelers, save/share state.
- Main column: day timeline with clear activity cards and time/duration.
- Map column: synchronized markers and route context.
- Side panel or expandable section: budget summary and warnings.

Mobile layout:
- Trip summary at top.
- Day selector/tabs.
- Readable activity timeline.
- Persistent add-activity action.
- Map opens as a full-screen view or bottom sheet; do not squeeze a desktop split pane into a phone.

Activity card must show: place/activity, time, duration, area, travel estimate if supported, estimated cost if available, and warning/verification status. Provide explicit move, replace, remove, and lock actions. Dragging may supplement but never replace accessible buttons.

### 6.5 Budget — clear and reassuring

- Total budget and estimated/actual status at top.
- Daily totals and remaining amount.
- Category breakdown with labels, not charts alone.
- Per-person versus shared costs.
- USD/KHR shown with currency codes.
- Exchange rate source/date and editable rate.
- Cost rows linked back to the related trip activity.
- Clear warning when values are incomplete or estimates.

### 6.6 Community — real contributions, not social-feed noise

- Stories use editorial reading layouts and meaningful metadata.
- Reviews prioritize useful experience detail and date/context.
- Place submissions explain what will be public and what happens during review.
- Reporting and correction controls are visible but not visually dominant.
- Do not create fake likes, fake user counts, or empty “trending” sections.

### 6.7 Traveler account — useful personal workspace

Prioritize upcoming trip, saved trips, favorites, and contributions. Do not overload the dashboard with decorative analytics. Make privacy, sharing permissions, and account controls understandable.

### 6.8 Admin — operational tool, not marketing page

- Use task-oriented navigation and clear page titles.
- Tables need search, filters, pagination, row selection, and bulk actions only where useful.
- Show status, owner, last updated, and review state.
- Detail editing should group fields logically and preview public content.
- Destructive actions require confirmation and explain consequences.
- Analytics must use real data and disclose the time range.
- Keep audit trail and permission context available.
- Use a denser layout than the public site, but maintain comfortable type size and spacing.

## 7. Visual direction — distinctive Cambodian editorial product

### Brand character

- Warm, grounded, curious, welcoming, informed, and contemporary.
- Local identity comes from authentic photography, editorial voice, real geography, Khmer typography, and thoughtful details—not decorative temple clip-art everywhere.
- Use the existing forest/ivory/sandstone direction as a starting point; validate contrast and color meaning before implementation.

### Layout and typography

- Use generous but purposeful whitespace.
- Use a clear grid and consistent content width.
- Use editorial serif selectively for English display headings; keep interface and body text highly readable.
- Use Noto Sans Khmer for Khmer interface/body and headings; validate actual glyphs, line-height, and wrapping.
- Never shrink text to fit a card. Let cards grow or content reflow.
- Establish a clear type scale for display, page title, section title, card title, body, metadata, and controls.

### Photography and media

- Prefer authentic, place-specific, high-quality Cambodian photography.
- Avoid generic Southeast Asian imagery that misrepresents the actual destination.
- Record source, license, photographer/owner, and attribution requirements.
- Crop responsively without hiding the defining subject.
- Do not place text over visually busy photos without adequate contrast treatment.

### Components and visual restraint

- Use a small set of purposeful card types, not one universal card for everything.
- Use icons consistently and pair ambiguous icons with text labels.
- Avoid gratuitous gradients, glassmorphism, excessive rounded pills, floating blobs, random decorative shapes, and constant scroll animation.
- Motion should explain a transition or provide feedback, not merely decorate.
- Use real content lengths in design reviews, including long Khmer labels and missing data states.

## 8. Functional states are part of the design

Every important screen and component must be designed and implemented for:

- Initial/loading.
- Populated/default.
- Empty/no results.
- Error/retry.
- Offline or slow connection.
- Permission denied (especially location).
- Partial or unverified data.
- Success/confirmation.
- Disabled/unavailable.
- Unsaved changes.
- Long content and unusually long names.

A screenshot of the ideal populated state is not a complete design.

## 9. Usability testing plan

Test low-fidelity wireframes before high-fidelity styling, then test the working product. Use task completion and observed friction rather than asking only “Do you like this?”

### Core tasks

1. Find a nature destination in a chosen province without knowing its exact name.
2. Find a destination by Khmer name and switch to English.
3. Confirm whether a place has verified opening hours and cost information.
4. Find two nearby attractions and compare them on the map.
5. Create a three-day trip without answering optional questions.
6. Move one activity to another day without losing it.
7. Identify which itinerary items are estimates and which are confirmed.
8. Add a shared transport expense and understand the per-person total.
9. Share a trip read-only with a friend and revoke the link.
10. Suggest a correction to a destination fact.
11. Complete a key task on a phone with a narrow screen and slow connection.

### Observe

- Can the participant identify where to start?
- Do they understand labels and navigation without explanation?
- Where do they hesitate, backtrack, or abandon a task?
- Do they trust the information and understand uncertainty?
- Can they recover from mistakes?
- Can they complete the task in Khmer and English where applicable?
- Does the mobile layout support one-handed use and outdoor viewing?

### Evidence and acceptance

Record task completion, time-on-task as a diagnostic (not a vanity target), errors, help needed, and participant comments. Fix severe blockers before adding more decorative polish. Do not publish fabricated usability scores or claim user validation without recorded sessions.

## 10. Design review checklist — reject generic/slop output

Reject a screen or implementation if any of the following is true:

- It could be a generic SaaS dashboard or travel template after changing only the logo.
- It uses a wall of identical cards without meaningful content hierarchy.
- It has a large hero but no obvious useful next action.
- It uses fake ratings, fake review counts, fake statistics, or invented destination details.
- It shows a map without explaining what users can do with it.
- It forces account creation before basic discovery or previewing a trip.
- It asks too many questions before showing any value.
- It hides uncertainty, source, or freshness of important facts.
- It uses tiny type, low contrast, or cramped touch targets to fit a desktop mockup.
- It breaks when Khmer text is longer than English text.
- It relies on drag-and-drop, hover, color alone, or animation to communicate essential actions.
- It has decorative controls that do not work.
- It only designs the happy path and ignores empty, loading, error, and offline states.
- It invents content to make a page look full.

Before approval, explain what user problem each major section solves and which reference/research finding or test observation supports it.

## 11. Required design deliverables before implementation

For each major feature, produce:

1. User problem and evidence/assumption label.
2. Primary user and context of use.
3. User flow with alternate paths and error states.
4. Information architecture and content hierarchy.
5. Low-fidelity wireframes for desktop and mobile.
6. High-fidelity designs using the shared design system.
7. Interactive prototype for complex flows (especially planner and map).
8. Component/state inventory.
9. Khmer and English content examples.
10. Accessibility and responsive review.
11. Usability test notes and resulting changes.
12. Implementation acceptance criteria.

Do not jump directly from a text prompt to final production UI for complex workflows.

## 12. Sources

- Visit Norway redesign case study: https://www.melissakerrdesign.com/portfolio-dynamic-pages/visit-norway-website-design
- Lonely Planet destination redesign: https://zachkeller.net/work/lonely-planet-destinations/
- Tripadvisor traveler-first maps announcement: https://www.mapbox.com/press-releases/tripadvisor-launches-redesigned-traveler-first-map-experience-powered-by-mapbox
- Google Travel Trips UX case study: https://www.oliviajacome.com/case-study-google-trips
- Airbnb local destinations planner case study: https://www.gracesusilo.com/work/airbnb
- Utrip destination discovery: https://www.racheltheuxdesigner.com/case-studies/destination-discovery
- Utrip trip planning: https://www.racheltheuxdesigner.com/case-studies/trip-planning
- GetYourGuide maps case study: https://www.roxannekrumm.com/project/gyg-maps
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
