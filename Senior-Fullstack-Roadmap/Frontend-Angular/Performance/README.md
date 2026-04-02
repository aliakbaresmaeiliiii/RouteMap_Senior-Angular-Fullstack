# Frontend - Angular Performance

## Goal
Deliver fast, responsive UX by reducing unnecessary work: less JS, fewer re-renders, and better perceived performance.

## What to learn
- Measuring first: Lighthouse, Web Vitals, browser performance profiles
- Bundle size:
  - Tree-shaking, lazy loading, avoiding heavy dependencies
  - Code splitting and route-based loading
- Rendering & change detection:
  - `OnPush` strategy and immutable inputs
  - `trackBy` for lists
  - Avoiding expensive template expressions in hot paths
- Data fetching performance:
  - Caching and deduping (where appropriate)
  - Request cancellation and timeout handling
  - Pagination/infinite scroll patterns
- UX techniques:
  - Skeletons, optimistic UI (carefully), and clear loading states

## Senior best practices checklist
- Treat performance as a feature: measure, set a baseline, and verify improvements.
- Lazy-load by route (and feature) to reduce initial payload.
- Prefer immutable data updates so change detection stays efficient.
- Use `trackBy` for `*ngFor` and keep templates simple.
- Keep RxJS streams “cold” until needed, and avoid unnecessary subscriptions.
- Limit repeated work in templates (no heavy computations inside bindings).
- Use production build settings and verify source maps/sizes.

## Practice ideas
- Pick one slow list screen:
  - Add `trackBy`, switch to `OnPush`, and optimize data flow
  - Re-run Lighthouse and compare before/after
- Implement a paginated/searchable table with:
  - Debounced input
  - Cached results
  - Clear empty/error/loading states

## Definition of done
- You can explain the bottleneck (network/JS/render) and demonstrate measurable improvement.

