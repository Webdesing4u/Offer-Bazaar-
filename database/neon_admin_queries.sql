-- =============================================
-- Neon Enterprise Commerce - Admin Queries Pack
-- KPI / dashboard / analytics / fraud / operations
-- =============================================

-- 1. Today's orders / sales / AOV
SELECT
  CURRENT_DATE AS report_date,
  COUNT(*) AS orders_count,
  COALESCE(SUM(grand_total), 0) AS gross_sales,
  COALESCE(AVG(grand_total), 0) AS avg_order_value
FROM sales.orders
WHERE placed_at::date = CURRENT_DATE
  AND order_status NOT IN ('cancelled');

-- 2. Pending confirmation count
SELECT COUNT(*) AS pending_confirmation
FROM sales.orders
WHERE order_status = 'pending';

-- 3. Delivery success rate last 30 days
SELECT
  ROUND(
    100.0 * SUM(CASE WHEN shipment_status = 'delivered' THEN 1 ELSE 0 END)
    / NULLIF(COUNT(*), 0),
    2
  ) AS delivery_success_rate_pct
FROM sales.shipments
WHERE created_at >= now() - interval '30 days';

-- 4. RTO count & estimated loss last 30 days
SELECT
  COUNT(*) AS rto_orders,
  COALESCE(SUM(o.grand_total), 0) AS rto_estimated_loss
FROM sales.shipments s
JOIN sales.orders o ON o.id = s.order_id
WHERE s.shipment_status = 'rto'
  AND s.created_at >= now() - interval '30 days';

-- 5. Top fraud-risk customers
SELECT
  u.id,
  u.full_name,
  u.phone,
  cp.fraud_score,
  cp.rto_count,
  cp.cod_allowed,
  cp.lifetime_value,
  cp.total_orders
FROM crm.customer_profiles cp
JOIN iam.users u ON u.id = cp.user_id
ORDER BY cp.fraud_score DESC, cp.rto_count DESC
LIMIT 20;

-- 6. Repeat customer rate (customers with 2+ orders)
WITH customer_orders AS (
  SELECT customer_id, COUNT(*) AS order_count
  FROM sales.orders
  WHERE customer_id IS NOT NULL
    AND order_status NOT IN ('cancelled')
  GROUP BY customer_id
)
SELECT
  ROUND(
    100.0 * COUNT(*) FILTER (WHERE order_count >= 2)
    / NULLIF(COUNT(*), 0),
    2
  ) AS repeat_customer_rate_pct
FROM customer_orders;

-- 7. Top selling products last 30 days
SELECT
  oi.product_id,
  oi.product_name,
  SUM(oi.quantity) AS units_sold,
  SUM(oi.line_total) AS revenue
FROM sales.order_items oi
JOIN sales.orders o ON o.id = oi.order_id
WHERE o.placed_at >= now() - interval '30 days'
  AND o.order_status NOT IN ('cancelled')
GROUP BY oi.product_id, oi.product_name
ORDER BY units_sold DESC, revenue DESC
LIMIT 20;

-- 8. Top categories by revenue last 30 days
SELECT
  c.category_name,
  SUM(oi.line_total) AS revenue,
  SUM(oi.quantity) AS units_sold
FROM sales.order_items oi
JOIN catalog.products p ON p.id = oi.product_id
JOIN catalog.categories c ON c.id = p.category_id
JOIN sales.orders o ON o.id = oi.order_id
WHERE o.placed_at >= now() - interval '30 days'
  AND o.order_status NOT IN ('cancelled')
GROUP BY c.category_name
ORDER BY revenue DESC
LIMIT 20;

-- 9. District-wise order distribution
SELECT
  d.district_name_bn,
  COUNT(*) AS orders_count,
  SUM(o.grand_total) AS revenue
FROM sales.orders o
JOIN geo.addresses a ON a.id = o.shipping_address_id
JOIN geo.districts d ON d.id = a.district_id
GROUP BY d.district_name_bn
ORDER BY orders_count DESC;

