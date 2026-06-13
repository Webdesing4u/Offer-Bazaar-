# 🛍️ Offer Bazaar BD — সম্পূর্ণ সেটআপ গাইড (বাংলা)

---

## ⚠️ গুরুত্বপূর্ণ: প্রথমে পড়ুন

এই থিমটি **WooCommerce** প্লাগইনের উপর নির্ভর করে। WooCommerce ছাড়া
হোমপেজ **blank** দেখাবে।

আপনার সাইটে যদি **Elementor** ব্যবহার হয়, তাহলে "Home" পেজটি
**Elementor দিয়ে edit করবেন না** — কারণ তাহলে থিমের নিজস্ব
Hero, Category Grid, Flash Sale ইত্যাদি সেকশন দেখাবে না।

---

## 📋 ধাপে ধাপে সেটআপ

### ধাপ ১: WooCommerce ইনস্টল করুন

1. **WP Admin → Plugins → Add New**
2. সার্চ করুন: `WooCommerce`
3. **Install Now** → **Activate**
4. Setup Wizard আসবে:
   - Country: **Bangladesh**
   - Currency: **BDT (৳)**
   - বাকি skip করতে পারেন

---

### ধাপ ২: থিম আপলোড ও একটিভ করুন

**যদি প্রথমবার ইনস্টল করছেন:**

1. `wp-theme` ফোল্ডারটি zip করুন → `offer-bazaar-bd.zip`
2. **WP Admin → Appearance → Themes → Add New → Upload Theme**
3. zip সিলেক্ট করুন → **Install Now** → **Activate**

**যদি আপডেট করছেন (আগের version ছিল):**

1. **Appearance → Themes** → অন্য থিম (যেমন Astra) **Activate** করুন
2. পুরোনো **Offer Bazaar BD** থিম **Delete** করুন
3. নতুন zip আপলোড করুন → **Activate**

---

### ধাপ ৩: Elementor থেকে Home পেজ মুক্ত করুন

> ⚠️ **এটা সবচেয়ে গুরুত্বপূর্ণ ধাপ!**

আপনার "Home" পেজটি যদি Elementor দিয়ে তৈরি হয়ে থাকে,
তাহলে থিমের coded সেকশন (Hero, Categories, Flash Sale) দেখাবে না।

**সমাধান:**

1. **Pages → All Pages** → **"Home"** পেজ Edit করুন
2. Page Editor এ ডানপাশে **Page Attributes** বা **Template** দেখুন
3. Template: **Default Template** সিলেক্ট করুন
4. পেজের **content সব মুছে ফেলুন** (খালি রাখুন)
5. **Update / Publish** করুন

**অথবা নতুন Home পেজ তৈরি করুন:**

1. **Pages → Add New**
2. Title: `Home`
3. Content: **একদম খালি রাখুন**
4. Template: **Default Template**
5. **Publish**

---

### ধাপ ৪: Homepage সেট করুন

**WP Admin → Settings → Reading:**

- ✅ **A static page** সিলেক্ট করুন
- **Homepage:** `Home` (নতুন তৈরি করা পেজ)
- **Posts page:** `Blog` বা `Shop`
- **Save Changes**

---

### ধাপ ৫: WooCommerce Pages তৈরি/সেট করুন

**WooCommerce → Settings → Advanced → Page Setup:**

| Page | সেটিং |
|------|-------|
| Shop page | `Shop` |
| Cart page | `Cart` |
| Checkout page | `Checkout` |
| My Account page | `My Account` |

> WooCommerce সাধারণত এই পেজগুলো automatically তৈরি করে।
> যদি না থাকে, নতুন পেজ তৈরি করে সিলেক্ট করুন।

---

### ধাপ ৬: Product Category তৈরি করুন

**Products → Categories → Add New**

নিচের Category এবং Slug ব্যবহার করুন (Icon matching এর জন্য):

| Category Name | Slug | Icon |
|---------------|------|------|
| Filter & Faucet | `filter-faucet` | 🚰 |
| Kitchen Accessories | `kitchen-accessories` | 🍳 |
| Bathroom Gadgets | `bathroom-gadgets` | 🛁 |
| Grinder & Chopper | `grinder-chopper` | 🔪 |
| Home Appliance Gadget | `home-appliance-gadget` | 🏠 |
| Home Supplies | `home-supplies` | 📦 |
| Beauty & Personal Care | `beauty-personal-care` | 💆 |

