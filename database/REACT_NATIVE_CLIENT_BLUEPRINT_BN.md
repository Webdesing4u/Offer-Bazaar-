# React Native Mobile App Blueprint (BN)

## Goal
এই API backend-এর উপর mobile app (React Native / Expo) build করা।

---

## 1. Main app modules
### Customer app
- Auth
- Home
- Categories
- Product details
- Search
- Cart
- Checkout
- Orders / Tracking
- Wishlist
- Profile / Addresses
- Notifications

### Seller app (optional later)
- Seller dashboard
- Orders
- Inventory alerts
- Payout summary

---

## 2. Recommended stack
- React Native + Expo
- React Query / TanStack Query
- Zustand / Redux Toolkit
- React Navigation
- AsyncStorage / SecureStore
- Axios / fetch client

---

## 3. API client modules
### `api/auth.ts`
- login
- signup
- otp verify
- refresh token

### `api/catalog.ts`
- get home sections
- get categories
- get products
- get product detail
- search products

### `api/cart.ts`
- fetch cart
- add to cart
- update cart item
- remove cart item

### `api/orders.ts`
- checkout preview
- create order
- get order history
- track order

### `api/profile.ts`
- fetch profile
- fetch addresses
- create/update address

---

## 4. Recommended home screen blocks
- Hero banners
- Categories
- Flash sale
- Best selling
- New arrivals
- Recommended for you
- Recently viewed

---

## 5. Security
- store access token in SecureStore
- refresh token rotation
- device-aware logout
- use short-lived JWT

---

## 6. Push notifications
Use:
- Expo push or Firebase FCM
- map to `marketing.notifications`

Trigger examples:
- order confirmed
- out for delivery
- refund completed
- abandoned cart reminder
