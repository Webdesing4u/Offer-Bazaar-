# WhatsApp Template Messaging Guide (BN)

## Goal
Rich WhatsApp template messages পাঠানো:
- Order confirmation
- Order shipped
- Delivery failed
- Abandoned cart
- Return/refund update

---

## 1. DB tables
Use:
- `marketing.whatsapp_templates`
- `marketing.message_logs`
- `marketing.notifications`

---

## 2. Template types you need first
1. `order_confirmation_bn`
2. `order_shipped_bn`
3. `delivery_failed_bn`
4. `abandoned_cart_bn`
5. `return_approved_bn`
6. `refund_completed_bn`

---

## 3. Rich card example
### Order Confirmation
Header: text
Body:
`আপনার অর্ডার {{1}} গ্রহণ করা হয়েছে। মোট মূল্য: {{2}}। ডেলিভারি এলাকা: {{3}}।`
Buttons:
- URL → অর্ডার দেখুন
- Quick Reply → কনফার্ম করুন

### Order Shipped
Body:
`আপনার অর্ডার {{1}} কুরিয়ারে পাঠানো হয়েছে। ট্র্যাকিং নম্বর: {{2}}।`
Buttons:
- URL → ট্র্যাক করুন

### Abandoned Cart
Body:
`আপনার কার্টে কিছু পণ্য রয়ে গেছে। এখনই অর্ডার সম্পন্ন করুন।`
Buttons:
- URL → কার্ট দেখুন
- Quick Reply → সহায়তা চাই

---

## 4. Recommended trigger events
- order placed
- COD pending confirmation
- shipment booked
- out for delivery
- delivery failed
- refund approved
- abandoned cart after X minutes

---

## 5. Logging strategy
Every send should write to `marketing.message_logs`:
- customer_id
- template_id
- provider_message_id
- payload
- response
- delivery_status
- sent_at / delivered_at / read_at

---

## 6. Future improvement
Add:
- campaign broadcast templates
- seller-side templates
- multilingual template versions (bn/en)
