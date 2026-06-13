-- =============================================
-- Neon Enterprise Commerce - Demo Seed Data
-- Minimal starter data for development / staging branches
-- =============================================

-- 1. Sample users
INSERT INTO iam.users (id, user_type, email, phone, password_hash, full_name, preferred_language, preferred_currency)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'admin',    'admin@offerbazaarbd.shop', '01700000001', 'demo_hash_admin', 'Offer Bazaar Admin', 'bn', 'BDT'),
  ('22222222-2222-2222-2222-222222222222', 'customer', 'customer1@offerbazaarbd.shop', '01700000002', 'demo_hash_customer', 'Rahim Uddin', 'bn', 'BDT'),
  ('33333333-3333-3333-3333-333333333333', 'seller',   'seller1@offerbazaarbd.shop', '01700000003', 'demo_hash_seller', 'Kitchen Vendor Ltd', 'bn', 'BDT')
ON CONFLICT (email) DO NOTHING;

-- 2. Customer profile
INSERT INTO crm.customer_profiles (user_id, loyalty_points, lifetime_value, total_orders, avg_order_value, fraud_score, rto_count, cod_allowed)
VALUES
  ('22222222-2222-2222-2222-222222222222', 120, 5600, 4, 1400, 0.10, 0, true)
ON CONFLICT (user_id) DO NOTHING;

