create table if not exists public.stream_capture_orders (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique check (token_hash ~ '^[a-f0-9]{64}$'),
  reference text not null unique,
  currency text not null check (currency in ('SOL', 'USDC')),
  expected_amount numeric(20, 9) not null check (expected_amount > 0),
  status text not null default 'pending' check (status in ('pending', 'paid')),
  expires_at timestamptz not null,
  signature text unique,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  constraint paid_order_has_signature check (status <> 'paid' or signature is not null)
);

create index if not exists stream_capture_orders_status_expiry_idx
  on public.stream_capture_orders (status, expires_at);

alter table public.stream_capture_orders enable row level security;
revoke all on public.stream_capture_orders from anon, authenticated;
grant all on public.stream_capture_orders to service_role;
