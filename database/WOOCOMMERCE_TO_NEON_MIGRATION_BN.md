# WooCommerce → Neon Migration Guide (BN)

## Goal
Existing WooCommerce data safely extract করে Neon enterprise schema-তে migrate করা।

---

## 1. Migration strategy

### Phase A — Extract
WooCommerce থেকে export করুন:
- users / customers
- addresses
- products
- product variations
- categories / tags
- orders
- order items
- coupons

### Phase B — Stage
সব raw data আগে staging table-এ load করুন:
- `migration.woo_users_staging`
- `migration.woo_products_staging`
- `migration.woo_orders_staging`
- `migration.woo_order_items_staging`

### Phase C — Transform
- Woo users → `iam.users`
- Woo billing/shipping meta → `geo.addresses`
- Woo products → `catalog.products`
- Woo variations → `catalog.product_variants`
- Woo orders → `sales.orders`
- Woo line items → `sales.order_items`

### Phase D — Validate
- row count compare
- revenue compare
- product count compare
- order count compare

---

## 2. WooCommerce tables you likely need
- `wp_users`
- `wp_usermeta`
- `wp_posts`
- `wp_postmeta`
- `wp_terms`
- `wp_term_taxonomy`
- `wp_term_relationships`
- `wp_wc_order_stats`
- `wp_woocommerce_order_items`
- `wp_woocommerce_order_itemmeta`

---

## 3. Critical mapping examples

### Product
- `post_type = product` → `catalog.products`
- `_sku` → `sku`
- `_regular_price` → `regular_price`
- `_sale_price` → `sale_price`
- `_stock_status` → `stock_status`

### Variation
- `post_type = product_variation` → `catalog.product_variants`

### Order
- `shop_order` → `sales.orders`
- billing meta → `geo.addresses`
- shipping meta → `geo.addresses`

### Coupon
- `shop_coupon` → `marketing.coupons`

---

## 4. Migration safety rules
- first run in a Neon branch
- never migrate directly to production first
- keep WooCommerce as source of truth until validation complete
- add migration run logs into `migration.import_runs`

---

## 5. Validation checklist
- total products match?
- total published products match?
- total customers match?
- total completed orders match?
- last 30 days revenue match?
- all key categories mapped?
- all important payment methods mapped?

---

## 6. Recommended tooling
- Python ETL script / Node ETL script
- CSV export + COPY
- dbt optional for transforms
- checksum reports after import
