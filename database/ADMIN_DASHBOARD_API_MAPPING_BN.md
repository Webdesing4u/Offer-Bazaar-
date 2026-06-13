# Admin React Dashboard API Mapping (BN)

## Goal
বর্তমান mock-data dashboard-কে real API data-এর সাথে connect করার mapping।

---

## 1. Dashboard widgets → API

### KPI Cards
- Orders Today → `GET /api/v1/admin/dashboard/orders-today`
- Gross Sales Today → `GET /api/v1/admin/dashboard/gross-sales-today`
- Pending Confirmation → `GET /api/v1/admin/dashboard/pending-confirmation`
- RTO This Week → `GET /api/v1/admin/dashboard/rto-summary`
- AOV → `GET /api/v1/admin/dashboard/aov`

### Charts
- Daily Sales Trend → `GET /api/v1/admin/analytics/sales-trend?range=30d`
- Orders by Status → `GET /api/v1/admin/analytics/order-status-breakdown`
- Payment Methods Breakdown → `GET /api/v1/admin/analytics/payment-breakdown`
- District Delivery Success → `GET /api/v1/admin/analytics/district-delivery-performance`

### Tables
- Top Products → `GET /api/v1/admin/reports/top-products`
- Low Stock → `GET /api/v1/admin/inventory/low-stock`
- Fraud Customers → `GET /api/v1/admin/customers/fraud-risk`
- Abandoned Carts → `GET /api/v1/admin/marketing/abandoned-carts`
- Seller Performance → `GET /api/v1/admin/sellers/leaderboard`

---

## 2. Recommended frontend state groups
- auth
- dashboard
- orders
- products
- inventory
- customers
- sellers
- marketing
- analytics
- research

---

## 3. Query keys (React Query)
Examples:
- `['dashboard', 'kpis']`
- `['orders', filters]`
- `['products', filters]`
- `['inventory', 'low-stock']`
- `['customers', 'fraud']`
- `['analytics', 'sales-trend', range]`

---

## 4. Important admin pages
1. Dashboard
2. Orders
3. Products
4. Inventory
5. Customers
6. Sellers
7. Campaigns
8. Analytics
9. Research
10. Settings
