-- =============================================
-- Neon Enterprise Commerce - Row Level Security Policies
-- For seller isolation, staff access, customer self-service
-- PostgreSQL / Neon
-- =============================================

-- IMPORTANT:
-- These policies assume your app sets these session variables per request:
--   SET app.user_id = 'uuid';
--   SET app.user_type = 'admin|manager|staff|seller|customer|support';
--   SET app.store_id = 'uuid'; -- for seller/store scoped users
--
-- You can set them in your API layer before queries.

-- =============================================
-- Helper functions
-- =============================================
CREATE SCHEMA IF NOT EXISTS app;

CREATE OR REPLACE FUNCTION app.current_user_id()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT NULLIF(current_setting('app.user_id', true), '')::uuid;
$$;

CREATE OR REPLACE FUNCTION app.current_user_type()
RETURNS text
LANGUAGE sql
STABLE
AS $$
  SELECT NULLIF(current_setting('app.user_type', true), '');
$$;

CREATE OR REPLACE FUNCTION app.current_store_id()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT NULLIF(current_setting('app.store_id', true), '')::uuid;
$$;

CREATE OR REPLACE FUNCTION app.is_admin_like()
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT app.current_user_type() IN ('admin','manager','support');
$$;

CREATE OR REPLACE FUNCTION app.is_seller_like()
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT app.current_user_type() IN ('seller','vendor_staff');
$$;

-- =============================================
-- Enable RLS
-- =============================================
ALTER TABLE iam.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE geo.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE marketplace.store_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalog.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalog.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory.stock_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm.customer_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit.audit_logs ENABLE ROW LEVEL SECURITY;

-- =============================================
-- iam.users
-- Admin sees all. User sees self.
-- =============================================
CREATE POLICY users_admin_all ON iam.users
  FOR ALL
  USING (app.is_admin_like())
  WITH CHECK (app.is_admin_like());

CREATE POLICY users_self_select ON iam.users
  FOR SELECT
  USING (id = app.current_user_id());

CREATE POLICY users_self_update ON iam.users
  FOR UPDATE
  USING (id = app.current_user_id())
  WITH CHECK (id = app.current_user_id());

-- =============================================
-- customer_profiles / addresses
-- =============================================
CREATE POLICY customer_profiles_admin_all ON crm.customer_profiles
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY customer_profiles_self ON crm.customer_profiles
  FOR ALL
  USING (user_id = app.current_user_id())
  WITH CHECK (user_id = app.current_user_id());

CREATE POLICY addresses_admin_all ON geo.addresses
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY addresses_self ON geo.addresses
  FOR ALL
  USING (user_id = app.current_user_id())
  WITH CHECK (user_id = app.current_user_id());

-- =============================================
-- marketplace stores
-- =============================================
CREATE POLICY stores_admin_all ON marketplace.stores
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY stores_seller_scope ON marketplace.stores
  FOR SELECT
  USING (id = app.current_store_id());

CREATE POLICY store_users_admin_all ON marketplace.store_users
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY store_users_seller_scope ON marketplace.store_users
  FOR SELECT
  USING (store_id = app.current_store_id());

-- =============================================
-- catalog products / variants
-- Seller sees own store products only
-- Admin sees all
-- Public storefront usually bypasses RLS through service role
-- =============================================
CREATE POLICY products_admin_all ON catalog.products
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY products_seller_scope ON catalog.products
  FOR ALL
  USING (owner_store_id = app.current_store_id())
  WITH CHECK (owner_store_id = app.current_store_id());

CREATE POLICY variants_admin_all ON catalog.product_variants
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY variants_seller_scope ON catalog.product_variants
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM catalog.products p
      WHERE p.id = product_variants.product_id
        AND p.owner_store_id = app.current_store_id()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM catalog.products p
      WHERE p.id = product_variants.product_id
        AND p.owner_store_id = app.current_store_id()
    )
  );

-- =============================================
-- inventory
-- =============================================
CREATE POLICY stock_levels_admin_all ON inventory.stock_levels
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY stock_levels_seller_scope ON inventory.stock_levels
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM catalog.products p
      WHERE p.id = stock_levels.product_id
        AND p.owner_store_id = app.current_store_id()
    )
  );