-- 10. District-wise delivery success
SELECT
  d.district_name_bn,
  COUNT(*) AS shipments_count,
  SUM(CASE WHEN s.shipment_status = 'delivered' THEN 1 ELSE 0 END) AS delivered_count,
  ROUND(
    100.0 * SUM(CASE WHEN s.shipment_status = 'delivered' THEN 1 ELSE 0 END)
    / NULLIF(COUNT(*), 0),
    2
  ) AS success_rate_pct
FROM sales.shipments s
JOIN sales.orders o ON o.id = s.order_id
JOIN geo.addresses a ON a.id = o.shipping_address_id
JOIN geo.districts d ON d.id = a.district_id
GROUP BY d.district_name_bn
ORDER BY success_rate_pct DESC;

-- 11. COD vs prepaid performance
SELECT
  pm.provider,
  COUNT(DISTINCT o.id) AS orders_count,
  SUM(o.grand_total) AS revenue,
  ROUND(AVG(o.grand_total), 2) AS avg_order_value
FROM payment.transactions t
JOIN payment.methods pm ON pm.id = t.payment_method_id
JOIN sales.orders o ON o.id = t.order_id
GROUP BY pm.provider
ORDER BY revenue DESC;

-- 12. Abandoned carts in last 7 days
SELECT
  c.id AS cart_id,
  c.user_id,
  c.subtotal,
  c.last_activity_at,
  EXTRACT(EPOCH FROM (now() - c.last_activity_at))/60 AS minutes_idle
FROM cart.carts c
WHERE c.cart_status = 'abandoned'
  AND c.last_activity_at >= now() - interval '7 days'
ORDER BY c.last_activity_at DESC;

-- 13. Abandoned cart recovery rate
WITH abandoned AS (
  SELECT COUNT(*) AS total_abandoned
  FROM cart.abandoned_cart_events
  WHERE event_type = 'abandoned'
    AND created_at >= now() - interval '30 days'
),
recovered AS (
  SELECT COUNT(*) AS total_recovered
  FROM cart.abandoned_cart_events
  WHERE event_type = 'recovered'
    AND created_at >= now() - interval '30 days'
)
SELECT
  a.total_abandoned,
  r.total_recovered,
  ROUND(100.0 * r.total_recovered / NULLIF(a.total_abandoned, 0), 2) AS recovery_rate_pct
FROM abandoned a CROSS JOIN recovered r;

-- 14. Campaign ROI summary
SELECT
  c.campaign_name,
  c.channel,
  c.objective,
  c.budget,
  COUNT(r.id) FILTER (WHERE r.delivery_status = 'sent') AS sent_count,
  COUNT(r.id) FILTER (WHERE r.delivery_status = 'clicked') AS clicked_count,
  COUNT(r.id) FILTER (WHERE r.delivery_status = 'converted') AS converted_count,
  ROUND(
    100.0 * COUNT(r.id) FILTER (WHERE r.delivery_status = 'clicked')
    / NULLIF(COUNT(r.id) FILTER (WHERE r.delivery_status = 'sent'), 0),
    2
  ) AS ctr_pct,
  ROUND(
    100.0 * COUNT(r.id) FILTER (WHERE r.delivery_status = 'converted')
    / NULLIF(COUNT(r.id) FILTER (WHERE r.delivery_status = 'sent'), 0),
    2
  ) AS conversion_pct
FROM marketing.campaigns c
LEFT JOIN marketing.campaign_runs r ON r.campaign_id = c.id
GROUP BY c.id
ORDER BY c.created_at DESC;

-- 15. Coupon performance
SELECT
  c.coupon_code,
  c.discount_type,
  c.discount_value,
  COUNT(cr.id) AS redemption_count,
  COUNT(DISTINCT cr.customer_id) AS unique_customers,
  COUNT(DISTINCT cr.order_id) AS unique_orders
