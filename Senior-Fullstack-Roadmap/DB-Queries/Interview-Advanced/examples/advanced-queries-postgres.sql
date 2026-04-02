-- Advanced SQL query examples for the schema in `schema-postgres.sql`.
-- Dialect: PostgreSQL
-- Notes:
--  - Each query has a short comment about the technique and what to verify.
--  - Run them one by one. If your dataset differs, focus on query logic.

-- 1) Top-N per group using window functions
--    Question: For each user, return their most recent order (placed_at),
--    but only include paid orders.
--    Technique: ROW_NUMBER() partition by user_id, order by placed_at desc.
with ranked_orders as (
  select
    o.*,
    row_number() over (partition by o.user_id order by o.placed_at desc, o.id desc) as rn
  from orders o
  where o.status = 'paid'
)
select
  u.email,
  ro.id as order_id,
  ro.status,
  ro.placed_at
from ranked_orders ro
join app_user u on u.id = ro.user_id
where ro.rn = 1
order by u.email;

-- 2) Running totals / cumulative sums
--    Question: For each user, compute cumulative paid revenue over time.
--    Technique: sum(...) over(partition by ... order by ... rows unbounded preceding)
with paid_items as (
  select
    o.user_id,
    o.placed_at,
    (oi.quantity * oi.unit_price_cents) as line_total_cents
  from orders o
  join order_items oi on oi.order_id = o.id
  where o.status = 'paid'
),
cumulative as (
  select
    pi.user_id,
    pi.placed_at,
    sum(pi.line_total_cents) over (
      partition by pi.user_id
      order by pi.placed_at
      rows between unbounded preceding and current row
    ) as running_paid_revenue_cents
  from paid_items pi
)
select
  u.email,
  c.placed_at,
  c.running_paid_revenue_cents
from cumulative c
join app_user u on u.id = c.user_id
order by u.email, c.placed_at;

-- 3) Deduplicate + pick latest row per key
--    Question: If there are multiple orders with same placed_at for a user,
--    pick a deterministic latest order using id as tie-breaker.
--    Technique: ROW_NUMBER with tie-break.
with t as (
  select
    o.*,
    row_number() over (partition by o.user_id, o.placed_at order by o.id desc) as rn
  from orders o
  where o.status in ('paid', 'refunded')
)
select
  u.email,
  t.id,
  t.status,
  t.placed_at
from t
join app_user u on u.id = t.user_id
where t.rn = 1
order by t.placed_at desc;

-- 4) Anti-join using NOT EXISTS
--    Question: Return users who have never placed a paid order.
--    Technique: NOT EXISTS correlated subquery.
select u.email
from app_user u
where not exists (
  select 1
  from orders o
  where o.user_id = u.id
    and o.status = 'paid'
)
order by u.email;

-- 5) Gaps & Islands (sequence grouping)
--    Question: Find contiguous “paid streaks” for each user ordered by placed_at day.
--    Technique: assign group using difference of row_number values.
--    Note: for practice, simplify to day-level granularity.
with daily_paid as (
  select distinct
    o.user_id,
    date_trunc('day', o.placed_at)::date as day
  from orders o
  where o.status = 'paid'
),
sequenced as (
  select
    dp.user_id,
    dp.day,
    row_number() over (partition by dp.user_id order by dp.day) as rn,
    (dp.day - row_number() over (partition by dp.user_id order by dp.day))::date as grp
  from daily_paid dp
),
islands as (
  select
    user_id,
    grp,
    min(day) as start_day,
    max(day) as end_day,
    count(*) as paid_days
  from sequenced
  group by user_id, grp
)
select
  u.email,
  i.start_day,
  i.end_day,
  i.paid_days
from islands i
join app_user u on u.id = i.user_id
order by i.paid_days desc, i.start_day;

-- 6) Recursive CTE for hierarchies
--    Question: Get full ancestor path for each category node.
--    Technique: recursive CTE with an accumulating path.
with recursive tree as (
  -- root nodes
  select
    c.id,
    c.name,
    c.parent_id,
    array[c.name] as path
  from category c
  where c.parent_id is null

  union all

  select
    child.id,
    child.name,
    child.parent_id,
    parent.path || child.name
  from category child
  join tree parent on parent.id = child.parent_id
)
select
  t.id,
  t.name,
  t.path
from tree t
order by array_length(t.path, 1), t.name;

-- 7) Interval overlap logic
--    Question: For each user, return which availability intervals overlap a given window.
--    Technique: overlap predicate: start < window_end AND end > window_start
with window as (
  select
    (now() - interval '6 days') as window_start,
    (now() - interval '2 days') as window_end
)
select
  u.email,
  a.start_ts,
  a.end_ts
from availability a
join app_user u on u.id = a.user_id
cross join window w
where a.start_ts < w.window_end
  and a.end_ts > w.window_start
order by u.email, a.start_ts;

-- 8) Conditional aggregation / “pivot by status”
--    Question: revenue paid vs refunded per user.
with totals as (
  select
    o.user_id,
    sum(case when o.status = 'paid' then (oi.quantity * oi.unit_price_cents) else 0 end) as paid_cents,
    sum(case when o.status = 'refunded' then (oi.quantity * oi.unit_price_cents) else 0 end) as refunded_cents
  from orders o
  join order_items oi on oi.order_id = o.id
  group by o.user_id
)
select
  u.email,
  t.paid_cents,
  t.refunded_cents
from totals t
join app_user u on u.id = t.user_id
order by (t.paid_cents - t.refunded_cents) desc;

-- 9) Query plan awareness (what to check)
--    Run manually:
--      explain analyze
--    for the query you care about, then check:
--      - index usage vs seq scan
--      - row estimates vs actual rows
--      - join method (hash join vs nested loop) for large datasets

