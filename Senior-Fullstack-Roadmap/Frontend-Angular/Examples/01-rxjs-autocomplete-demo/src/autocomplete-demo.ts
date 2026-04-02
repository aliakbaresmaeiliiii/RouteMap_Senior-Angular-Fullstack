import { Observable, Subject, of } from "rxjs";
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  startWith,
  switchMap,
  takeUntil,
} from "rxjs/operators";

type AutocompleteResponse = {
  query: string;
  results: string[];
};

type ViewModel =
  | { status: "idle" }
  | { status: "success"; data: AutocompleteResponse }
  | { status: "error"; error: string };

function mockApiSearch(query: string): Observable<AutocompleteResponse> {
  // Simulates an async request that is properly cancellable via unsubscription.
  return new Observable<AutocompleteResponse>((subscriber) => {
    const ms = Math.max(150, 650 - query.length * 40);
    console.log(`[request] ${query} (delay ${ms}ms)`);

    const t = setTimeout(() => {
      if (query.toLowerCase().includes("error")) {
        subscriber.error(new Error("Simulated search failure"));
        return;
      }

      subscriber.next({
        query,
        results: [`${query}-result-1`, `${query}-result-2`, `${query}-result-3`],
      });
      subscriber.complete();
    }, ms);

    // Important: runs when switchMap unsubscribes (cancellation).
    return () => {
      clearTimeout(t);
      console.log(`[cancelled] ${query}`);
    };
  });
}

function createAutocompleteViewModelStream({
  input$,
  destroy$,
}: {
  input$: Subject<string>;
  destroy$: Subject<void>;
}): Observable<ViewModel> {
  return input$.pipe(
    map((q) => String(q ?? "").trim()),
    debounceTime(250),
    distinctUntilChanged(),
    filter((q) => q.length >= 2),
    switchMap((query) =>
      mockApiSearch(query).pipe(
        map((resp) => ({ status: "success", data: resp }) as ViewModel),
        catchError((err) =>
          of({
            status: "error",
            error: String((err as any)?.message ?? err),
          } as ViewModel),
        ),
      ),
    ),
    startWith({ status: "idle" } as ViewModel),
    takeUntil(destroy$),
  );
}

async function main() {
  const input$ = new Subject<string>();
  const destroy$ = new Subject<void>();

  const vm$ = createAutocompleteViewModelStream({ input$, destroy$ });
  const sub = vm$.subscribe((vm) => {
    console.log("[vm]", vm);
  });

  // Simulate rapid typing to demonstrate switchMap cancellation.
  input$.next("a");
  input$.next("an");
  setTimeout(() => input$.next("ang"), 80);
  setTimeout(() => input$.next("angular"), 160);
  setTimeout(() => input$.next("react"), 220);
  setTimeout(() => input$.next("error-query"), 500); // triggers error mapping

  // Cleanup demo.
  setTimeout(() => {
    destroy$.next();
    destroy$.complete();
    sub.unsubscribe();
    console.log("Demo finished.");
  }, 1400);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

