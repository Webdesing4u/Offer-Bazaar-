# Offer Bazaar BD — WordPress / WooCommerce Theme

A fully functional, conversion-optimized WooCommerce theme built from the
**Option A** design. It keeps the **rose / pink / orange** brand colours of
`offerbazaarbd.shop` and includes **every feature** from the design preview.

---

## ✨ Features (nothing left out)

| Feature | Status |
|---|---|
| Sticky header with brand logo | ✅ |
| Top bar (phone, free delivery, 100% original) | ✅ |
| **Live AJAX product search** with image suggestions | ✅ |
| Mega category navigation + mobile menu | ✅ |
| Hero banner + 2 featured side cards + trust strip | ✅ |
| Category grid (auto-pulled from WooCommerce categories, with emoji icons) | ✅ |
| **Flash Sale section** with live countdown timer | ✅ |
| New / Featured products section | ✅ |
| "Why Choose Us" feature cards | ✅ |
| Product cards with discount %, HOT badge, rating stars | ✅ |
| **Wishlist** (heart) — cookie for guests, user-meta for members | ✅ |
| **Quick View** modal (AJAX) | ✅ |
| **AJAX Add to Cart** + slide-out cart drawer | ✅ |
| Cart quantity update / remove (AJAX) | ✅ |
| **“অর্ডার করুন” Bengali quick-buy** → straight to checkout | ✅ |
| Shop sidebar with category + price filters & promo card | ✅ |
| Full WooCommerce styling (single product, cart, checkout, account) | ✅ |
| Footer: features strip, newsletter, columns, social, bottom bar | ✅ |
| Toast notifications | ✅ |
| **Customizer** — colours, top bar, hero, flash sale, shop, footer | ✅ |
| `theme.json` for block editor brand palette | ✅ |
| Fully responsive (mobile / tablet / desktop) | ✅ |
| Translation-ready (`offerbazaarbd` text domain, Bengali font support) | ✅ |

---

## 📦 Installation

1. **Zip the theme folder**
   - Compress the `wp-theme` folder so you get `offer-bazaar-bd.zip`
     (the zip should contain `style.css`, `functions.php`, etc. at its root).

2. **Upload to WordPress**
   - `WP Admin → Appearance → Themes → Add New → Upload Theme`
   - Choose the zip, click **Install Now**, then **Activate**.

3. **Install required plugin**
   - Install & activate **WooCommerce** (`Plugins → Add New → search “WooCommerce”`).
   - Run the WooCommerce setup wizard (currency: **BDT ৳**, country: **Bangladesh**).

4. **Set the homepage**
   - `Settings → Reading → Your homepage displays → A static page`
   - Create a blank page called **Home** and select it
     (the theme’s `front-page.php` auto-renders the full design).

5. **Create product categories** (so the grid + icons appear)
   Use these exact slugs to get the matching emoji icons:
   | Category | Slug | Icon |
   |---|---|---|
   | Filter & Faucet | `filter-faucet` | 🚰 |
   | Kitchen Accessories | `kitchen-accessories` | 🍳 |
   | Bathroom Gadgets | `bathroom-gadgets` | 🛁 |
   | Grinder & Chopper | `grinder-chopper` | 🔪 |
   | Home Appliance Gadget | `home-appliance-gadget` | 🏠 |
   | Home Supplies | `home-supplies` | 📦 |
   | Beauty & Personal Care | `beauty-personal-care` | 💆 |

6. **Add products** with a regular + sale price to show discount badges.

7. **(Optional) Wishlist page**
   - Create a page named **Wishlist** and assign the
     `Template Name: Wishlist` template, or simply create a page with
     slug `wishlist`. The header heart icon links here.

---

## 🎨 Customizing colours & content

`Appearance → Customize`:

- **Brand Colors** — Rose / Pink / Orange / Ink (live preview, gradients auto-update).
- **Top Bar** — phone number & messages.
- **Hero Banner** — badge, heading, description, button + URL.
- **Flash Sale** — enable/disable, title, countdown hours.
- **Shop Settings** — products per row & per page.
- **Footer** — about text, email, address, social links, copyright.

Your brand defaults are already pre-loaded, so it looks correct on first activation.

---

## 🗂 File structure

