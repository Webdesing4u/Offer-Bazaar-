-- ============================================================
-- Neon Enterprise Commerce - Integrations Patch
-- Covers:
-- 1) Pathao / Steadfast outbound shipment booking
-- 2) bKash payment initiation / execute / query flow
-- 3) WhatsApp template automation
-- 4) WooCommerce migration staging + import runs
-- ============================================================

CREATE SCHEMA IF NOT EXISTS integration;
CREATE SCHEMA IF NOT EXISTS migration;

-- ============================================================
-- 1. COURIER / SHIPPING INTEGRATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS integration.courier_providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_code VARCHAR(50) UNIQUE NOT NULL,   -- pathao / steadfast / redx
  provider_name VARCHAR(120) NOT NULL,
  auth_type VARCHAR(40) NOT NULL CHECK (auth_type IN ('bearer','basic','api_key','oauth2')),
  base_url TEXT NOT NULL,
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS integration.shipping_service_zones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES integration.courier_providers(id) ON DELETE CASCADE,
  district_id SMALLINT REFERENCES geo.districts(id) ON DELETE SET NULL,
  zone_key VARCHAR(60) NOT NULL,
  service_name VARCHAR(120) NOT NULL,
  fee NUMERIC(14,2) NOT NULL DEFAULT 0,
  cod_fee NUMERIC(14,2) NOT NULL DEFAULT 0,
  eta_days_min INTEGER,
  eta_days_max INTEGER,
  is_cod_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS integration.shipment_booking_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  shipment_id UUID REFERENCES sales.shipments(id) ON DELETE SET NULL,
  provider_id UUID NOT NULL REFERENCES integration.courier_providers(id) ON DELETE RESTRICT,
  request_payload JSONB NOT NULL,
  response_payload JSONB,
  provider_consignment_id VARCHAR(150),
  provider_tracking_code VARCHAR(150),
  booking_status VARCHAR(30) NOT NULL DEFAULT 'queued' CHECK (booking_status IN ('queued','sent','success','failed','cancelled')),
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS integration.shipment_tracking_webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES integration.courier_providers(id) ON DELETE RESTRICT,
  shipment_id UUID REFERENCES sales.shipments(id) ON DELETE SET NULL,
  event_type VARCHAR(80) NOT NULL,
  provider_event_id VARCHAR(190),
  payload JSONB NOT NULL,
  normalized_status VARCHAR(30),
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ
);

-- ============================================================
-- 2. BKASH / PAYMENT INITIATION FLOW
-- ============================================================
CREATE TABLE IF NOT EXISTS payment.gateway_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gateway_code VARCHAR(60) NOT NULL,            -- bkash / nagad / rocket / sslcommerz
  account_name VARCHAR(120) NOT NULL,
  merchant_identifier VARCHAR(120),
  app_key TEXT,
  app_secret TEXT,
  username TEXT,
  password TEXT,
  base_url TEXT,
  callback_url TEXT,
  refund_callback_url TEXT,
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payment.payment_intents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  gateway_account_id UUID NOT NULL REFERENCES payment.gateway_accounts(id) ON DELETE RESTRICT,
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  gateway_code VARCHAR(60) NOT NULL,
  amount NUMERIC(14,2) NOT NULL,
  currency_code VARCHAR(10) NOT NULL DEFAULT 'BDT',
  intent_status VARCHAR(30) NOT NULL DEFAULT 'created' CHECK (intent_status IN ('created','authorized','pending_user_action','executed','failed','cancelled','expired')),
  provider_payment_id VARCHAR(190),
  provider_trx_id VARCHAR(190),
  payment_create_payload JSONB,
  payment_create_response JSONB,
  execute_payload JSONB,
  execute_response JSONB,
  query_response JSONB,
  redirect_url TEXT,
  callback_payload JSONB,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payment.gateway_webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gateway_account_id UUID REFERENCES payment.gateway_accounts(id) ON DELETE SET NULL,
  payment_intent_id UUID REFERENCES payment.payment_intents(id) ON DELETE SET NULL,
  event_type VARCHAR(80) NOT NULL,
  payload JSONB NOT NULL,
  signature_valid BOOLEAN,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ,
  processing_status VARCHAR(30) NOT NULL DEFAULT 'received' CHECK (processing_status IN ('received','processed','failed','ignored')),
  error_message TEXT
);