---

### ধাপ ৭: কিছু Product যোগ করুন

**Products → Add New:**

1. **Product name:** যেমন "6-Layer Water Filter"
2. **Regular price:** 1120
3. **Sale price:** 250
4. **Product category:** `Filter & Faucet` সিলেক্ট করুন
5. **Product image** আপলোড করুন
6. **Publish**

> কমপক্ষে **৪-৮টি পণ্য** যোগ করুন — তাহলে homepage এর
> সব সেকশন (Flash Sale, New Arrivals, Best Selling) সুন্দরভাবে দেখাবে।

---

### ধাপ ৮: Shipping Zone সেটআপ করুন

থিম activate হলে **স্বয়ংক্রিয়ভাবে** shipping zone তৈরি হয়।

তবে ম্যানুয়ালি চেক করতে:
**WooCommerce → Settings → Shipping → Shipping Zones**

| Zone Name | Location | Method | মূল্য |
|-----------|----------|--------|------|
| Inside Dhaka | Dhaka, Gazipur, Narayanganj, Savar | Flat Rate | ৳60 |
| Outside Dhaka | Bangladesh (rest) | Flat Rate | ৳120 |
| Express | Bangladesh | Flat Rate | ৳200 |

**Free Shipping Setup:**
- **WooCommerce → Settings → Shipping → Zone → Edit → Free Shipping**
- Requires: **Minimum order amount**
- Minimum: **2000**

---

### ধাপ ৯: Payment Method সেটআপ করুন

**WooCommerce → Settings → Payments:**

| Method | Status | সেটিং |
|--------|--------|-------|
| Cash on Delivery | ✅ Enable | Title: "ক্যাশ অন ডেলিভারি" |
| bKash | ✅ Enable | (প্লাগইন দরকার) |
| Nagad | ✅ Enable | (প্লাগইন দরকার) |

> **Cash on Delivery** enable করতে:
> WooCommerce → Settings → Payments → Cash on delivery → Enable

---

### ধাপ ১০: Permalink ঠিক করুন

**Settings → Permalinks:**
- Common Settings: **Post name** ✅
- **Save Changes**

---

### ধাপ ১১: Customizer এ Theme কনফিগার করুন

**Appearance → Customize:**

| Section | কী কী পরিবর্তন করা যায় |
|---------|------------------------|
| Brand Colors | Background, Button, Border, Text রং |
| Top Bar | ফোন নম্বর, বাম ও ডান মেসেজ |
| Hero Banner | Badge, Heading, Description, Button |
| Flash Sale | Enable/Disable, Title, Countdown hours |
| Shop Settings | Products per row, per page |
| Footer | About text, Email, Address, Social links |

---

### ধাপ ১২: Homepage চেক করুন

আপনার সাইট visit করুন: `https://offerbazaarbd.shop/`

**যা দেখতে পাবেন:**

✅ Top Bar (সবুজ)
✅ Sticky Header + Search + Cart
✅ Hero Banner (সবুজ gradient)
✅ Trust Strip (Free Delivery, Secure Payment...)
✅ Category Grid (7টি)
✅ Flash Sale (Countdown সহ)
✅ Product Sections (Discount, New, Best Selling)
✅ Coming Soon
✅ Features (Why Choose Us)
✅ Footer (নিউজলেটার, কলাম, সোশ্যাল)

---

## 🔧 সাধারণ সমস্যা ও সমাধান

### সমস্যা ১: Homepage blank / খালি দেখায়

**কারণ:**
- WooCommerce inactive
- "Home" পেজ Elementor দিয়ে তৈরি (থিমের template override করছে)
- Homepage Static Page সেট করা হয়নি

**সমাধান:**
1. WooCommerce active আছে কি চেক করুন (Plugins)
2. "Home" পেজের Template → **Default Template** করুন
3. Settings → Reading → Static Page → "Home" সিলেক্ট করুন

### সমস্যা ২: পেজ full wide হচ্ছে না

**কারণ:**
- Elementor বা অন্য page builder container restrict করছে

