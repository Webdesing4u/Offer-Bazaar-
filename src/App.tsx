import { useState, useMemo } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CategoryGrid from "./components/CategoryGrid";
import Features from "./components/Features";
import UserAccount from "./components/UserAccount";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import Cart, { CartItem } from "./components/Cart";
import Checkout from "./components/Checkout";
import WPThemeBanner from "./components/WPThemeBanner";
import ProductSection from "./components/ProductSection";
import ComboPackages from "./components/ComboPackages";
import ComingSoon from "./components/ComingSoon";
import { products, Product, categories } from "./data/products";
import { Filter, X, SlidersHorizontal } from "lucide-react";

type SortBy = "default" | "price-low" | "price-high" | "discount" | "rating";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [userAccountOpen, setUserAccountOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("default");
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({
    min: 0,
    max: 2000,
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleAddToCart = (id: number, qty: number = 1) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleToggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleProductClick = (id: number) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      setSelectedProduct(product);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleHomeClick = () => {
    setActiveCategory(null);
    setSearchQuery("");
    setSortBy("default");
    setFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryClick = (categoryId: string | null) => {
    setActiveCategory(categoryId);
    setSearchQuery("");
    setFiltersOpen(false);
    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    result = result.filter(
      (p) =>
        p.salePrice >= priceRange.min && p.salePrice <= priceRange.max
    );

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.salePrice - b.salePrice);
        break;
      case "price-high":
        result.sort((a, b) => b.salePrice - a.salePrice);
        break;
      case "discount":
        result.sort(
          (a, b) =>
            (b.originalPrice - b.salePrice) / b.originalPrice -
            (a.originalPrice - a.salePrice) / a.originalPrice
        );
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, priceRange]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeCategoryName = activeCategory
    ? categories.find((c) => c.id === activeCategory)?.name
    : null;

  return (
    <div className="min-h-screen bg-[#e8f5e9] flex flex-col pb-20">
      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onCategoryClick={handleCategoryClick}
        onProductClick={handleProductClick}
        onHomeClick={handleHomeClick}
        onUserClick={() => setUserAccountOpen(true)}
      />

      {/* Home page sections */}
      {!activeCategory && !searchQuery && (
        <>
          <Hero
            onCategoryClick={handleCategoryClick}
            onProductClick={handleProductClick}
          />
          <CategoryGrid
            activeCategory={activeCategory}
            onCategoryClick={handleCategoryClick}
          />

          {/* 1. Flash Sale */}
          <ProductSection
            type="flash"
            title="Flash Sale"
            subtitle="Ends Soon!"
            products={products.filter((p) => p.isHot).slice(0, 5)}
            showCountdown
            onProductClick={handleProductClick}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />

          {/* 2. Combo Packages */}
          <ComboPackages onAddToCart={(id) => handleAddToCart(id, 1)} />

          {/* 3. Super Discount */}
          <ProductSection
            type="superDiscount"
            title="Super"
            subtitle="Discount Deals 💰"
            products={products.filter((p) => p.isSuperDiscount).slice(0, 5)}
            onProductClick={handleProductClick}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            bgVariant="light"
          />

          {/* 4. New Arrivals */}
          <ProductSection
            type="newArrival"
            title="New"
            subtitle="Arrivals ✨"
            products={products.filter((p) => p.isNew).slice(0, 5)}
            onProductClick={handleProductClick}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />

          {/* 5. Best Selling */}
          <ProductSection
            type="bestSelling"
            title="Best"
            subtitle="Selling Products 🏆"
            products={[...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5)}
            onProductClick={handleProductClick}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            bgVariant="light"
          />

          {/* 6. Coming Soon */}
          <ComingSoon />

          <Features />
        </>
      )}

      {/* Products section */}
      <section id="products" className="py-10 sm:py-14 bg-[#e8f5e9]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                {searchQuery
                  ? `Search Results for "${searchQuery}"`
                  : activeCategoryName || "All Products"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden bg-white border-2 border-[#e8c9a0] hover:border-red-500 px-3 py-2 rounded-full text-sm font-semibold text-gray-700 flex items-center gap-1.5 transition"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="bg-white border-2 border-[#e8c9a0] hover:border-red-500 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
              >
                <option value="default">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Best Discount</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-6">
            {/* Filters sidebar */}
            <aside
              className={`${
                filtersOpen
                  ? "block fixed inset-0 z-50 bg-white p-5 overflow-y-auto"
                  : "hidden lg:block"
              }`}
            >
              {filtersOpen && (
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-black text-lg">Filters</h3>
                  <button
                    onClick={() => setFiltersOpen(false)}
                    className="w-9 h-9 hover:bg-gray-100 rounded-full flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Categories */}
              <div className="bg-white rounded-xl border-2 border-[#e8c9a0] p-4 sm:p-5 mb-4">
                <h3 className="font-black text-sm text-gray-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-red-600" />
                  Categories
                </h3>
                <ul className="space-y-1.5">
                  <li>
                    <button
                      onClick={() => {
                        setActiveCategory(null);
                        setFiltersOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                        !activeCategory
                          ? "bg-red-50 text-red-600"
                          : "text-gray-700 hover:bg-red-50"
                      }`}
                    >
                      All Categories
                    </button>
                  </li>
                  {categories.map((c) => (
                    <li key={c.id}>
                      <button
                        onClick={() => {
                          setActiveCategory(c.id);
                          setFiltersOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
                          activeCategory === c.id
                            ? "bg-red-50 text-red-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span>{c.icon}</span>
                        {c.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Range */}
              <div className="bg-white rounded-xl border-2 border-[#e8c9a0] p-4 sm:p-5 mb-4">
                <h3 className="font-black text-sm text-gray-900 uppercase tracking-wider mb-3">
                  Price Range
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange({
                          ...priceRange,
                          min: parseInt(e.target.value) || 0,
                        })
                      }
                      placeholder="Min"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange({
                          ...priceRange,
                          max: parseInt(e.target.value) || 2000,
                        })
                      }
                      placeholder="Max"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { label: "Under ৳200", min: 0, max: 200 },
                      { label: "৳200 – ৳500", min: 200, max: 500 },
                      { label: "৳500 – ৳1000", min: 500, max: 1000 },
                      { label: "Over ৳1000", min: 1000, max: 5000 },
                    ].map((r) => (
                      <button
                        key={r.label}
                        onClick={() => setPriceRange({ min: r.min, max: r.max })}
                        className="w-full text-left px-3 py-1.5 rounded-lg text-sm text-gray-700 hover:bg-rose-50 hover:text-rose-500 transition"
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Promo */}
              <div className="bg-red-600 text-white rounded-xl p-5">
                <p className="text-2xl mb-1">🎁</p>
                <h3 className="font-black text-base mb-1">Save Big!</h3>
                <p className="text-xs text-white/90 mb-3">
                  Get up to 70% off on selected items
                </p>
                <button
                  onClick={() => {
                    setSortBy("discount");
                    setFiltersOpen(false);
                  }}
                  className="bg-white text-red-600 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-white transition"
                >
                  View Deals
                </button>
              </div>
            </aside>

            {/* Products grid */}
            <div>
              {filteredProducts.length === 0 ? (
                <div className="bg-white rounded-xl border-2 border-[#e8c9a0] p-10 sm:p-16 text-center">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">
                    No products found
                  </h3>
                  <p className="text-sm text-gray-500 mb-5">
                    Try adjusting your filters or search query
                  </p>
                  <button
                    onClick={handleHomeClick}
                    className="btn-red px-6 py-2.5"
                  >
                    Browse All Products
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onProductClick={handleProductClick}
                      onAddToCart={(id) => handleAddToCart(id, 1)}
                      onToggleWishlist={handleToggleWishlist}
                      isInWishlist={wishlist.includes(p.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {!activeCategory && !searchQuery && <Features />}

      <Footer
        onCategoryClick={handleCategoryClick}
        onHomeClick={handleHomeClick}
      />

      {/* Overlays */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(id, qty) => {
            handleAddToCart(id, qty);
          }}
          onProductClick={(id) => {
            setSelectedProduct(null);
            setTimeout(() => handleProductClick(id), 100);
          }}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />
      )}

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <Checkout
        isOpen={checkoutOpen}
        onClose={() => {
          setCheckoutOpen(false);
          setCartItems([]);
        }}
        items={cartItems}
        onPlaceOrder={() => {}}
      />

      <UserAccount
        isOpen={userAccountOpen}
        onClose={() => setUserAccountOpen(false)}
      />

      <WPThemeBanner />
    </div>
  );
}