-- 3. Store (first-party + marketplace seller)
INSERT INTO marketplace.stores (id, owner_user_id, store_type, store_name, store_slug, verification_status, commission_rate)
VALUES
  ('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'first_party', 'Offer Bazaar Retail', 'offer-bazaar-retail', 'verified', 0.00),
  ('55555555-5555-5555-5555-555555555555', '33333333-3333-3333-3333-333333333333', 'marketplace', 'Kitchen Vendor Store', 'kitchen-vendor-store', 'verified', 0.08)
ON CONFLICT (store_slug) DO NOTHING;

-- 4. Categories
INSERT INTO catalog.categories (id, category_name, category_slug, is_active)
VALUES
  ('10000000-0000-0000-0000-000000000001', 'Filter & Faucet', 'filter-faucet', true),
  ('10000000-0000-0000-0000-000000000002', 'Kitchen Accessories', 'kitchen-accessories', true),
  ('10000000-0000-0000-0000-000000000003', 'Bathroom Gadgets', 'bathroom-gadgets', true),
  ('10000000-0000-0000-0000-000000000004', 'Home Supplies', 'home-supplies', true)
ON CONFLICT (category_slug) DO NOTHING;

-- 5. Brands
INSERT INTO catalog.brands (id, brand_name, brand_slug, is_active)
VALUES
  ('20000000-0000-0000-0000-000000000001', 'Offer Bazaar BD', 'offer-bazaar-bd', true),
  ('20000000-0000-0000-0000-000000000002', 'KitchenPlus', 'kitchenplus', true)
ON CONFLICT (brand_slug) DO NOTHING;

-- 6. Products
INSERT INTO catalog.products (
  id, owner_store_id, product_type, sku, product_name, product_slug,
  brand_id, category_id, short_description, regular_price, sale_price,
  stock_status, product_status, visibility, is_featured, is_new_arrival,
  is_best_seller, is_super_discount
)
VALUES
  (
    '30000000-0000-0000-0000-000000000001',
    '44444444-4444-4444-4444-444444444444',
    'simple',
    'OB-FILTER-001',
    '6-Layer Faucet Water Filter',
    '6-layer-faucet-water-filter',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    '6-layer faucet filter for home use',
    1120,
    250,
    'in_stock',
    'published',
    'public',
    true,
    false,
    true,
    true
  ),
  (
    '30000000-0000-0000-0000-000000000002',
    '55555555-5555-5555-5555-555555555555',
    'simple',
    'OB-KITCHEN-001',
    'Portable Paper Soap Sheets',
    'portable-paper-soap-sheets',
    '20000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000002',
    'Travel hand wash soap sheets',
    150,
    90,
    'in_stock',
    'published',
    'public',
    false,
    true,
    true,
    true
  ),
  (
    '30000000-0000-0000-0000-000000000003',
    '44444444-4444-4444-4444-444444444444',
    'simple',
    'OB-HOME-001',
    'Multifunctional Tissue Box Organizer',
    'multifunctional-tissue-box-organizer',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000004',
    'Desktop tissue box organizer',
    480,
    380,
    'in_stock',
    'published',
    'public',
    true,
    true,
    false,
    false
  )
ON CONFLICT (product_slug) DO NOTHING;

-- 7. Shipping addresses
INSERT INTO geo.addresses (
  id, user_id, recipient_name, recipient_phone, country_id, district_id,
  address_line_1, address_type, is_default_billing, is_default_shipping
)
VALUES
  ('60000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'Rahim Uddin', '01700000002', 1, 1, 'House 12, Road 5, Mirpur, Dhaka', 'both', true, true)
ON CONFLICT DO NOTHING;

-- 8. Warehouse
INSERT INTO inventory.warehouses (id, warehouse_name, warehouse_code, is_active)
VALUES
  ('70000000-0000-0000-0000-000000000001', 'Main Dhaka Warehouse', 'DHK-MAIN', true)
ON CONFLICT (warehouse_code) DO NOTHING;

-- 9. Stock levels
INSERT INTO inventory.stock_levels (id, warehouse_id, product_id, on_hand_qty, reserved_qty, available_qty, reorder_level)
VALUES
  ('80000000-0000-0000-0000-000000000001', '70000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 100, 2, 98, 10),
  ('80000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 200, 5, 195, 20),
  ('80000000-0000-0000-0000-000000000003', '70000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000003', 80, 1, 79, 10)
ON CONFLICT DO NOTHING;

-- 10. Cart
INSERT INTO cart.carts (id, user_id, cart_status, currency_code, subtotal, grand_total)
VALUES
  ('90000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'active', 'BDT', 470, 470)
ON CONFLICT DO NOTHING;

INSERT INTO cart.cart_items (id, cart_id, product_id, quantity, unit_price, line_total)
VALUES
  ('90000000-0000-0000-0000-000000000011', '90000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 1, 250, 250),
  ('90000000-0000-0000-0000-000000000012', '90000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 2, 90, 180)
ON CONFLICT DO NOTHING;

-- 11. Order + items
INSERT INTO sales.orders (
  id, order_number, customer_id, source_channel, order_status, payment_status,
  billing_address_id, shipping_address_id, currency_code, subtotal, shipping_total, grand_total
)
VALUES
  ('a0000000-0000-0000-0000-000000000001', 'OB-20260001', '22222222-2222-2222-2222-222222222222', 'website', 'delivered', 'paid', '60000000-0000-0000-0000-000000000001', '60000000-0000-0000-0000-000000000001', 'BDT', 470, 70, 540)
ON CONFLICT (order_number) DO NOTHING;

INSERT INTO sales.order_items (
  id, order_id, seller_store_id, product_id, product_name, sku, quantity, unit_price, line_total, fulfillment_status
)
VALUES
  ('a1000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', '44444444-4444-4444-4444-444444444444', '30000000-0000-0000-0000-000000000001', '6-Layer Faucet Water Filter', 'OB-FILTER-001', 1, 250, 250, 'fulfilled'),
  ('a1000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', '55555555-5555-5555-5555-555555555555', '30000000-0000-0000-0000-000000000002', 'Portable Paper Soap Sheets', 'OB-KITCHEN-001', 2, 90, 180, 'fulfilled')
ON CONFLICT DO NOTHING;

-- 12. Payment transaction
INSERT INTO payment.transactions (
  id, order_id, payment_method_id, transaction_ref, amount, currency_code, payment_status, paid_at
)
SELECT
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  pm.id,
  'BKASH-DEMO-001',
  540,
  'BDT',
  'paid',
  now()
FROM payment.methods pm
WHERE pm.method_code = 'bkash'
ON CONFLICT DO NOTHING;

-- 13. Analytics sample events
INSERT INTO analytics.events (user_id, event_name, page_type, page_url, product_id, source_channel, device_type, value_amount, properties)
VALUES
  ('22222222-2222-2222-2222-222222222222', 'page_view', 'home', '/', NULL, 'organic', 'mobile', NULL, '{"entry":"homepage"}'),
  ('22222222-2222-2222-2222-222222222222', 'product_view', 'product', '/product/6-layer-faucet-water-filter', '30000000-0000-0000-0000-000000000001', 'organic', 'mobile', NULL, '{"scroll_depth":80}'),
  ('22222222-2222-2222-2222-222222222222', 'add_to_cart', 'product', '/product/portable-paper-soap-sheets', '30000000-0000-0000-0000-000000000002', 'organic', 'mobile', 90, '{"quantity":2}');

-- 14. Marketing sample segment
INSERT INTO marketing.segments (id, segment_key, segment_name, description, rule_json, is_dynamic)
VALUES
  ('c0000000-0000-0000-0000-000000000001', 'repeat-customers', 'Repeat Customers', 'Customers with 2+ orders', '{"min_orders":2}', true)
ON CONFLICT (segment_key) DO NOTHING;

-- 15. Research competitor
INSERT INTO research.competitors (id, competitor_name, competitor_type, base_url, is_active)
VALUES
  ('d0000000-0000-0000-0000-000000000001', 'Daraz BD', 'other', 'https://daraz.com.bd', true)
ON CONFLICT DO NOTHING;

INSERT INTO research.competitor_products (
  id, competitor_id, external_product_url, external_product_title, price, currency_code, seller_name, rating, review_count
)
VALUES
  ('d1000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 'https://daraz.com.bd/sample-filter', '6 Layer Faucet Water Filter', 299, 'BDT', 'Sample Seller', 4.5, 123)
ON CONFLICT DO NOTHING;