-- =============================================
-- orders / order_items
-- Customer sees own orders.
-- Seller sees own order items; optional parent order via EXISTS.
-- =============================================
CREATE POLICY orders_admin_all ON sales.orders
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY orders_customer_self ON sales.orders
  FOR SELECT
  USING (customer_id = app.current_user_id());

CREATE POLICY orders_seller_visible ON sales.orders
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM sales.order_items oi
      WHERE oi.order_id = orders.id
        AND oi.seller_store_id = app.current_store_id()
    )
  );

CREATE POLICY order_items_admin_all ON sales.order_items
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY order_items_customer_self ON sales.order_items
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM sales.orders o
      WHERE o.id = order_items.order_id
        AND o.customer_id = app.current_user_id()
    )
  );

CREATE POLICY order_items_seller_scope ON sales.order_items
  FOR SELECT
  USING (seller_store_id = app.current_store_id());

-- =============================================
-- payments
-- Customer reads own payments only.
-- =============================================
CREATE POLICY transactions_admin_all ON payment.transactions
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY transactions_customer_self ON payment.transactions
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM sales.orders o
      WHERE o.id = transactions.order_id
        AND o.customer_id = app.current_user_id()
    )
  );

-- =============================================
-- carts / wishlist
-- =============================================
CREATE POLICY carts_admin_all ON cart.carts
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY carts_self ON cart.carts
  FOR ALL
  USING (user_id = app.current_user_id())
  WITH CHECK (user_id = app.current_user_id());

CREATE POLICY cart_items_self ON cart.cart_items
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM cart.carts c
      WHERE c.id = cart_items.cart_id
        AND c.user_id = app.current_user_id()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cart.carts c
      WHERE c.id = cart_items.cart_id
        AND c.user_id = app.current_user_id()
    )
  );

CREATE POLICY wishlists_admin_all ON cart.wishlists
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY wishlists_self ON cart.wishlists
  FOR ALL
  USING (user_id = app.current_user_id())
  WITH CHECK (user_id = app.current_user_id());

CREATE POLICY wishlist_items_self ON cart.wishlist_items
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM cart.wishlists w
      WHERE w.id = wishlist_items.wishlist_id
        AND w.user_id = app.current_user_id()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM cart.wishlists w
      WHERE w.id = wishlist_items.wishlist_id
        AND w.user_id = app.current_user_id()
    )
  );

-- =============================================
-- events / analytics
-- Customers can only create own events.
-- Admin sees all.
-- Sellers see store scoped events.
-- =============================================
CREATE POLICY customer_events_admin_all ON crm.customer_events
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY customer_events_self_insert ON crm.customer_events
  FOR INSERT
  WITH CHECK (user_id IS NULL OR user_id = app.current_user_id());

CREATE POLICY customer_events_self_select ON crm.customer_events
  FOR SELECT
  USING (user_id = app.current_user_id());

CREATE POLICY analytics_events_admin_all ON analytics.events
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

CREATE POLICY analytics_events_seller_scope ON analytics.events
  FOR SELECT
  USING (store_id = app.current_store_id());

-- =============================================
-- audit logs
-- Admin only
-- =============================================
CREATE POLICY audit_admin_only ON audit.audit_logs
  FOR ALL USING (app.is_admin_like()) WITH CHECK (app.is_admin_like());

-- =============================================
-- Optional: FORCE RLS
-- Uncomment for strict production hardening
-- =============================================
-- ALTER TABLE iam.users FORCE ROW LEVEL SECURITY;
-- ALTER TABLE crm.customer_profiles FORCE ROW LEVEL SECURITY;
-- ALTER TABLE geo.addresses FORCE ROW LEVEL SECURITY;
-- ALTER TABLE marketplace.stores FORCE ROW LEVEL SECURITY;
-- ALTER TABLE catalog.products FORCE ROW LEVEL SECURITY;
-- ALTER TABLE sales.orders FORCE ROW LEVEL SECURITY;
-- ALTER TABLE sales.order_items FORCE ROW LEVEL SECURITY;
