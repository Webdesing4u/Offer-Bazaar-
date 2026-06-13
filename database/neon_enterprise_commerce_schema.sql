-- =============================================
-- Neon Enterprise Commerce Schema
-- Hybrid Marketplace + Retail (Amazon/Alibaba/Walmart style)
-- Target: Neon Postgres / PostgreSQL 16+
-- =============================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS vector;

-- =============================================
-- SCHEMAS
-- =============================================
CREATE SCHEMA IF NOT EXISTS iam;
CREATE SCHEMA IF NOT EXISTS geo;
CREATE SCHEMA IF NOT EXISTS catalog;
CREATE SCHEMA IF NOT EXISTS inventory;
CREATE SCHEMA IF NOT EXISTS marketplace;
CREATE SCHEMA IF NOT EXISTS cart;
CREATE SCHEMA IF NOT EXISTS sales;
CREATE SCHEMA IF NOT EXISTS payment;
CREATE SCHEMA IF NOT EXISTS crm;
CREATE SCHEMA IF NOT EXISTS marketing;
CREATE SCHEMA IF NOT EXISTS analytics;
CREATE SCHEMA IF NOT EXISTS research;
CREATE SCHEMA IF NOT EXISTS admin;
CREATE SCHEMA IF NOT EXISTS audit;

-- =============================================
-- 1. IAM / USERS / STAFF / RBAC
-- =============================================
CREATE TABLE iam.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_type TEXT NOT NULL CHECK (user_type IN ('customer','admin','manager','staff','seller','vendor_staff','support')),
  email CITEXT UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(180) NOT NULL,
  first_name VARCHAR(80),
  last_name VARCHAR(80),
  avatar_url TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','blocked','pending','deleted')),
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  phone_verified BOOLEAN NOT NULL DEFAULT FALSE,
  preferred_language VARCHAR(10) NOT NULL DEFAULT 'bn',
  preferred_currency VARCHAR(10) NOT NULL DEFAULT 'BDT',
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE iam.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_key VARCHAR(100) UNIQUE NOT NULL,
  role_name VARCHAR(150) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE iam.permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permission_key VARCHAR(150) UNIQUE NOT NULL,
  module_name VARCHAR(100) NOT NULL,
  action_name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE iam.role_permissions (
  role_id UUID NOT NULL REFERENCES iam.roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES iam.permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE iam.user_roles (
  user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES iam.roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);

CREATE TABLE iam.auth_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  session_token_hash TEXT NOT NULL,
  refresh_token_hash TEXT,
  ip_address INET,
  user_agent TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  revoked_at TIMESTAMPTZ
);

CREATE TABLE iam.otp_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES iam.users(id) ON DELETE CASCADE,
  phone VARCHAR(20),
  email CITEXT,
  otp_code_hash TEXT NOT NULL,
  purpose TEXT NOT NULL CHECK (purpose IN ('signup','login','password_reset','order_verify')),
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 2. GEO / BANGLADESH DISTRICTS / ADDRESS / SLA
-- =============================================
CREATE TABLE geo.countries (
  id SMALLSERIAL PRIMARY KEY,
  iso2 CHAR(2) UNIQUE NOT NULL,
  iso3 CHAR(3) UNIQUE NOT NULL,
  country_name VARCHAR(120) NOT NULL,
  phone_code VARCHAR(10),
  currency_code VARCHAR(10)
);

CREATE TABLE geo.divisions (
  id SMALLSERIAL PRIMARY KEY,
  country_id SMALLINT NOT NULL REFERENCES geo.countries(id) ON DELETE CASCADE,
  division_name VARCHAR(120) NOT NULL,
  division_code VARCHAR(20)
);

