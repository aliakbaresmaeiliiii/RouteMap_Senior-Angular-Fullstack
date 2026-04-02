# Frontend - Angular Examples

## Goal
Turn knowledge into working code. Each example should reinforce one skill: architecture, performance, or RxJS.

## Suggested example set
- Feature-first app:
  - 2-3 features with lazy-loaded routes
  - Shared UI components and typed DTOs/view models
- Data-heavy screen:
  - Search + pagination
  - Loading/error/empty state UX
  - Basic performance optimizations (`OnPush`, `trackBy`)
- Realistic async UI:
  - Autocomplete or typeahead using RxJS (`debounceTime` + `switchMap`)
  - Proper cancellation and error mapping

## Included starter code
- `01-rxjs-autocomplete-demo/` — runnable RxJS pipeline demo (cancellation + error mapping)

## Example folder best practices
- Each example gets its own README (or `EXAMPLE_TEMPLATE.md`) using the shared template at `Senior-Fullstack-Roadmap/EXAMPLE_TEMPLATE.md`.
- Ensure it contains:
  - “What this example builds” (scenario description)
  - “Acceptance checks (must pass)” (5-10 verifiable bullets)
  - “How to run” and “Test plan”
- Keep API concerns behind a service/facade layer.
- Use typed interfaces end-to-end (request/response/form/view).

## Definition of done
- You can explain design choices and show improvements (performance measurement or reduced bug-proneness via better state handling).

