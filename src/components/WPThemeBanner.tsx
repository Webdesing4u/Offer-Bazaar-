import { useState } from "react";
import { X, Check, Code2, Palette, Package, Zap, ChevronRight } from "lucide-react";

export default function WPThemeBanner() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const features = [
    "Sticky header + top bar (phone, free delivery, 100% original)",
    "Live AJAX product search with image suggestions",
    "Hero banner + 2 featured side cards + trust strip",
    "Category grid auto-pulled from WooCommerce (emoji icons)",
    "⚡ Flash Sale section with live countdown timer",
    "📦 Combo Packages section (bundle deals)",
    "💰 Super Discount deals (deep discounts)",
    "✨ New Arrivals section",
    "🏆 Best Selling Products",
    "🔜 Coming Soon / Available Soon (notify me)",
    "🛍️ All Products with filters & sort",
    "👤 Full User Account: Login / Register / Dashboard",
    "Product cards with discount %, HOT badge & rating stars",
    "Wishlist (heart) — cookies for guests, user-meta for members",
    "Quick View modal (AJAX)",
    "AJAX Add to Cart + slide-out cart drawer",
    "Cart quantity update / remove (AJAX)",
    "“অর্ডার করুন” Bengali quick-buy → straight to checkout",
    "Shop sidebar: category + price filters & promo card",
    "Full WooCommerce styling (single, cart, checkout, account)",
    "Footer: features strip, newsletter, columns, social",
    "Toast notifications & mobile menu",
    "Customizer: colors, top bar, hero, flash sale, footer",
    "theme.json block editor brand palette",
    "Fully responsive + translation-ready (Bengali fonts)",
  ];

  const files = [
    { name: "style.css", desc: "Theme header + all CSS (brand variables)" },
    { name: "functions.php", desc: "Setup, assets, AJAX, WooCommerce hooks" },
    { name: "front-page.php", desc: "Homepage (Option A design)" },
    { name: "header.php / footer.php", desc: "Top bar, header, search, nav, footer" },
    { name: "woocommerce.php", desc: "Shop/category/product page wrapper" },
    { name: "woocommerce/content-product.php", desc: "Product card override (অর্ডার করুন)" },
    { name: "inc/template-parts.php", desc: "Hero, categories, flash sale, cards" },
    { name: "inc/customizer.php", desc: "All customizer options" },
    { name: "inc/woocommerce-cart.php", desc: "Cart drawer + mini-cart" },
    { name: "assets/js/theme.js", desc: "Cart, wishlist, quick view, search, countdown" },
    { name: "theme.json", desc: "Block editor palette / typography" },
    { name: "page-wishlist.php", desc: "Wishlist template" },
  ];

  const steps = [
    { title: "Zip the theme", text: "Compress the wp-theme folder → offer-bazaar-bd.zip (style.css must be at the root)." },
    { title: "Upload & activate", text: "WP Admin → Appearance → Themes → Add New → Upload Theme → Activate." },
    { title: "Install WooCommerce", text: "Plugins → Add New → WooCommerce. Set currency BDT ৳, country Bangladesh." },
    { title: "Set homepage", text: "Settings → Reading → static page “Home”. front-page.php renders the full design." },
    { title: "Add categories", text: "Use slugs like kitchen-accessories, filter-faucet, etc. for emoji icons." },
    { title: "Customize", text: "Appearance → Customize → Brand Colors (rose/pink/orange preset) & content." },
  ];

  if (dismissed) return null;

  return (
    <>
      {/* Sticky bottom banner */}
      <div className="fixed bottom-0 inset-x-0 z-[80] bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-2xl border-t border-rose-500/30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shrink-0">
            <Code2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm sm:text-base">
              ✅ WordPress Theme Ready — <span className="text-rose-400">Offer Bazaar BD</span>
            </p>
            <p className="text-xs text-gray-400 truncate">
              Full WooCommerce theme based on this design · saved in <code className="text-rose-300">/wp-theme</code>
            </p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-full flex items-center gap-1.5 transition shrink-0"
          >
            View Details
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="w-8 h-8 hover:bg-white/10 rounded-full flex items-center justify-center transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Details modal */}
      {open && (
        <div className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="min-h-screen flex items-start justify-center p-2 sm:p-4 py-6">
            <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative">
              {/* Header */}
              <div className="bg-gradient-to-br from-rose-500 via-pink-500 to-orange-500 text-white p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    <Package className="w-3.5 h-3.5" /> WordPress / WooCommerce Theme
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black mb-1">Offer Bazaar BD Theme</h2>
                  <p className="text-white/90 text-sm">
                    Full-functional theme built from this design — rose/pink/orange brand colors preserved.
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Install steps */}
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-black text-gray-900 mb-4">
                    <Zap className="w-5 h-5 text-rose-500" /> Installation (6 steps)
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {steps.map((s, i) => (
                      <div key={i} className="bg-rose-50 border border-rose-100 rounded-xl p-3 flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {i + 1}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900">{s.title}</p>
                          <p className="text-xs text-gray-600">{s.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-black text-gray-900 mb-4">
                    <Check className="w-5 h-5 text-emerald-500" /> All Features Included
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Files */}
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-black text-gray-900 mb-4">
                    <Palette className="w-5 h-5 text-violet-500" /> Theme Files (/wp-theme)
                  </h3>
                  <div className="bg-gray-900 rounded-2xl p-4 sm:p-5 space-y-1.5 font-mono text-xs sm:text-sm overflow-x-auto">
                    {files.map((file, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <span className="text-rose-400 font-semibold whitespace-nowrap">{file.name}</span>
                        <span className="text-gray-500 hidden sm:inline">— {file.desc}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    📖 Full setup guide is in <code className="bg-gray-100 px-1.5 py-0.5 rounded text-rose-500">wp-theme/README.md</code>
                  </p>
                </div>

                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <p className="text-sm text-gray-700">
                    The <strong>“অর্ডার করুন”</strong> button empties the cart, adds the single product, and redirects
                    straight to checkout — perfect for fast cash-on-delivery orders, exactly like your live site. Wishlist
                    & cart work for guests (no login needed).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