```
wp-theme/
├── style.css                # Theme header + all CSS (brand variables)
├── theme.json               # Block editor palette / typography
├── functions.php            # Setup, assets, AJAX, WooCommerce hooks
├── header.php               # Top bar, header, search, nav
├── footer.php               # Footer + quick-view modal
├── front-page.php           # Homepage (Option A design)
├── index.php                # Blog/archive fallback
├── page.php                 # Default page
├── page-wishlist.php        # Wishlist template
├── single.php               # Single post
├── sidebar.php              # Shop sidebar
├── comments.php             # Comments
├── woocommerce.php          # WooCommerce page wrapper
├── woocommerce/
│   └── content-product.php  # Product card override (অর্ডার করুন etc.)
├── inc/
│   ├── customizer.php       # All customizer options
│   ├── template-parts.php   # Hero, categories, flash sale, cards, icons
│   └── woocommerce-cart.php # Cart drawer + mini-cart
└── assets/js/
    ├── theme.js             # Cart, wishlist, quick view, search, countdown
    └── customizer.js        # Live colour preview
```

---

## 🔧 Requirements

- WordPress 6.0+
- WooCommerce 6.0+
- PHP 7.4+

---

## 🛠 Troubleshooting

### "This theme failed to load properly and was paused" / "Broken Themes"

This was a PHP fatal error caused by an invalid WooCommerce call
(`WC_Shipping_Zone::exclude_location()` which does not exist) during the
shipping-zone setup. **It is fully fixed in v2.0+.**

⚠️ **IMPORTANT:** The files currently on your server are still the OLD
broken version. Clicking **“Resume”** alone will NOT help until you replace
the files. Follow these steps **in order**:

**Step 1 — Replace the theme files (REQUIRED)**
- **Via FTP/cPanel File Manager (easiest):**
  Go to `wp-content/themes/offer-bazaar-bd/` and overwrite these fixed files:
  - `functions.php`  ← main fix
  - `header.php`
  - `inc/customizer.php`
  - `inc/woocommerce-cart.php`
  - and delete `woocommerce/checkout/form-shipping.php` if it exists.
  (Easiest: delete the whole folder and re-upload the new zip contents.)

- **Via WordPress admin:**
  1. `Appearance → Themes` → temporarily activate any other theme (e.g. Astra).
  2. Delete the broken **Offer Bazaar BD** theme.
  3. `Appearance → Themes → Add New → Upload Theme` → upload the fixed
     `offer-bazaar-bd.zip` → **Activate**.

**Step 2 — Resume / Re-activate**
- If you replaced files via FTP, go to `Appearance → Themes` and click
  **“Resume”** on the paused theme. It will now load with no errors.

**Step 3 — Done**
- Shipping zones (Inside Dhaka ৳60, Outside Dhaka ৳120, Express ৳200,
  Free over ৳2,000) are created automatically the next time you open
  `wp-admin` (via a safe, self-healing `admin_init` routine).

### Why it won't break again
Everything is now defensive:
- Shipping-zone setup runs inside a `try/catch` and only when WooCommerce
  is fully loaded — a problem there can never pause the site.
- All `WC()->cart` / `WC()->customer` calls are null-guarded.
- The setup moved from `after_switch_theme` to `admin_init` so it
  self-heals even after a “Resume”.
- Colour helper functions validate input before processing.

### WooCommerce Status → Template warnings
- If you see `woocommerce.php has priority over archive-product.php`, that is **not an error**.
  This theme intentionally uses a root `woocommerce.php` wrapper for layout consistency.
- If you see `Version header is missing` for `wp-content/themes/offer-bazaar-bd/woocommerce/content-product.php`, it is **fixed in this version**.
- If the warning points to a **plugin path** (for example `pro-elements` or `wpc-product-quantity`), that warning belongs to the plugin, not the theme. Update that plugin if needed.

### Missing theme thumbnail (gray checkerboard)
Add a `screenshot.png` (1200×900px) to the theme’s root folder
(`wp-content/themes/offer-bazaar-bd/screenshot.png`).

---

## 💡 Notes

- The **“অর্ডার করুন”** button empties the cart, adds the single product,
  and redirects to checkout — perfect for fast cash-on-delivery orders,
  exactly like the original site.
- Wishlist & cart work for **guests** (no login required) via cookies/session.
- All strings are translatable; add a Bengali `.po/.mo` in `/languages` if desired.

Enjoy your new store! 🛍️ — *Offer Bazaar BD, For Your Happiness*
