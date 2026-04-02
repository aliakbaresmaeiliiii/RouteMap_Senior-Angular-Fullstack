# Frontend - RxJS

## Goal
Use RxJS to model async flows cleanly: predictable cancellation, clear error handling, and maintainable operator pipelines.

## What to learn
- Core mental model:
  - Observables (streams) vs Promises (single future)
  - Cold vs hot streams
  - Subscriptions and teardown/cancellation
- Operators you should be fluent in:
  - Transformation: `map`, `switchMap`, `mergeMap`, `concatMap`
  - Filtering: `filter`, `take`, `takeUntil`, `debounceTime`, `distinctUntilChanged`
  - Combination: `combineLatest`, `forkJoin`, `zip`
  - Multicasting: `share`, `shareReplay` (and when not to)
  - Error handling: `catchError`, retry strategies
- Higher-order streams:
  - When to switch vs merge vs concat (user input vs sequential work)

## Senior best practices checklist
- Avoid nested subscriptions; use operator pipelines instead.
- Make cancellation explicit (unsubscribe automatically, or tie to lifecycle).
- Handle errors at the “right layer” (UI vs service/facade) and map them to view state.
- Use `shareReplay` carefully:
  - Keep buffers small
  - Understand whether you want to cache or just share in-flight work
- Keep streams pure where possible; push side effects to `tap` (or better: to a boundary).
- Always think about completion: should it complete, or should it live for the app lifetime?

## Practice ideas
- Search autocomplete:
  - Debounce + distinct
  - Cancel previous request with `switchMap`
- Token refresh / polling pattern:
  - `retryWhen` or structured retries
  - Backoff and max attempts
- Web UI event stream:
  - “User clicks export” throttled to avoid duplicate actions

## Definition of done
- You can take an async requirement and express it as an RxJS pipeline with clear cancellation and error-to-UI mapping.

