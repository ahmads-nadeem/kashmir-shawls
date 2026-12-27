CREATE TABLE IF NOT EXISTS public.storefront_orders (
  order_id TEXT PRIMARY KEY,
  safepay_tracker TEXT UNIQUE,
  payment_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (payment_status IN ('pending', 'paid', 'failed', 'stock_conflict')),
  currency CHAR(3) NOT NULL DEFAULT 'PKR',
  amount_paisa BIGINT NOT NULL CHECK (amount_paisa > 0),
  items JSONB NOT NULL CHECK (jsonb_typeof(items) = 'array'),
  safepay_event_id TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);