**সমাধান:**
1. Appearance → Customize → Additional CSS এ যোগ করুন:

```css
body, #page, .site, .site-content, .ast-container, .entry-content {
  max-width: 100% !important;
  width: 100% !important;
  padding: 0 !important;
}
```

2. যদি Elementor ব্যবহার করেন: Settings → Style → Content Width: **1400px**

### সমস্যা ৩: "অর্ডার করুন" বাটনের text সাদা দেখায় না

**সমাধান:** Appearance → Customize → Additional CSS:

```css
.ob-order-btn, a.ob-order-btn, button.ob-order-btn {
  color: #ffffff !important;
  background: #000000 !important;
}
```

### সমস্যা ৪: Checkout কাজ করে না

**চেক করুন:**
1. WooCommerce → Settings → Advanced → Checkout page সেট আছে কি?
2. Checkout পেজে শর্টকোড আছে কি: `[woocommerce_checkout]`
3. Cart পেজে শর্টকোড আছে কি: `[woocommerce_cart]`

### সমস্যা ৫: Theme "Failed to load" / "Paused" দেখায়

**সমাধান:**
1. থিম Delete করুন
2. নতুন করে zip আপলোড করুন
3. Activate করুন

### সমস্যা ৬: Products দেখায় না

**চেক করুন:**
1. Products → All Products এ পণ্য আছে কি?
2. পণ্যগুলো **Published** স্ট্যাটাসে আছে কি?
3. পণ্যে **Regular Price** সেট করা আছে কি?

---

## 📁 থিমের ফাইল স্ট্রাকচার

```
offer-bazaar-bd/
├── style.css              ← মূল CSS (সব স্টাইল)
├── functions.php          ← PHP ফাংশন + WooCommerce hooks
├── front-page.php         ← হোমপেজ (Hero, Categories, Flash Sale...)
├── header.php             ← হেডার + ন্যাভিগেশন
├── footer.php             ← ফুটার
├── index.php              ← ব্লগ/আর্কাইভ
├── page.php               ← সাধারণ পেজ
├── single.php             ← একটি পোস্ট
├── sidebar.php            ← সাইডবার
├── comments.php           ← কমেন্ট
├── page-wishlist.php      ← উইশলিস্ট পেজ
├── woocommerce.php        ← WooCommerce wrapper
├── theme.json             ← Block Editor সেটিংস
├── woocommerce/
│   └── content-product.php ← প্রোডাক্ট কার্ড ডিজাইন
├── inc/
│   ├── customizer.php     ← Customizer অপশন
│   ├── template-parts.php ← Hero, Categories, Flash Sale, Cards
│   └── woocommerce-cart.php ← Cart drawer
└── assets/js/
    ├── theme.js           ← AJAX cart, wishlist, search, countdown
    └── customizer.js      ← Live color preview
```

---

## 🎨 কালার পরিবর্তন করতে চাইলে

**Appearance → Customize → Brand Colors:**

| অপশন | Default | বর্ণনা |
|------|---------|--------|
| Background | `#e8f5e9` | হালকা সবুজ ব্যাকগ্রাউন্ড |
| Add to Cart | `#dc2626` | লাল বাটন |
| Card Border | `#d4a373` | কমলা বর্ডার |
| Text | `#111827` | কালো টেক্সট |

---

## 💡 টিপস

1. **পণ্যে Featured চিহ্নিত করুন** → Hero banner এ দেখাবে
2. **Sale price দিন** → "Sale!" badge দেখাবে
3. **কমপক্ষে ৮টি পণ্য** যোগ করুন → সব সেকশন ভালোভাবে দেখাবে
4. **Category image** যোগ করলে Category Grid এ ছবি দেখাবে
5. **Menu তৈরি করুন**: Appearance → Menus → `Primary Menu` location এ assign করুন

---

## 📞 সাহায্য দরকার?

যদি কোনো সমস্যা হয়:
1. **WP_DEBUG চালু করুন**: `wp-config.php` ফাইলে `define('WP_DEBUG', true);`
2. Error log চেক করুন: `wp-content/debug.log`
3. সমস্যার screenshot সহ জানান

---

*Offer Bazaar BD — For Your Happiness* 🛍️
