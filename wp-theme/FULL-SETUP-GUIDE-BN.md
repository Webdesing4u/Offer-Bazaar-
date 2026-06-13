# Offer Bazaar BD থিম — Full Setup Guide (১ম থেকে শেষ পর্যন্ত)

এই গাইড ফলো করলে থিমটি **frontend + backend full functional** হবে এবং
Shop / Cart / Checkout / My Account / Homepage সব ঠিকমতো render করবে।

---

## ১. সার্ভার রিকোয়ারমেন্ট

- WordPress 6.x+
- PHP 7.4+ (recommended 8.1+)
- WooCommerce latest stable
- Elementor থাকলে চলবে, **কিন্তু Home / Cart / Checkout / My Account page Elementor দিয়ে build করা যাবে না**

---

## ২. থিম আপলোড ও একটিভ

### Option A — WP Admin থেকে
1. `Appearance → Themes → Add New → Upload Theme`
2. `offer-bazaar-bd.zip` আপলোড করুন
3. **Install Now** → **Activate**

### Option B — FTP/cPanel
1. `wp-content/themes/` ফোল্ডারে `offer-bazaar-bd` আপলোড করুন
2. `Appearance → Themes` এ গিয়ে **Activate** করুন

---

## ৩. বাধ্যতামূলক প্লাগইন

### WooCommerce
1. `Plugins → Add New`
2. WooCommerce install + activate করুন
3. Setup wizard run করুন

### Optional কিন্তু useful
- Elementor
- Checkout Field Editor (প্রয়োজন হলে)
- Variation Swatches (যদি variable product heavy হয়)

---

## ৪. Elementor conflict avoid করার নিয়ম

> সবচেয়ে বেশি সমস্যা এখানেই হয়।

### Home Page
- `Pages → Home` খুলুন
- যদি Elementor content থাকে → **সব remove করুন**
- Template = **Default Template**
- Page content ফাঁকা রাখুন
- Publish/Update করুন

### Checkout / Cart / My Account
এই page-গুলো Elementor দিয়ে বানাবেন না।

- `Pages → Checkout` → Template = **Default Template**
- `Pages → Cart` → Template = **Default Template**
- `Pages → My Account` → Template = **Default Template**
- Elementor content থাকলে মুছে দিন

থিম নিজে এই slug-গুলোর জন্য special template ব্যবহার করে:
- `page-checkout.php`
- `page-cart.php`
- `page-my-account.php`

---

## ৫. Reading Settings (Homepage set করা)

`Settings → Reading`

- **Your homepage displays** → `A static page`
- Homepage = `Home`
- Posts page = `Blog` (বা আলাদা page না থাকলে empty রাখতে পারেন)
- Save করুন

---

## ৬. WooCommerce Page Mapping

`WooCommerce → Settings → Advanced`

Set করুন:
- Cart page = `Cart`
- Checkout page = `Checkout`
- My account page = `My Account`
- Shop page = `Shop`

যদি page না থাকে:
- Cart page content = `[woocommerce_cart]`
- Checkout page content = `[woocommerce_checkout]`
- My Account page content = `[woocommerce_my_account]`

> তবে এই থিমে content empty থাকলেও slug match করলে page template shortcodes auto render করবে।

---

## ৭. Permalink Reset (খুব গুরুত্বপূর্ণ)

`Settings → Permalinks`

- কিছু না বদলিয়েও **Save Changes** চাপুন

এতে WooCommerce endpoint, product URL, checkout render issue অনেকটাই ঠিক হয়।

---

## ৮. Primary Menu Setup

`Appearance → Menus`

একটি menu বানান:
- Home
- Shop
- Orders / Track Order (optional)
- My Account
- Logout (custom link, optional)

Location দিন:
- **Primary Menu**

থিম fallback menu থাকলেও proper menu assign করলে header clean দেখাবে।

---

## ৯. Category Setup (Live site match করার জন্য)

`Products → Categories`

এই category slug গুলো ব্যবহার করুন, কারণ থিম icon mapping এই slug অনুযায়ী করে:

| Category Name | Slug |
|---|---|
| Filter & Faucet | `filter-faucet` |
| Kitchen Accessories | `kitchen-accessories` |
| Bathroom Gadgets | `bathroom-gadgets` |
| Grinder & Chopper | `grinder-chopper` |
| Home Appliance Gadget | `home-appliance-gadget` |
| Home Supplies | `home-supplies` |
| Beauty & Personal Care | `beauty-personal-care` |