FROM marketing.coupons c
LEFT JOIN marketing.coupon_redemptions cr ON cr.coupon_id = c.id
GROUP BY c.id
ORDER BY redemption_count DESC;

-- 16. Low stock alert
SELECT
  w.warehouse_name,
  p.product_name,
  v.variant_title,
  s.available_qty,
  s.reorder_level
FROM inventory.stock_levels s
LEFT JOIN inventory.warehouses w ON w.id = s.warehouse_id
LEFT JOIN catalog.products p ON p.id = s.product_id
LEFT JOIN catalog.product_variants v ON v.id = s.variant_id
WHERE s.available_qty <= s.reorder_level
ORDER BY s.available_qty ASC;

-- 17. Warehouse stock snapshot
SELECT
  w.warehouse_name,
  COUNT(*) AS sku_count,
  SUM(s.on_hand_qty) AS total_units,
  SUM(s.available_qty) AS total_available_units,
  SUM(s.reserved_qty) AS total_reserved_units
FROM inventory.stock_levels s
JOIN inventory.warehouses w ON w.id = s.warehouse_id
GROUP BY w.warehouse_name
ORDER BY w.warehouse_name;

-- 18. Seller performance
SELECT
  st.store_name,
  COUNT(DISTINCT oi.order_id) AS orders_count,
  SUM(oi.quantity) AS units_sold,
  SUM(oi.line_total) AS revenue
FROM sales.order_items oi
JOIN marketplace.stores st ON st.id = oi.seller_store_id
JOIN sales.orders o ON o.id = oi.order_id
WHERE o.order_status NOT IN ('cancelled')
GROUP BY st.store_name
ORDER BY revenue DESC;

-- 19. Product views vs conversions
WITH views AS (
  SELECT product_id, COUNT(*) AS total_views
  FROM analytics.events
  WHERE event_name = 'product_view'
  GROUP BY product_id
),
orders AS (
  SELECT product_id, COUNT(DISTINCT order_id) AS total_orders
  FROM sales.order_items
  GROUP BY product_id
)
SELECT
  p.product_name,
  COALESCE(v.total_views, 0) AS total_views,
  COALESCE(o.total_orders, 0) AS total_orders,
  ROUND(100.0 * COALESCE(o.total_orders, 0) / NULLIF(COALESCE(v.total_views, 0), 0), 2) AS conversion_rate_pct
FROM catalog.products p
LEFT JOIN views v ON v.product_id = p.id
LEFT JOIN orders o ON o.product_id = p.id
ORDER BY total_views DESC
LIMIT 50;

-- 20. Search queries with no conversion
SELECT
  properties->>'query' AS search_query,
  COUNT(*) AS searches
FROM analytics.events
WHERE event_name = 'search_query'
  AND created_at >= now() - interval '30 days'
GROUP BY properties->>'query'
ORDER BY searches DESC
LIMIT 50;

-- 21. Customer cohort by first order month
WITH first_orders AS (
  SELECT customer_id, date_trunc('month', MIN(placed_at)) AS cohort_month
  FROM sales.orders
  WHERE customer_id IS NOT NULL
  GROUP BY customer_id
),
order_months AS (
  SELECT customer_id, date_trunc('month', placed_at) AS order_month
  FROM sales.orders
  WHERE customer_id IS NOT NULL
)
SELECT
  f.cohort_month,
  o.order_month,
  COUNT(DISTINCT o.customer_id) AS active_customers
FROM first_orders f
JOIN order_months o ON o.customer_id = f.customer_id
GROUP BY f.cohort_month, o.order_month
ORDER BY f.cohort_month, o.order_month;

-- 22. Pending support tickets
SELECT
  t.id,
  u.full_name,
  t.subject,
  t.priority,
  t.status,
  t.updated_at
FROM crm.customer_events ce
RIGHT JOIN crm.support_tickets t ON FALSE; -- placeholder if support_tickets schema added separately

-- NOTE:
-- Query 22 intentionally left as placeholder if support_tickets is introduced
-- in your final integrated schema. Replace with direct support ticket query.
