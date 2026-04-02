# Example: RxJS Autocomplete (Cancellation + Error Mapping)

## What this example builds
A small RxJS pipeline that models a common UI requirement:
- debounce user input
- cancel in-flight requests when the user types again
- map errors into a safe UI-friendly result shape

## Acceptance checks (must pass)
- Only the latest query results are emitted (previous ones are cancelled).
- Errors are caught and converted into a `{ status: "error", ... }` shape.
- The demo logs clearly show when requests start and when prior requests are cancelled.

## How to run
1. `cd 01-rxjs-autocomplete-demo`
2. `npm install`
3. `npm run demo`

## Test plan
- Manually verify the console output:
  - Look for `[request]` and `[cancelled]` logs during rapid inputs.
  - Ensure you see either `status: "success"` for the latest query or `status: "error"` when the query triggers an error.

## Notes
This is intentionally framework-agnostic RxJS. You can paste the pipeline into Angular with `FormControl.valueChanges` or DOM event streams.

