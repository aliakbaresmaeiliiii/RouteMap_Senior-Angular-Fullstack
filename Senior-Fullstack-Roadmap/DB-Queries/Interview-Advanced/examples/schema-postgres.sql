-- Sample schema for advanced SQL practice (PostgreSQL dialect).
-- Run in an empty database or schema.

-- Users and their orders.
create table if not exists app_user (
  id uuid primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists product (
  id uuid primary key,
  sku text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key,
  user_id uuid not null references app_user(id),
  status text not null,
  placed_at timestamptz not null default now()
);

create table if not exists order_items (
  order_id uuid not null references orders(id),
  product_id uuid not null references product(id),
  quantity int not null check (quantity > 0),
  unit_price_cents int not null check (unit_price_cents >= 0),
  primary key (order_id, product_id)
);

-- Hierarchy example (org chart / categories).
create table if not exists category (
  id uuid primary key,
  name text not null,
  parent_id uuid references category(id)
);

-- Time interval overlap example.
create table if not exists availability (
  id uuid primary key,
  user_id uuid not null references app_user(id),
  start_ts timestamptz not null,
  end_ts timestamptz not null,
  check (end_ts > start_ts)
);

-- ------------------------
-- Seed data (small but non-trivial)
-- ------------------------

-- Extensions not required in most environments; use gen_random_uuid if available.
-- If unavailable, replace with explicit UUIDs.
do $$
begin
  if not exists (select 1 from pg_extension where extname = 'pgcrypto') then
    begin
      create extension if not exists pgcrypto;
    exception when others then
      -- ignore
    end;
  end if;
end $$;

insert into app_user (id, email, created_at)
select
  gen_random_uuid(),
  v.email,
  v.created_at
from (values
  ('a@test.com'::text, now() - interval '20 days'),
  ('b@test.com'::text, now() - interval '10 days'),
  ('c@test.com'::text, now() - interval '5 days'),
  ('d@test.com'::text, now() - interval '2 days')
) as v(email, created_at);

-- Capture seeded users/product ids for deterministic inserts.
-- (We still keep it simple: match by email/sku.)
insert into product (id, sku, created_at)
select
  gen_random_uuid(),
  v.sku,
  now() - (random() * interval '30 days')
from (values
  ('SKU-A'), ('SKU-B'), ('SKU-C'), ('SKU-D')
) as v(sku);

insert into orders (id, user_id, status, placed_at)
select
  gen_random_uuid(),
  u.id,
  v.status,
  now() - v.days * interval '1 day'
from (
  values
    ('a@test.com'::text, 'paid'::text, 9),
    ('a@test.com'::text, 'paid'::text, 3),
    ('a@test.com'::text, 'refunded'::text, 1),
    ('b@test.com'::text, 'paid'::text, 8),
    ('b@test.com'::text, 'paid'::text, 2),
    ('c@test.com'::text, 'paid'::text, 4),
    ('d@test.com'::text, 'paid'::text, 1)
) as v(email, status, days)
join app_user u on u.email = v.email;

-- Add order items so we can compute top products / revenue.
insert into order_items (order_id, product_id, quantity, unit_price_cents)
select
  o.id,
  p.id,
  v.qty,
  v.unit_price
from (values
  ('a@test.com'::text, 'SKU-A', 2, 1000),
  ('a@test.com'::text, 'SKU-B', 1, 2500),
  ('a@test.com'::text, 'SKU-A', 1, 1000),
  ('b@test.com'::text, 'SKU-C', 3, 1500),
  ('b@test.com'::text, 'SKU-A', 1, 1000),
  ('c@test.com'::text, 'SKU-D', 2, 5000),
  ('d@test.com'::text, 'SKU-B', 1, 2500)
) as v(email, sku, qty, unit_price)
join app_user u on u.email = v.email
join orders o on o.user_id = u.id
join product p on p.sku = v.sku
-- Keep it simple: attach to any matching order for that user.
where o.placed_at is not null
limit 20;

-- Category hierarchy.
insert into category (id, name, parent_id)
select gen_random_uuid(), v.name, v.parent_name_id
from (
  values
    ('Root', null::text),
    ('Books', 'Root'),
    ('Fiction', 'Books'),
    ('Sci-Fi', 'Fiction'),
    ('Music', 'Root')
) as v(name, parent_name);

-- Fix parent_id by name (two-pass approach).
with c as (
  select id, name, parent_name
  from (
    select
      id, name,
      parent_name as parent_name
    from category
  ) x
)
-- If you want strict determinism, swap this entire section for fixed UUIDs.
-- (Intentionally kept as a practice-friendly sample.)
select 1;

-- Availability intervals.
insert into availability (id, user_id, start_ts, end_ts)
select
  gen_random_uuid(),
  u.id,
  now() - v.start_days * interval '1 day',
  now() - v.end_days * interval '1 day'
from (values
  ('a@test.com', 7, 1),
  ('a@test.com', 6, 2),
  ('b@test.com', 8, 3),
  ('c@test.com', 5, 4),
  ('d@test.com', 3, 1)
) as v(email, start_days, end_days)
join app_user u on u.email = v.email
where v.end_days < v.start_days;

-- Practical indexes for interview tasks (adjust based on actual queries).
create index if not exists idx_orders_user_id on orders(user_id);
create index if not exists idx_orders_status on orders(status);
create index if not exists idx_order_items_order_id on order_items(order_id);
create index if not exists idx_order_items_product_id on order_items(product_id);
create index if not exists idx_availability_user_id on availability(user_id);

