# Interview Advanced - SQL

## Goal
Practice advanced SQL patterns commonly asked in senior interviews:
- window functions
- top-N per group
- gaps & islands
- recursive CTEs (hierarchies)
- anti-joins (`NOT EXISTS`) for “no related rows”
- time interval overlap logic
- query plan awareness + index suggestions

## Suggested workflow
1. Start by running `examples/schema-postgres.sql` in PostgreSQL.
2. Open `examples/advanced-queries-postgres.sql` and understand each query’s intent.
3. Re-write one query without the main technique (e.g., replace window functions with subqueries) and compare readability + performance.

## Acceptance checks (must pass)
- Each query returns the expected result on the sample dataset.
- You can explain:
  - what rows are eliminated early (filters)
  - which joins increase cardinality and why
  - how/why the window function partitioning is correct
- You can name at least 2 indexes that would help each query.