-- ============================================================
-- 3. WHATSAPP TEMPLATES / MESSAGE LOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS marketing.whatsapp_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_key VARCHAR(120) UNIQUE NOT NULL,
  template_name VARCHAR(160) NOT NULL,
  language_code VARCHAR(10) NOT NULL DEFAULT 'bn',
  category VARCHAR(40) NOT NULL CHECK (category IN ('marketing','utility','authentication')),
  body_text TEXT NOT NULL,
  header_type VARCHAR(20) CHECK (header_type IN ('none','text','image','video','document')) DEFAULT 'none',
  header_text TEXT,
  footer_text TEXT,
  buttons_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS marketing.message_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  campaign_id UUID REFERENCES marketing.campaigns(id) ON DELETE SET NULL,
  notification_id UUID REFERENCES marketing.notifications(id) ON DELETE SET NULL,
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('whatsapp','sms','email','push','in_app')),
  template_id UUID REFERENCES marketing.whatsapp_templates(id) ON DELETE SET NULL,
  recipient VARCHAR(120) NOT NULL,
  provider_message_id VARCHAR(190),
  message_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  provider_response JSONB,
  delivery_status VARCHAR(30) NOT NULL DEFAULT 'queued' CHECK (delivery_status IN ('queued','sent','delivered','read','failed')),
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 4. WOO TO NEON MIGRATION STAGING
-- ============================================================
CREATE TABLE IF NOT EXISTS migration.import_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_system VARCHAR(40) NOT NULL DEFAULT 'woocommerce',
  run_type VARCHAR(40) NOT NULL CHECK (run_type IN ('full','delta','repair')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ,
  run_status VARCHAR(20) NOT NULL DEFAULT 'running' CHECK (run_status IN ('running','completed','failed','cancelled')),
  notes TEXT,
  metrics_json JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS migration.woo_users_staging (
  wp_user_id BIGINT PRIMARY KEY,
  email CITEXT,
  phone VARCHAR(20),
  full_name VARCHAR(180),
  role_name VARCHAR(80),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  imported_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS migration.woo_products_staging (
  wp_product_id BIGINT PRIMARY KEY,
  parent_wp_product_id BIGINT,
  product_type VARCHAR(30),
  sku VARCHAR(120),
  product_name TEXT,
  slug TEXT,
  category_text TEXT,
  regular_price NUMERIC(14,2),
  sale_price NUMERIC(14,2),
  stock_status VARCHAR(30),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  imported_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS migration.woo_orders_staging (
  wp_order_id BIGINT PRIMARY KEY,
  wp_customer_id BIGINT,
  order_number TEXT,
  order_status TEXT,
  payment_method TEXT,
  payment_status TEXT,
  subtotal NUMERIC(14,2),
  shipping_total NUMERIC(14,2),
  grand_total NUMERIC(14,2),
  billing_name TEXT,
  billing_phone VARCHAR(20),
  billing_email CITEXT,
  billing_state TEXT,
  billing_city TEXT,
  billing_address_1 TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  imported_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS migration.woo_order_items_staging (
  id BIGSERIAL PRIMARY KEY,
  wp_order_id BIGINT NOT NULL,
  wp_product_id BIGINT,
  wp_variation_id BIGINT,
  product_name TEXT,
  sku VARCHAR(120),
  quantity INTEGER,
  unit_price NUMERIC(14,2),
  line_total NUMERIC(14,2),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  imported_at TIMESTAMPTZ
);

-- ============================================================
-- 5. SEED DEFAULT INTEGRATION ENTRIES
-- ============================================================
INSERT INTO integration.courier_providers (provider_code, provider_name, auth_type, base_url, is_active)
VALUES
  ('pathao', 'Pathao Courier', 'bearer', 'https://api-hermes.pathao.com', TRUE),
  ('steadfast', 'Steadfast Courier', 'api_key', 'https://portal.packzy.com/api/v1', TRUE)
ON CONFLICT (provider_code) DO NOTHING;

INSERT INTO payment.gateway_accounts (gateway_code, account_name, base_url, is_active)
VALUES
  ('bkash', 'Primary bKash Merchant', 'https://tokenized.pay.bka.sh/v1.2.0-beta', TRUE)
ON CONFLICT DO NOTHING;

INSERT INTO marketing.whatsapp_templates (template_key, template_name, language_code, category, body_text, header_type, footer_text, buttons_json)
VALUES
  (
    'order_confirmation_bn',
    'Order Confirmation BN',
    'bn',
    'utility',
    'আপনার অর্ডার {{1}} গ্রহণ করা হয়েছে। মোট মূল্য: {{2}}। ডেলিভারি এলাকা: {{3}}।',
    'text',
    'Offer Bazaar BD',
    '[{"type":"url","text":"অর্ডার দেখুন","url":"https://offerbazaarbd.shop/order/{{1}}"},{"type":"quick_reply","text":"কনফার্ম করুন"}]'::jsonb
  ),
  (
    'order_shipped_bn',
    'Order Shipped BN',
    'bn',
    'utility',
    'আপনার অর্ডার {{1}} কুরিয়ারে পাঠানো হয়েছে। ট্র্যাকিং নম্বর: {{2}}।',
    'text',
    'Offer Bazaar BD',
    '[{"type":"url","text":"ট্র্যাক করুন","url":"https://offerbazaarbd.shop/track/{{2}}"}]'::jsonb
  ),
  (
    'abandoned_cart_bn',
    'Abandoned Cart BN',
    'bn',
    'marketing',
    'আপনার কার্টে কিছু পণ্য রয়ে গেছে। এখনই অর্ডার সম্পন্ন করুন এবং অফার নিন!',
    'text',
    'Offer Bazaar BD',
    '[{"type":"url","text":"কার্ট দেখুন","url":"https://offerbazaarbd.shop/cart"},{"type":"quick_reply","text":"সহায়তা চাই"}]'::jsonb
  )
ON CONFLICT (template_key) DO NOTHING;
