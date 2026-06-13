# bKash Payment Initiation Flow Guide (BN)

## Goal
 শুধু webhook না, সম্পূর্ণ bKash payment create → redirect → execute → query → callback flow implement করা।

---

## 1. Required DB tables
Use:
- `payment.gateway_accounts`
- `payment.payment_intents`
- `payment.gateway_webhooks`
- `payment.transactions`
- `sales.orders`

---

## 2. Recommended flow
1. customer checkout-এ bKash select করে
2. backend creates `payment_intent`
3. bKash token API call
4. create payment API call
5. redirect URL frontend-এ return
6. customer bKash authorize করে
7. callback আসে
8. backend execute payment API call
9. transaction verified হলে:
   - `payment_intents.intent_status = executed`
   - `payment.transactions.payment_status = paid`
   - `sales.orders.payment_status = paid`
   - `sales.orders.order_status = confirmed`

---

## 3. Important endpoints
- `POST /api/v1/payments/bkash/initiate`
- `GET /api/v1/payments/bkash/callback`
- `POST /api/v1/payments/bkash/execute`
- `GET /api/v1/payments/:orderId/status`

---

## 4. `payment_intents` usage
### store fields
- order_id
- amount
- gateway_account_id
- provider_payment_id
- redirect_url
- payment_create_response
- execute_response
- query_response
- provider_trx_id
- callback_payload

---

## 5. Initiate response example
```json
{
  "success": true,
  "intentId": "uuid",
  "gateway": "bkash",
  "redirectUrl": "https://checkout.pay.bka.sh/...",
  "orderNumber": "OB-20260001"
}
```

---

## 6. Security notes
- never trust callback blindly
- after callback always call execute/query API to confirm
- log all provider responses
- use idempotency key on retries
- never mark order paid only by frontend redirect

---

## 7. Order state rules
### If payment succeeds
- payment_status = `paid`
- order_status = `confirmed`

### If payment create succeeds but customer exits
- intent_status = `pending_user_action`
- order_status may remain `pending`

### If execute fails
- intent_status = `failed`
- order_status = `pending`

---

## 8. UX recommendation
Frontend should show:
- “পেমেন্ট চালু হচ্ছে...” during initiation
- fallback retry button
- payment status page for success/failure/pending
