# Exercises (Advanced SQL)

## Instructions
Use the schema in `schema-postgres.sql`, then solve queries in `advanced-queries-postgres.sql`.

For each exercise:
1. Write the query.
2. Validate correctness on the sample dataset.
3. Add (or recommend) at least 2 indexes.
4. Run `EXPLAIN ANALYZE` and verify the query still uses indexes and doesn’t explode rows.

## Exercise set
1. Top-N per group:
   - Return top 2 products by revenue per user (paid orders only).
2. Median (advanced):
   - Compute the median order value per user (paid orders only).
3. Gaps & islands:
   - Find the longest streak of consecutive days with at least one paid order.
4. Recursive CTE:
   - Return “leaf categories” and their path to root.
5. Anti-join:
   - Return users who have orders but never any refunded orders.
6. Interval overlaps:
   - Given a target window, list intervals that overlap by at least 50% of the window length.

