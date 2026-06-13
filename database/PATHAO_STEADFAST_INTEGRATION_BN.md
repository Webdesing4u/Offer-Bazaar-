# Pathao / Steadfast Outbound Shipping Integration Guide (BN)

## Goal
Order confirm হওয়ার পর courier booking automatic করা, tracking webhook receive করা, এবং order/shipment status sync রাখা।

---

## 1. Required DB tables
Use:
- `integration.courier_providers`
- `integration.shipping_service_zones`
- `integration.shipment_booking_requests`
- `integration.shipment_tracking_webhooks`
- `sales.shipments`
- `sales.orders`

---

## 2. Flow
1. order `confirmed` হলে background job queue হবে
2. district + shipping method দেখে provider নির্বাচন
3. provider payload তৈরি
4. API call → booking
5. response save in `integration.shipment_booking_requests`
6. shipment table update:
   - tracking number
   - courier name
   - shipment_status = `picked` / `pending`
7. webhook এ `in_transit` / `delivered` / `failed` / `rto` আপডেট

---

## 3. Provider selection logic
Example:
- Dhaka city orders → Pathao same day / express
- Outside Dhaka → Steadfast standard
- Fallback based on SLA / COD availability / district coverage

---

## 4. Pathao booking payload example
```json
{
  "store_id": 12345,
  "merchant_order_id": "OB-20260001",
  "recipient_name": "Rahim Uddin",
  "recipient_phone": "01700000002",
  "recipient_address": "House 12, Road 5, Mirpur, Dhaka",
  "recipient_city": "Dhaka",
  "recipient_zone": "Mirpur",
  "delivery_type": 48,
  "item_type": 2,
  "special_instruction": "Call before delivery",
  "item_quantity": 2,
  "item_weight": 0.5,
  "amount_to_collect": 540
}
```

---

## 5. Steadfast booking payload example
```json
{
  "invoice": "OB-20260001",
  "recipient_name": "Rahim Uddin",
  "recipient_phone": "01700000002",
  "recipient_address": "House 12, Road 5, Mirpur, Dhaka",
  "cod_amount": 540,
  "note": "Call before delivery"
}
```

---

## 6. Internal normalized shipment statuses
Map provider statuses into:
- `pending`
- `picked`
- `in_transit`
- `out_for_delivery`
- `delivered`
- `failed`
- `rto`

---

## 7. Recommended API endpoints
- `POST /api/v1/integrations/shipping/book/:orderId`
- `POST /api/v1/integrations/shipping/webhook/pathao`
- `POST /api/v1/integrations/shipping/webhook/steadfast`
- `GET /api/v1/orders/:orderNumber/tracking`

---

## 8. Important notes
- retry failed booking with exponential backoff
- persist raw provider payload/response
- validate webhook signature if provider supports it
- write audit logs on every status transition
