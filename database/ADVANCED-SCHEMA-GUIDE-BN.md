# Advanced Shop Database Schema Guide (বাংলা)

এই guide-এ `advanced_shop_schema.sql` ফাইলের structure, ব্যবহার, এবং implementation guideline দেওয়া হলো।

---

## 1. এই schema কেন useful?

এই schema generic WooCommerce default table-এর চেয়ে বেশি advanced কারণ এতে আছে:

- Customer profile + auth token
- Bangladesh district-aware address system
- Product + category + brand + tag
- Attributes + variants
- Warehouse + inventory + stock movement
- Cart + wishlist
- Coupon + redemption
- Order + order items + shipping method
- Payment + refunds
- Reviews + support tickets
- Purchase order + supplier
- Analytics + audit log

অর্থাৎ এটা **mid-size / scale-ready e-commerce** architecture।

---

## 2. Database overview

### Core modules
1. **Users**
2. **Location / Addresses**
3. **Catalog**
4. **Inventory**
5. **Cart / Wishlist**
6. **Orders / Shipping / Payments**
7. **Returns / Reviews / Support**
8. **Purchase / Supply chain**
9. **Analytics / Audit**

---

## 3. প্রধান table গুলো কী কাজ করবে

### `users`
সব ধরনের user:
- admin
- manager
- staff
- customer
- vendor

### `customer_profiles`
customer-এর extra info:
- loyalty points
- lifetime value
- marketing opt-in

### `addresses`
customer shipping/billing address store করবে
- country
- district
- address_line_1
- default shipping/billing flag

### `categories`
parent-child category tree support করে

### `products`
main product table
- simple / variable / bundle / digital
- regular price / sale price
- stock status
- is_featured / is_new_arrival / is_super_discount

### `product_variants`
product variation store করবে
- SKU
- price
- stock

### `attributes` / `attribute_values`
যেমন:
- color
- size
- pack

### `inventory`
warehouse-wise stock

### `stock_movements`
stock কেন কমল/বাড়ল তার পূর্ণ history

### `carts` / `cart_items`
active, abandoned, converted cart tracking

### `wishlists` / `wishlist_items`
favorites / saved products

### `orders`
master order table

### `order_items`
প্রতিটি order-এর line items

### `shipping_methods`
Bangladesh specific shipping:
- inside_dhaka
- outside_dhaka
- express

### `payments`
COD / bKash / Nagad / Rocket / SSLCommerz transactions

### `refunds`
refund request/process

### `product_reviews`
review + rating

### `return_requests`
returned/cancelled items flow

### `purchase_orders`
supplier থেকে purchase tracking

### `audit_logs`
কোন user কোন data change করেছে

---

## 4. Bangladesh-specific parts

Schema-তে Bangladesh-এর জন্য important customization already আছে:

### `districts`
- জেলা table
- shipping_zone field

### `shipping_methods`
default seed:
- Inside Dhaka = 70 BDT
- Outside Dhaka = 100 BDT
- Express = 150 BDT
- Free shipping min order = 1500 BDT

### `payment_methods`
default seed:
- COD
- bKash
- Nagad
- Rocket

---

## 5. WooCommerce/WordPress এর সাথে কীভাবে use করবেন

এই schema **WooCommerce replace** করার জন্য না, বরং ৩ভাবে use করা যায়:

### Option A — Separate ERP / Admin DB
WordPress frontend থাকবে, এই schema backend ERP হিসাবে কাজ করবে.

Use case:
- stock sync
- supplier management
- warehouse management
- analytics

### Option B — Custom Headless / API-based ecommerce
এই schema directly Laravel / Node / Nest / Django backend এ use করতে পারবেন.

### Option C — WooCommerce hybrid
WooCommerce main order রাখবে, কিন্তু advanced reporting / inventory / supplier এই schema-তে থাকবে.

---

## 6. Recommended architecture

### Best practice for your shop

#### Frontend
- WordPress + WooCommerce + custom theme

#### Backend business layer
- Separate custom app (Laravel/NestJS)
- This schema in separate database

#### Sync logic
- WP product → `products`
- Woo order → `orders`
- payment gateway webhook → `payments`
- stock update → `inventory`, `stock_movements`

---

## 7. Important relationships

### Product flow
`categories -> products -> product_variants -> inventory`

### Order flow
`users -> carts -> cart_items -> orders -> order_items -> payments`

### Shipping flow
`users -> addresses -> districts -> shipping_methods -> orders`

### Purchase flow
`suppliers -> purchase_orders -> purchase_order_items -> stock_movements`

---

## 8. Example real-world usage

### Example: variable product
Product: Wall Mounted Double Layer Soap Holder
Attributes:
- Color = Blue, White, Pest
- Quantity pack = 1 pc, 2 pcs, 3 pcs

Store as:
- `products` → main product
- `attributes` → color, pack
- `attribute_values` → Blue, White, 1pc, 2pc
- `product_variants` → each variant SKU
- `variant_attribute_values` → mapping

### Example: checkout
Customer selects:
- district = Chattogram
- shipping = outside_dhaka
- payment = COD

Store as:
- `addresses`
- `orders`
- `order_items`
- `payments`
- `stock_movements`

---

## 9. Missing things you may add later

Depending on business growth, future tables could be:

- `affiliate_commissions`
- `vendor_payouts`
- `flash_sale_rules`
- `bundle_rules`
- `seo_meta`
- `email_templates`
- `sms_logs`
- `webhooks`
- `api_clients`
- `gift_cards`
- `subscription_orders`

---

## 10. How to run

### Step 1
Open phpMyAdmin / MySQL client / Adminer

### Step 2
Run:
- `database/advanced_shop_schema.sql`

### Step 3
Verify tables created

### Step 4
Insert sample categories/products

---

## 11. Suggested implementation order

1. users
2. addresses + districts
3. categories + brands + products
4. variants + attributes
5. inventory + stock movements
6. cart + wishlist
7. orders + order_items
8. payments + shipping
9. reviews + returns + support
10. analytics + audit

---

## 12. Recommended indexes / performance notes

Already included in schema:
- unique email / phone / sku / slug
- category / status / visibility indexes
- order status / payment status indexes
- inventory warehouse/product indexes
- audit entity composite index

If scale grows:
- partition `audit_logs`
- archive `product_views`
- separate read replica for analytics

---

## 13. Security recommendations

- Never store plain passwords → only `password_hash`
- Tokens store as `token_hash`
- Use prepared statements
- Add row-level access in app layer
- Encrypt payment webhook payload if needed
- Limit staff role permissions by API/backend layer

---

## 14. Final recommendation for your shop

আপনার shop-এর জন্য best হবে:

### যদি WordPress/WooCommerce রাখতে চান:
Use this schema as **advanced back-office database**

### যদি future custom app বানাতে চান:
Use this schema as **main ecommerce database**

---

## 15. Files created

- `database/advanced_shop_schema.sql`
- `database/ADVANCED-SCHEMA-GUIDE-BN.md`

এই দুইটা file follow করলে আপনি আপনার shop-এর জন্য advanced database foundation ready করতে পারবেন।
