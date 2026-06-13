# Neon API Blueprint (বাংলা)

এই blueprint অনুযায়ী আপনি আপনার marketplace + retail commerce backend-এর API layer design করতে পারবেন।

---

## 1. Recommended backend stack

### Node.js option
- NestJS / Fastify
- Neon Serverless Driver (`@neondatabase/serverless`)
- Zod / Joi validation
- BullMQ / Upstash / QStash for async jobs

### Laravel option
- Laravel 11+
- PostgreSQL driver
- Queue: Redis / database queue
- Sanctum / Passport / custom auth

---

## 2. Core API domains

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/request-otp`
- `POST /api/v1/auth/verify-otp`
- `POST /api/v1/auth/forgot-password`
- `POST /api/v1/auth/reset-password`

### Customer
- `GET /api/v1/me`
- `PATCH /api/v1/me`
- `GET /api/v1/me/addresses`
- `POST /api/v1/me/addresses`
- `PATCH /api/v1/me/addresses/:id`
- `DELETE /api/v1/me/addresses/:id`
- `GET /api/v1/me/orders`
- `GET /api/v1/me/wishlist`

### Catalog
- `GET /api/v1/categories`
- `GET /api/v1/brands`
- `GET /api/v1/products`
- `GET /api/v1/products/:slug`
- `GET /api/v1/products/:id/related`
- `GET /api/v1/products/search?q=`
- `GET /api/v1/products/recommendations`

### Cart
- `GET /api/v1/cart`
- `POST /api/v1/cart/items`
- `PATCH /api/v1/cart/items/:id`
- `DELETE /api/v1/cart/items/:id`
- `POST /api/v1/cart/apply-coupon`

### Checkout / Orders
- `POST /api/v1/checkout/preview`
- `POST /api/v1/orders`
- `GET /api/v1/orders/:orderNumber`
- `POST /api/v1/orders/:id/cancel`
- `POST /api/v1/orders/:id/confirm-cod`

### Payments
- `POST /api/v1/payments/initiate`
- `POST /api/v1/payments/webhook/bkash`
- `POST /api/v1/payments/webhook/nagad`
- `POST /api/v1/payments/webhook/rocket`
- `GET /api/v1/payments/:orderId/status`

### Returns / Support
- `POST /api/v1/returns`
- `GET /api/v1/returns/:id`
- `POST /api/v1/support/tickets`
- `GET /api/v1/support/tickets`

### Seller panel
- `GET /api/v1/seller/dashboard`
- `GET /api/v1/seller/products`
- `POST /api/v1/seller/products`
- `PATCH /api/v1/seller/products/:id`
- `GET /api/v1/seller/orders`
- `GET /api/v1/seller/inventory`

### Admin panel
- `GET /api/v1/admin/dashboard`
- `GET /api/v1/admin/orders`
- `GET /api/v1/admin/customers`
- `GET /api/v1/admin/sellers`
- `GET /api/v1/admin/analytics/kpis`
- `GET /api/v1/admin/research/competitors`
- `POST /api/v1/admin/campaigns`

---

## 3. Example: Checkout Preview API

### Request
`POST /api/v1/checkout/preview`

```json
{
  "addressId": "uuid",
  "shippingMethodCode": "inside_dhaka",
  "couponCode": "SAVE10"
}
```

### What backend does
1. fetch cart items
2. calculate subtotal
3. calculate shipping fee by district + method
4. apply coupon
5. return final totals

### Response
```json
{
  "subtotal": 1250,
  "discountTotal": 100,
  "shippingTotal": 70,
  "taxTotal": 0,
  "grandTotal": 1220,
  "freeShippingEligible": false,
  "shippingZone": "inside_dhaka"
}
```

---

## 4. Example: Order Create API

### Request
`POST /api/v1/orders`

```json
{
  "billingAddressId": "uuid",
  "shippingAddressId": "uuid",
  "shippingMethodCode": "outside_dhaka",
  "paymentMethodCode": "cod",
  "customerNote": "Call before delivery"
}
```

### Backend flow
1. validate cart not empty
2. validate stock
3. reserve stock
4. compute totals again
5. create order + order_items
6. create payment transaction row
7. if COD → order_status pending/confirmed logic
8. enqueue notifications

---

## 5. Example: Add to Cart API

### Request
`POST /api/v1/cart/items`
```json
{
  "productId": "uuid",
  "variantId": "uuid",
  "quantity": 2
}
```

### Response
```json
{
  "cartId": "uuid",
  "itemsCount": 3,
  "subtotal": 470,
  "grandTotal": 470
}
```

---

## 6. Example: Admin Dashboard API

### `GET /api/v1/admin/dashboard`
Should return:
- orders today
- sales today
- pending confirmation
- pending payment
- low stock items
- RTO rate
- top sellers
- top products
- top categories
- campaign performance summary

---

## 7. Authentication model

### Recommendation
Use JWT/session tokens + Neon Auth style session persistence.

### Session context for RLS
Every request should set:
- `app.user_id`
- `app.user_type`
- `app.store_id` (if seller)

Then SQL/RLS will enforce isolation automatically.

---

## 8. Webhook design

### Payment webhooks
- bKash
- Nagad
- Rocket
- SSLCommerz

### Courier webhooks
- Pathao
- Steadfast
- RedX

### Event handling
Webhook handler should:
1. verify signature
2. log raw payload
3. update order/shipment/payment status
4. create notification event
5. write audit log

---

## 9. AI / pgvector ideas

### Product recommendation
- embed title + description
- similar product search

### FAQ chatbot
- embed FAQ entries
- semantic retrieval

### Competitor matching
- match external competitor products with internal catalog

### Customer intent scoring
- search queries + viewed products + add-to-cart events

---

## 10. Queue / async jobs

Recommended jobs:
- send order confirmation
- abandoned cart reminder
- payment reconciliation
- stock sync
- seller payout generation
- campaign dispatch
- competitor scraping
- product embedding generation
- KPI materialization

---

## 11. Recommended environment variables

```env
DATABASE_URL=
DIRECT_DATABASE_URL=
NEON_API_KEY=
JWT_SECRET=
BKASH_API_KEY=
BKASH_API_SECRET=
NAGAD_API_KEY=
ROCKET_API_KEY=
WHATSAPP_API_KEY=
SMS_API_KEY=
REDIS_URL=
S3_BUCKET=
S3_ACCESS_KEY=
S3_SECRET_KEY=
GOOGLE_MAPS_API_KEY=
OPENAI_API_KEY=
```

---

## 12. Suggested next deliverables

আমি next step-এ চাইলে create করতে পারি:

1. `neon_service_queries.sql` → insert/update transactional procedures
2. `nest_api_modules_plan.md` → NestJS module structure
3. `laravel_module_structure.md` → Laravel module architecture
4. `admin_panel_information_architecture.md`
5. `customer_automation_flow.md`