### Category Thumbnail
প্রতিটি category-তে image set করুন।
থিম এখন category thumbnail থাকলে emoji-এর বদলে image দেখাবে।

---

## ১০. Product Setup

প্রোডাক্ট যোগ করার সময় নিশ্চিত করুন:

- Product title আছে
- Featured image আছে
- Regular price আছে
- Sale price থাকলে badge আসবে
- Category assigned আছে
- Stock status = In stock

### Variable Product
যদি product variable হয়, WooCommerce default variation selector render হবে।

### Quick Buy / Order Button
Simple product হলে:
- লাল button = Add to cart
- কালো button = `অর্ডার করুন`

কালো button cart empty করে সরাসরি checkout-এ নিয়ে যায় (`ob-quick-buy`)।

---

## ১১. Shipping Setup

### Auto setup
থিম safe mode-এ shipping setup helper রাখে।

### Manual recommended setup
`WooCommerce → Settings → Shipping`

Zone তৈরি করুন:

#### Zone 1 — Inside Dhaka
Locations:
- Dhaka
- Gazipur
- Narayanganj
- Savar

Methods:
- Flat rate = 60
- Free shipping (min amount = 2000)
- Local pickup (optional)

#### Zone 2 — Outside Dhaka
Locations:
- Bangladesh

Methods:
- Flat rate = 120
- Free shipping (min amount = 2000)

#### Zone 3 — Express Delivery
Locations:
- Bangladesh

Methods:
- Flat rate = 200

---

## ১২. Checkout Field Setup

এই থিম checkout-এ:
- পুরো নাম
- মোবাইল নম্বর
- ইমেইল (optional)
- জেলা
- সম্পূর্ণ ঠিকানা
- ডেলিভারি নোট

Area field removed.
District dropdown used.

### Important
জেলা field এখন **WooCommerce billing_state** ব্যবহার করে।
এতে shipping method inside/outside Dhaka live update করতে পারে।
যদি extra field আসে:
- `WooCommerce → Settings → Accounts & Privacy`
- অথবা third-party checkout field plugin disable করুন

---

## ১৩. Payment Setup

`WooCommerce → Settings → Payments`

Enable করুন:
- Cash on Delivery
- bKash (plugin থাকলে)
- Nagad (plugin থাকলে)

থিম CSS payment box style করে দেবে।

---

## ১৪. Homepage Sections — Customizer থেকে edit করবেন কীভাবে

`Appearance → Customize`

### Brand Colors
- Background color
- Add to cart red
- Border color
- Ink/text color

### Top Bar
- Phone number
- Left message
- Right message

### Hero Banner
- Badge text
- Heading
- Description
- Primary button text
- Primary button URL

### Flash Sale
- Enable/Disable
- Title
- Countdown hours

### Homepage Sections
- Categories section on/off
- Combo section on/off + title
- Super Discount section on/off + title
- New Arrivals section on/off + title
- Best Selling section on/off + title
- Coming Soon section on/off + title + description
- Features section on/off + title

### Shop Settings
- Products per row
- Products per page

### Footer
- About text
- Email
- Address
- Social URLs
- Copyright text

---

## ১৫. Theme File Structure (যা সার্ভারে থাকতেই হবে)

```text
offer-bazaar-bd/
├── style.css
├── functions.php
├── front-page.php
├── header.php
├── footer.php
├── index.php
├── page.php
├── page-cart.php
├── page-checkout.php
├── page-my-account.php
├── page-wishlist.php
├── woocommerce.php
├── sidebar.php
├── comments.php
├── theme.json
├── assets/
│   └── js/
│       ├── theme.js
│       └── customizer.js
├── inc/
│   ├── customizer.php
│   ├── template-parts.php
│   └── woocommerce-cart.php
└── woocommerce/
    └── content-product.php
```

---

## ১৬. WooCommerce Status → Template Warning ব্যাখ্যা

WooCommerce → Status → Templates পেইজে আপনি ৩ ধরনের warning দেখতে পারেন:

### A. `woocommerce.php has priority over archive-product.php`
এটা **error না**।
এর মানে আপনার theme root-এ `woocommerce.php` আছে, তাই WooCommerce archive
(shop/category/tag) page render করার সময় core `archive-product.php`-র আগে
এই wrapper template load হবে।

