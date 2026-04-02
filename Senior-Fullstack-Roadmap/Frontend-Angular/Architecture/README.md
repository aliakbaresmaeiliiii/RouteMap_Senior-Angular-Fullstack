# Frontend - Angular Architecture

## Goal
Build Angular apps that are easy to scale: clear separation of concerns, predictable data flow, and maintainable routing/state.

## What to learn
- Application structure: feature-first folders, shared vs core, module/standalone boundaries
- Dependency Injection (DI): services as single sources of truth, testable boundaries
- Routing: lazy loading, guards, resolvers, error pages
- Component design: smart vs dumb components, reusable UI patterns
- Data flow & state:
  - Where server state lives (services/facades)
  - Where UI state lives (components/feature stores)
  - Handling loading/error/empty states consistently
- Forms & validation (template-driven vs reactive)

## Senior best practices checklist
- Keep folders aligned to user features (not file types).
- Prefer composition over inheritance (components/services).
- Make side effects explicit (API calls, navigation, analytics).
- Use strong typing for DTOs, view models, and form values.
- Avoid “god services”: split by responsibility and keep interfaces small.
- Ensure navigation is resilient (guards + fallback UI).
- Standardize error handling (one place to map API errors to UI messages).
- Make components easy to unit test (inject dependencies, minimize hidden globals).

## Practice ideas
- Build a “Feature Module” (or standalone feature) with:
  - Lazy-loaded route
  - A facade/service layer for API calls
  - A page component that handles loading/error/empty states
- Create a shared UI component set (buttons, input, modal) with typed inputs/outputs.

## Definition of done
- New features can be added by creating/updating 1 feature folder (plus minimal shared changes).
- Tests cover: facade logic, routing guards, and component rendering for each state.