CREATE TABLE geo.districts (
  id SMALLSERIAL PRIMARY KEY,
  country_id SMALLINT NOT NULL REFERENCES geo.countries(id) ON DELETE CASCADE,
  division_id SMALLINT REFERENCES geo.divisions(id) ON DELETE SET NULL,
  district_name_bn VARCHAR(120) NOT NULL,
  district_name_en VARCHAR(120) NOT NULL,
  district_slug VARCHAR(160) UNIQUE NOT NULL,
  shipping_zone VARCHAR(40) NOT NULL DEFAULT 'outside_dhaka' CHECK (shipping_zone IN ('inside_dhaka','outside_dhaka','special')),
  estimated_days_min INTEGER DEFAULT 1,
  estimated_days_max INTEGER DEFAULT 4,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE geo.addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  recipient_name VARCHAR(180) NOT NULL,
  recipient_phone VARCHAR(20) NOT NULL,
  recipient_email CITEXT,
  country_id SMALLINT NOT NULL REFERENCES geo.countries(id),
  district_id SMALLINT NOT NULL REFERENCES geo.districts(id),
  address_line_1 TEXT NOT NULL,
  address_line_2 TEXT,
  area_name VARCHAR(150),
  landmark TEXT,
  postal_code VARCHAR(20),
  latitude NUMERIC(10,7),
  longitude NUMERIC(10,7),
  address_type VARCHAR(20) NOT NULL DEFAULT 'shipping' CHECK (address_type IN ('billing','shipping','both')),
  is_default_billing BOOLEAN NOT NULL DEFAULT FALSE,
  is_default_shipping BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 3. CUSTOMER 360 / BEHAVIOR PROFILE
-- =============================================
CREATE TABLE crm.customer_profiles (
  user_id UUID PRIMARY KEY REFERENCES iam.users(id) ON DELETE CASCADE,
  loyalty_points INTEGER NOT NULL DEFAULT 0,
  lifetime_value NUMERIC(14,2) NOT NULL DEFAULT 0,
  total_orders INTEGER NOT NULL DEFAULT 0,
  avg_order_value NUMERIC(14,2) NOT NULL DEFAULT 0,
  return_rate NUMERIC(7,4) NOT NULL DEFAULT 0,
  fraud_score NUMERIC(7,4) NOT NULL DEFAULT 0,
  rto_count INTEGER NOT NULL DEFAULT 0,
  cod_allowed BOOLEAN NOT NULL DEFAULT TRUE,
  segment_key VARCHAR(80),
  preferred_categories JSONB DEFAULT '[]'::jsonb,
  preferred_price_band JSONB DEFAULT '{}'::jsonb,
  communication_opt_in_email BOOLEAN NOT NULL DEFAULT FALSE,
  communication_opt_in_sms BOOLEAN NOT NULL DEFAULT FALSE,
  communication_opt_in_whatsapp BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE crm.customer_events (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  session_id UUID,
  event_type VARCHAR(80) NOT NULL,
  source_channel VARCHAR(50),
  event_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_customer_events_user_time ON crm.customer_events (user_id, occurred_at DESC);
CREATE INDEX idx_customer_events_type_time ON crm.customer_events (event_type, occurred_at DESC);

-- =============================================
-- 4. SELLERS / MARKETPLACE / COMMISSION
-- =============================================
CREATE TABLE marketplace.stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE RESTRICT,
  store_type VARCHAR(20) NOT NULL DEFAULT 'marketplace' CHECK (store_type IN ('marketplace','first_party','retail','wholesale')),
  store_name VARCHAR(180) NOT NULL,
  store_slug VARCHAR(190) UNIQUE NOT NULL,
  legal_name VARCHAR(220),
  trade_license_no VARCHAR(120),
  tin_no VARCHAR(120),
  verification_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected','suspended')),
  commission_rate NUMERIC(7,4) NOT NULL DEFAULT 0.08,
  settlement_cycle_days INTEGER NOT NULL DEFAULT 7,
  logo_url TEXT,
  banner_url TEXT,
  description TEXT,
  support_phone VARCHAR(20),
  support_email CITEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketplace.store_users (
  store_id UUID NOT NULL REFERENCES marketplace.stores(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  access_role VARCHAR(30) NOT NULL CHECK (access_role IN ('owner','manager','staff','viewer')),
  PRIMARY KEY (store_id, user_id)
);

CREATE TABLE marketplace.commission_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID REFERENCES marketplace.stores(id) ON DELETE CASCADE,
  category_id UUID,
  commission_type VARCHAR(20) NOT NULL CHECK (commission_type IN ('percent','fixed')),
  commission_value NUMERIC(14,4) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 5. CATALOG / PIM / SEARCH / RECOMMENDATION
-- =============================================
CREATE TABLE catalog.brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name VARCHAR(180) UNIQUE NOT NULL,
  brand_slug VARCHAR(190) UNIQUE NOT NULL,
  logo_url TEXT,
  brand_description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE catalog.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES catalog.categories(id) ON DELETE SET NULL,
  category_name VARCHAR(180) NOT NULL,
  category_slug VARCHAR(190) UNIQUE NOT NULL,
  icon_name VARCHAR(60),
  image_url TEXT,
  seo_title VARCHAR(255),
  seo_description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_categories_parent ON catalog.categories(parent_id);

CREATE TABLE catalog.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tag_name VARCHAR(140) UNIQUE NOT NULL,
  tag_slug VARCHAR(160) UNIQUE NOT NULL
);

CREATE TABLE catalog.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_url TEXT NOT NULL,
  file_path TEXT,
  file_name TEXT,
  mime_type VARCHAR(120),
  alt_text TEXT,
  width INTEGER,
  height INTEGER,
  file_size BIGINT,
  uploaded_by UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE catalog.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_store_id UUID NOT NULL REFERENCES marketplace.stores(id) ON DELETE RESTRICT,
  product_type VARCHAR(20) NOT NULL DEFAULT 'simple' CHECK (product_type IN ('simple','variable','bundle','service','digital')),
  sku VARCHAR(120) UNIQUE NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_slug VARCHAR(255) UNIQUE NOT NULL,
  brand_id UUID REFERENCES catalog.brands(id) ON DELETE SET NULL,
  category_id UUID NOT NULL REFERENCES catalog.categories(id) ON DELETE RESTRICT,
  featured_image_id UUID REFERENCES catalog.media_assets(id) ON DELETE SET NULL,
  short_description TEXT,
  long_description TEXT,
  regular_price NUMERIC(14,2),
  sale_price NUMERIC(14,2),
  cost_price NUMERIC(14,2),
  tax_rate NUMERIC(7,4) DEFAULT 0,
  stock_status VARCHAR(30) NOT NULL DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock','out_of_stock','backorder','coming_soon')),
  product_status VARCHAR(20) NOT NULL DEFAULT 'published' CHECK (product_status IN ('draft','published','private','archived')),
  visibility VARCHAR(20) NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','hidden','private')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_new_arrival BOOLEAN NOT NULL DEFAULT FALSE,
  is_best_seller BOOLEAN NOT NULL DEFAULT FALSE,
  is_super_discount BOOLEAN NOT NULL DEFAULT FALSE,
  is_combo BOOLEAN NOT NULL DEFAULT FALSE,
  min_order_qty INTEGER NOT NULL DEFAULT 1,
  max_order_qty INTEGER,
  barcode VARCHAR(120),
  search_tsv tsvector,
  embedding vector(1536),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_products_category ON catalog.products(category_id);
CREATE INDEX idx_products_store ON catalog.products(owner_store_id);
CREATE INDEX idx_products_status ON catalog.products(product_status, visibility);
CREATE INDEX idx_products_search_tsv ON catalog.products USING GIN(search_tsv);

CREATE TABLE catalog.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  media_id UUID NOT NULL REFERENCES catalog.media_assets(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE catalog.product_tags (
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES catalog.tags(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, tag_id)
);

CREATE TABLE catalog.attributes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attribute_name VARCHAR(120) NOT NULL,
  attribute_slug VARCHAR(140) UNIQUE NOT NULL,
  display_type VARCHAR(30) NOT NULL DEFAULT 'dropdown' CHECK (display_type IN ('dropdown','button','image','color','text')),
  is_filterable BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE catalog.attribute_values (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attribute_id UUID NOT NULL REFERENCES catalog.attributes(id) ON DELETE CASCADE,
  value_name VARCHAR(140) NOT NULL,
  value_slug VARCHAR(160) NOT NULL,
  color_code VARCHAR(20),
  image_id UUID REFERENCES catalog.media_assets(id) ON DELETE SET NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (attribute_id, value_slug)
);

CREATE TABLE catalog.product_attributes (
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  attribute_id UUID NOT NULL REFERENCES catalog.attributes(id) ON DELETE CASCADE,
  is_variation BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (product_id, attribute_id)
);

CREATE TABLE catalog.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  sku VARCHAR(120) UNIQUE NOT NULL,
  variant_title VARCHAR(255) NOT NULL,
  regular_price NUMERIC(14,2),
  sale_price NUMERIC(14,2),
  cost_price NUMERIC(14,2),
  stock_status VARCHAR(30) NOT NULL DEFAULT 'in_stock' CHECK (stock_status IN ('in_stock','out_of_stock','backorder','coming_soon')),
  barcode VARCHAR(120),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE catalog.variant_attribute_values (
  variant_id UUID NOT NULL REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
  attribute_id UUID NOT NULL REFERENCES catalog.attributes(id) ON DELETE CASCADE,
  attribute_value_id UUID NOT NULL REFERENCES catalog.attribute_values(id) ON DELETE CASCADE,
  PRIMARY KEY (variant_id, attribute_id)
);

-- =============================================
-- 6. INVENTORY / WAREHOUSES / FULFILLMENT
-- =============================================
CREATE TABLE inventory.warehouses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_name VARCHAR(180) NOT NULL,
  warehouse_code VARCHAR(80) UNIQUE NOT NULL,
  district_id SMALLINT REFERENCES geo.districts(id),
  address_line TEXT,
  contact_phone VARCHAR(20),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE inventory.stock_levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_id UUID NOT NULL REFERENCES inventory.warehouses(id) ON DELETE CASCADE,
  product_id UUID REFERENCES catalog.products(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
  on_hand_qty INTEGER NOT NULL DEFAULT 0,
  reserved_qty INTEGER NOT NULL DEFAULT 0,
  available_qty INTEGER NOT NULL DEFAULT 0,
  reorder_level INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (warehouse_id, product_id, variant_id)
);

CREATE TABLE inventory.stock_movements (
  id BIGSERIAL PRIMARY KEY,
  warehouse_id UUID NOT NULL REFERENCES inventory.warehouses(id) ON DELETE CASCADE,
  product_id UUID REFERENCES catalog.products(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
  movement_type VARCHAR(30) NOT NULL CHECK (movement_type IN ('purchase','sale','return_in','return_out','adjustment','reserve','release','transfer_in','transfer_out')),
  quantity INTEGER NOT NULL,
  reference_type VARCHAR(40),
  reference_id UUID,
  note TEXT,
  created_by UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 7. CART / WISHLIST / ABANDONED CARTS
-- =============================================
CREATE TABLE cart.carts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  session_key VARCHAR(120),
  cart_status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (cart_status IN ('active','converted','abandoned','expired')),
  currency_code VARCHAR(10) NOT NULL DEFAULT 'BDT',
  subtotal NUMERIC(14,2) NOT NULL DEFAULT 0,
  discount_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  shipping_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  grand_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  last_activity_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE cart.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id UUID NOT NULL REFERENCES cart.carts(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE SET NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC(14,2) NOT NULL DEFAULT 0,
  line_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  UNIQUE (cart_id, product_id, variant_id)
);

CREATE TABLE cart.wishlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  wishlist_name VARCHAR(100) NOT NULL DEFAULT 'Default Wishlist',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE cart.wishlist_items (
  wishlist_id UUID NOT NULL REFERENCES cart.wishlists(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE CASCADE,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (wishlist_id, product_id, variant_id)
);

CREATE TABLE cart.abandoned_cart_events (
  id BIGSERIAL PRIMARY KEY,
  cart_id UUID NOT NULL REFERENCES cart.carts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  event_type VARCHAR(40) NOT NULL CHECK (event_type IN ('created','updated','abandoned','recovered','reminder_sent')),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 8. SALES / ORDERS / SHIPPING / RETURNS
-- =============================================
CREATE TABLE sales.shipping_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  method_code VARCHAR(60) UNIQUE NOT NULL,
  method_name VARCHAR(120) NOT NULL,
  shipping_zone VARCHAR(40) NOT NULL CHECK (shipping_zone IN ('inside_dhaka','outside_dhaka','all_bd','special')),
  base_fee NUMERIC(14,2) NOT NULL DEFAULT 0,
  free_shipping_threshold NUMERIC(14,2),
  eta_days_min INTEGER,
  eta_days_max INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE sales.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  source_channel VARCHAR(40) NOT NULL DEFAULT 'website' CHECK (source_channel IN ('website','app','facebook','whatsapp','call_center','marketplace')),
  order_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (order_status IN ('pending','confirmed','processing','packed','shipped','delivered','cancelled','returned','refunded')),
  payment_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed','refunded','cod_pending','partially_refunded')),
  fulfillment_status VARCHAR(30) NOT NULL DEFAULT 'unfulfilled' CHECK (fulfillment_status IN ('unfulfilled','partial','fulfilled','returned')),
  billing_address_id UUID REFERENCES geo.addresses(id) ON DELETE SET NULL,
  shipping_address_id UUID REFERENCES geo.addresses(id) ON DELETE SET NULL,
  shipping_method_id UUID REFERENCES sales.shipping_methods(id) ON DELETE SET NULL,
  coupon_code VARCHAR(80),
  currency_code VARCHAR(10) NOT NULL DEFAULT 'BDT',
  subtotal NUMERIC(14,2) NOT NULL DEFAULT 0,
  discount_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  shipping_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  tax_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  grand_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  customer_note TEXT,
  admin_note TEXT,
  fraud_score NUMERIC(7,4) NOT NULL DEFAULT 0,
  is_flagged BOOLEAN NOT NULL DEFAULT FALSE,
  placed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  delivered_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_orders_customer ON sales.orders(customer_id);
CREATE INDEX idx_orders_status ON sales.orders(order_status, payment_status);

CREATE TABLE sales.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  seller_store_id UUID REFERENCES marketplace.stores(id) ON DELETE SET NULL,
  product_id UUID NOT NULL REFERENCES catalog.products(id) ON DELETE RESTRICT,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE SET NULL,
  product_name VARCHAR(255) NOT NULL,
  sku VARCHAR(120),
  quantity INTEGER NOT NULL,
  unit_price NUMERIC(14,2) NOT NULL,
  discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
  tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
  line_total NUMERIC(14,2) NOT NULL,
  warehouse_id UUID REFERENCES inventory.warehouses(id) ON DELETE SET NULL,
  fulfillment_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (fulfillment_status IN ('pending','allocated','fulfilled','cancelled','returned'))
);

CREATE TABLE sales.shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  shipping_method_id UUID REFERENCES sales.shipping_methods(id) ON DELETE SET NULL,
  courier_name VARCHAR(120),
  tracking_number VARCHAR(120),
  shipment_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (shipment_status IN ('pending','picked','in_transit','out_for_delivery','delivered','failed','rto')),
  shipping_fee NUMERIC(14,2) NOT NULL DEFAULT 0,
  estimated_delivery_at TIMESTAMPTZ,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sales.return_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  order_item_id UUID NOT NULL REFERENCES sales.order_items(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  return_reason VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'requested' CHECK (status IN ('requested','approved','rejected','picked','received','refunded','closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 9. PAYMENTS / REFUNDS / GATEWAYS
-- =============================================
CREATE TABLE payment.methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  method_code VARCHAR(60) UNIQUE NOT NULL,
  method_name VARCHAR(120) NOT NULL,
  provider VARCHAR(40) NOT NULL CHECK (provider IN ('cod','bkash','nagad','rocket','sslcommerz','stripe','bank','manual')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payment.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  payment_method_id UUID NOT NULL REFERENCES payment.methods(id) ON DELETE RESTRICT,
  transaction_ref VARCHAR(160),
  provider_txn_id VARCHAR(190),
  amount NUMERIC(14,2) NOT NULL,
  currency_code VARCHAR(10) NOT NULL DEFAULT 'BDT',
  payment_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','authorized','paid','failed','cancelled','refunded','partially_refunded')),
  paid_at TIMESTAMPTZ,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payment.refunds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES sales.orders(id) ON DELETE CASCADE,
  transaction_id UUID REFERENCES payment.transactions(id) ON DELETE SET NULL,
  refund_amount NUMERIC(14,2) NOT NULL,
  refund_reason TEXT,
  refund_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (refund_status IN ('pending','processed','failed')),
  processed_at TIMESTAMPTZ,
  created_by UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 10. MARKETING / AUTOMATION / SEGMENTS / CAMPAIGNS
-- =============================================
CREATE TABLE marketing.segments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  segment_key VARCHAR(100) UNIQUE NOT NULL,
  segment_name VARCHAR(150) NOT NULL,
  description TEXT,
  rule_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_dynamic BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketing.customer_segments (
  customer_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  segment_id UUID NOT NULL REFERENCES marketing.segments(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (customer_id, segment_id)
);

CREATE TABLE marketing.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_name VARCHAR(180) NOT NULL,
  channel VARCHAR(30) NOT NULL CHECK (channel IN ('email','sms','push','whatsapp','facebook_ads','google_ads','in_app')),
  objective VARCHAR(40) NOT NULL CHECK (objective IN ('conversion','retention','awareness','recovery','upsell','cross_sell')),
  status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','scheduled','running','paused','completed','cancelled')),
  segment_id UUID REFERENCES marketing.segments(id) ON DELETE SET NULL,
  budget NUMERIC(14,2),
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  created_by UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketing.campaign_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID NOT NULL REFERENCES marketing.campaigns(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  delivery_status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (delivery_status IN ('pending','sent','failed','clicked','converted','read')),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  sent_at TIMESTAMPTZ,
  converted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketing.coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coupon_code VARCHAR(80) UNIQUE NOT NULL,
  coupon_title VARCHAR(180),
  discount_type VARCHAR(30) NOT NULL CHECK (discount_type IN ('fixed_cart','percent_cart','fixed_product','percent_product','free_shipping')),
  discount_value NUMERIC(14,2) NOT NULL DEFAULT 0,
  min_order_amount NUMERIC(14,2),
  max_discount_amount NUMERIC(14,2),
  usage_limit_total INTEGER,
  usage_limit_per_customer INTEGER,
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketing.coupon_redemptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coupon_id UUID NOT NULL REFERENCES marketing.coupons(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  order_id UUID REFERENCES sales.orders(id) ON DELETE SET NULL,
  redeemed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE marketing.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES iam.users(id) ON DELETE CASCADE,
  channel VARCHAR(20) NOT NULL CHECK (channel IN ('email','sms','push','whatsapp','in_app')),
  notification_type VARCHAR(80) NOT NULL,
  title VARCHAR(255),
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','sent','failed','read')),
  sent_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 11. RESEARCH / COMPETITOR / PRODUCT RESEARCH
-- =============================================
CREATE TABLE research.competitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  competitor_name VARCHAR(180) NOT NULL,
  competitor_type VARCHAR(30) NOT NULL CHECK (competitor_type IN ('amazon','alibaba','walmart','daraz','local','facebook_shop','other')),
  base_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE research.competitor_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  competitor_id UUID NOT NULL REFERENCES research.competitors(id) ON DELETE CASCADE,
  external_product_url TEXT NOT NULL,
  external_product_title TEXT NOT NULL,
  external_sku VARCHAR(160),
  category_text TEXT,
  price NUMERIC(14,2),
  currency_code VARCHAR(10),
  availability_text TEXT,
  seller_name TEXT,
  rating NUMERIC(5,2),
  review_count INTEGER,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  scraped_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE research.product_research_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_name VARCHAR(180) NOT NULL,
  task_type VARCHAR(40) NOT NULL CHECK (task_type IN ('keyword_research','competitor_price','trend_scan','content_gap','inventory_gap','bundle_research')),
  task_status VARCHAR(20) NOT NULL DEFAULT 'queued' CHECK (task_status IN ('queued','running','done','failed')),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  result JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ
);

-- =============================================
-- 12. ANALYTICS / EVENTS / FUNNELS / COHORTS
-- =============================================
CREATE TABLE analytics.events (
  id BIGSERIAL PRIMARY KEY,
  event_id UUID NOT NULL DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  store_id UUID REFERENCES marketplace.stores(id) ON DELETE SET NULL,
  session_id UUID,
  event_name VARCHAR(80) NOT NULL,
  page_type VARCHAR(50),
  page_url TEXT,
  product_id UUID REFERENCES catalog.products(id) ON DELETE SET NULL,
  variant_id UUID REFERENCES catalog.product_variants(id) ON DELETE SET NULL,
  order_id UUID REFERENCES sales.orders(id) ON DELETE SET NULL,
  source_channel VARCHAR(50),
  device_type VARCHAR(30),
  geo_district_id SMALLINT REFERENCES geo.districts(id),
  value_amount NUMERIC(14,2),
  properties JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_analytics_events_name_time ON analytics.events(event_name, created_at DESC);
CREATE INDEX idx_analytics_events_user_time ON analytics.events(user_id, created_at DESC);
CREATE INDEX idx_analytics_events_order ON analytics.events(order_id);

CREATE TABLE analytics.funnel_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  funnel_name VARCHAR(150) NOT NULL,
  steps JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE analytics.daily_kpis (
  id BIGSERIAL PRIMARY KEY,
  kpi_date DATE NOT NULL,
  store_id UUID REFERENCES marketplace.stores(id) ON DELETE SET NULL,
  orders_count INTEGER NOT NULL DEFAULT 0,
  customers_count INTEGER NOT NULL DEFAULT 0,
  gross_sales NUMERIC(14,2) NOT NULL DEFAULT 0,
  net_sales NUMERIC(14,2) NOT NULL DEFAULT 0,
  refunds_total NUMERIC(14,2) NOT NULL DEFAULT 0,
  ad_spend NUMERIC(14,2) NOT NULL DEFAULT 0,
  conversion_rate NUMERIC(7,4) NOT NULL DEFAULT 0,
  aov NUMERIC(14,2) NOT NULL DEFAULT 0,
  repeat_customer_rate NUMERIC(7,4) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (kpi_date, store_id)
);

-- =============================================
-- 13. ADMIN / DASHBOARDS / CONFIG / APPROVALS
-- =============================================
CREATE TABLE admin.dashboard_widgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  widget_key VARCHAR(100) UNIQUE NOT NULL,
  widget_name VARCHAR(150) NOT NULL,
  module_name VARCHAR(80) NOT NULL,
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE admin.saved_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_name VARCHAR(180) NOT NULL,
  owner_user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  report_type VARCHAR(80) NOT NULL,
  report_query_json JSONB NOT NULL,
  is_shared BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE admin.approval_workflows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_name VARCHAR(180) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  rules_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 14. AUDIT / SYSTEM LOGS
-- =============================================
CREATE TABLE audit.audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_user_id UUID REFERENCES iam.users(id) ON DELETE SET NULL,
  actor_role VARCHAR(80),
  action_name VARCHAR(120) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id UUID,
  old_values JSONB,
  new_values JSONB,
  request_id UUID,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_audit_entity ON audit.audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_actor ON audit.audit_logs(actor_user_id, created_at DESC);

CREATE TABLE admin.system_settings (
  setting_key VARCHAR(120) PRIMARY KEY,
  setting_value JSONB NOT NULL DEFAULT '{}'::jsonb,
  setting_group VARCHAR(80),
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- 15. SEED DATA
-- =============================================
INSERT INTO geo.countries (id, iso2, iso3, country_name, phone_code, currency_code)
VALUES (1, 'BD', 'BGD', 'Bangladesh', '+880', 'BDT')
ON CONFLICT (iso2) DO NOTHING;

INSERT INTO sales.shipping_methods (method_code, method_name, shipping_zone, base_fee, free_shipping_threshold, eta_days_min, eta_days_max, is_active, sort_order)
VALUES
('inside_dhaka', 'Inside Dhaka', 'inside_dhaka', 70, 1500, 1, 2, TRUE, 1),
('outside_dhaka', 'Outside Dhaka', 'outside_dhaka', 100, 1500, 2, 4, TRUE, 2),
('express', 'Express Delivery', 'all_bd', 150, NULL, 0, 1, TRUE, 3)
ON CONFLICT (method_code) DO UPDATE SET
  method_name = EXCLUDED.method_name,
  base_fee = EXCLUDED.base_fee,
  free_shipping_threshold = EXCLUDED.free_shipping_threshold;

INSERT INTO payment.methods (method_code, method_name, provider, is_active)
VALUES
('cod', 'Cash on Delivery', 'cod', TRUE),
('bkash', 'bKash', 'bkash', TRUE),
('nagad', 'Nagad', 'nagad', TRUE),
('rocket', 'Rocket', 'rocket', TRUE)
ON CONFLICT (method_code) DO NOTHING;