**এটা intentional** এবং এই theme-এ layout stable রাখার জন্যই রাখা হয়েছে।
এটা fix করার দরকার নেই, unless আপনি পুরো archive system আলাদা করতে চান।

### B. `Version header is missing` → `wp-content/themes/offer-bazaar-bd/woocommerce/content-product.php`
এটা theme-এর warning ছিল।
**এখন fix করা হয়েছে** — `@version 9.4.0` header যোগ করা হয়েছে।

### C. `Version header is missing` → plugin template
যেমন:
- `wp-content/plugins/pro-elements/.../mini-cart.php`
- `wp-content/plugins/wpc-product-quantity/.../quantity-input.php`

এগুলো **theme-এর সমস্যা না** — plugin override warning।
এই warning থাকলে theme break করবে না। তবে plugin update old হলে
WooCommerce compatibility issue হতে পারে।

**Recommendation:**
- Pro Elements / Elementor related plugin latest version use করুন
- WPC Product Quantity plugin update করুন
- যদি plugin conflict করে, plugin disable করে retest করুন

---

## ১৭. Problem Identification — current site compare summary

Live site compare করে main gap ছিল:

1. **Shop page crash**
   - কারণ: product card renderer unguarded ছিল
   - fix: try/catch + WP_Error guard

2. **Homepage sections partially missing**
   - কারণ: section query fail হলে পুরো page stop হচ্ছিল
   - fix: each section isolated render

3. **Checkout blank**
   - কারণ: Elementor/default page template conflict
   - fix: dedicated `page-checkout.php`

4. **My Account plain / mismatch**
   - কারণ: normal page.php render
   - fix: dedicated `page-my-account.php`

5. **Full width inconsistency**
   - কারণ: old theme/plugin CSS constraints + error page wrapper
   - fix: late CSS override + crash removal

6. **Category section live site-এর মতো image-based না**
   - fix: category thumbnail support added

7. **Homepage sections customizer থেকে editable না**
   - fix: new `Homepage Sections` controls added

---

## ১৭. যদি এখনও সমস্যা থাকে — এই checklist follow করুন

### A. Shop page blank / critical error
- `Products` এ অন্তত ৪-৫টা published product আছে?
- Product category আছে?
- Featured image আছে?
- `WooCommerce → Status → Logs` চেক করুন
- `wp-content/debug.log` check করুন

### B. Home page blank
- Home page content empty?
- Elementor content removed?
- `Settings → Reading` ঠিক আছে?
- `front-page.php` file server-এ আছে?

### C. Checkout page blank
- page slug কি `checkout`?
- `page-checkout.php` server-এ আছে?
- Checkout page content empty হলেও চলবে
- Permalink save করুন

### D. My Account page plain
- page slug `my-account`?
- `page-my-account.php` uploaded?
- WooCommerce account page mapping set?

### E. Customizer change reflect হচ্ছে না
- Cache clear করুন
- Autoptimize / LiteSpeed / cache plugin purge করুন
- Browser hard refresh (`Ctrl+Shift+R`)

---

## ১৮. Debug Mode চালু করুন (problem trace করতে)

`wp-config.php` এ:

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

তারপর issue reproduce করে `wp-content/debug.log` দেখুন।

---

## ১৯. Recommended Final Workflow

1. WooCommerce install
2. Theme activate
3. Home / Shop / Cart / Checkout / My Account pages create
4. Reading settings set
5. WooCommerce page mapping set
6. Permalink save
7. Category create + thumbnails add
8. Products publish
9. Shipping zones set
10. Payment methods enable
11. Customizer থেকে section titles / on-off set
12. Cache purge
13. Final testing on:
   - Home
   - Shop
   - Single product
   - Cart
   - Checkout
   - My Account
   - Mobile responsive

---

## ২০. Final note

এই থিমটি **Elementor-compatible** হলেও core commerce pages Elementor দিয়ে design না করাই best, কারণ:
- Shop archive
- Cart
- Checkout
- My Account

এই page-গুলোর জন্য থিম already dedicated template দেয়।

Home page Elementor দিয়ে করতে চাইলে পারবেন, কিন্তু তাতে থিমের coded homepage sections (Hero / Flash Sale / Combo / New / Best / Coming Soon) আর show করবে না। তাই best practice হলো **Home page content empty + front-page.php use করা**.
