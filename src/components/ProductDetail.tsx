import { useState } from "react";
import {
  X,
  Star,
  Heart,
  ShoppingCart,
  Shield,
  Truck,
  RotateCcw,
  Share2,
  Plus,
  Minus,
  Check,
  Phone,
} from "lucide-react";
import { Product, calculateDiscount } from "../data/products";
import { products as allProducts } from "../data/products";
import ProductCard from "./ProductCard";

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (id: number, qty: number) => void;
  onProductClick: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
}

export default function ProductDetail({
  product,
  onClose,
  onAddToCart,
  onProductClick,
  onToggleWishlist,
  wishlist,
}: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<"description" | "specs" | "reviews">("description");
  const discount = calculateDiscount(product.originalPrice, product.salePrice);

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-2 sm:p-4 py-4 sm:py-10">
        <div className="bg-white w-full max-w-6xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-rose-500 hover:text-white rounded-full flex items-center justify-center shadow-lg transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative bg-[#e8f5e9] p-6 sm:p-10">
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discount >= 30 && (
                  <span className="bg-white border-2 border-[#e8c9a0] text-gray-900 text-xs font-black px-3 py-1.5 rounded-full shadow">
                    -{discount}% OFF
                  </span>
                )}
                {product.isHot && (
                  <span className="bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full shadow">
                    🔥 HOT DEAL
                  </span>
                )}
              </div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover rounded-2xl shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500"><rect width="500" height="500" fill="#fef2f2"/><text x="50%" y="50%" font-family="sans-serif" font-size="24" fill="#f43f5e" text-anchor="middle" dy=".3em">${product.name.slice(0, 40)}</text></svg>`
                  )}`;
                }}
              />
            </div>

            {/* Details */}
            <div className="p-5 sm:p-8 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-1">
                {product.category}
              </div>
              <h1 className="text-xl sm:text-3xl font-black text-gray-900 leading-tight mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {product.rating}
                </span>
                <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
              </div>

          {/* Price */}
          <div className="bg-[#e8f5e9] rounded-xl p-4 mb-5 border-2 border-[#e8c9a0]">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-xs text-gray-400 line-through font-medium">
                BDT {product.originalPrice.toLocaleString("en-BD")}
              </span>
              <span className="text-3xl sm:text-4xl font-black text-red-600">
                BDT {product.salePrice.toLocaleString("en-BD")}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full">
                You save BDT {product.originalPrice - product.salePrice}
              </span>
            </div>
                <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
              </div>

              {/* Description preview */}
              <p className="text-sm text-gray-600 mb-5 line-clamp-3">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-sm font-semibold text-gray-700">Quantity:</span>
                <div className="flex items-center bg-gray-100 rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 rounded-full hover:bg-white transition flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 rounded-full hover:bg-white transition flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  In Stock
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3 mb-5">
                  <div className="space-y-2">
                    <button
                      onClick={() => onAddToCart(product.id, quantity)}
                      className="w-full btn-red py-3 text-sm flex items-center justify-center gap-2 shadow"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to cart
                    </button>
                    <button className="w-full btn-black py-3 text-sm">
                      অর্ডার করুন – BDT {(product.salePrice * quantity).toLocaleString("en-BD")}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <button
                      onClick={() => onToggleWishlist(product.id)}
                      className="border-2 border-[#e8c9a0] hover:border-red-500 hover:bg-red-50 text-gray-700 hover:text-red-500 font-bold py-2 rounded-full flex items-center justify-center gap-1.5 transition text-sm"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          wishlist.includes(product.id) ? "fill-red-600 text-red-600" : ""
                        }`}
                      />
                      Wishlist
                    </button>
                  <button className="border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-bold py-2.5 rounded-full flex items-center justify-center gap-1.5 transition">
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { icon: Truck, label: "Free Delivery" },
                  { icon: Shield, label: "100% Original" },
                  { icon: RotateCcw, label: "Easy Return" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 rounded-xl p-2 sm:p-3 text-center"
                  >
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 text-rose-500" />
                    <p className="text-[10px] sm:text-xs font-semibold text-gray-700">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contact */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900">
                    Need help? Call us
                  </p>
                  <p className="text-xs text-emerald-700 font-bold truncate">
                    +880 1XXX-XXXXXX
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100">
            <div className="flex border-b border-gray-100">
              {[
                { id: "description", label: "Description" },
                { id: "specs", label: "Specifications" },
                { id: "reviews", label: `Reviews (${product.reviews})` },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-bold border-b-2 transition ${
                    tab === t.id
                      ? "border-red-600 text-red-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-8">
              {tab === "description" && (
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {product.description}
                  </p>
                  <h3 className="font-bold text-gray-900 mt-4 mb-2">Key Features:</h3>
                  <ul className="space-y-1.5 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      Premium quality material with long-lasting durability
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      Modern design that fits perfectly in your home
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      Easy to use and maintain
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      Free delivery all over Bangladesh
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      Cash on delivery available
                    </li>
                  </ul>
                </div>
              )}
              {tab === "specs" && (
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  {[
                    ["Brand", "Offer Bazaar BD"],
                    ["Category", product.category],
                    ["SKU", `OBBD-${product.id.toString().padStart(4, "0")}`],
                    ["Availability", product.inStock ? "In Stock" : "Out of Stock"],
                    ["Delivery", "All over Bangladesh"],
                    ["Payment", "Cash on Delivery"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between bg-gray-50 p-3 rounded-lg"
                    >
                      <span className="font-semibold text-gray-700">{k}:</span>
                      <span className="text-gray-900">{v}</span>
                    </div>
                  ))}
                </div>
              )}
              {tab === "reviews" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-rose-50 rounded-2xl p-4">
                    <div className="text-4xl sm:text-5xl font-black text-rose-500">
                      {product.rating}
                    </div>
                    <div>
                      <div className="flex items-center mb-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">
                        Based on {product.reviews} reviews
                      </p>
                    </div>
                  </div>
                  {[
                    {
                      name: "Rahim A.",
                      rating: 5,
                      comment: "Excellent product! Fast delivery and great quality. Highly recommend!",
                      date: "2 days ago",
                    },
                    {
                      name: "Karim S.",
                      rating: 4,
                      comment: "Good value for money. Works as described.",
                      date: "1 week ago",
                    },
                    {
                      name: "Fatema B.",
                      rating: 5,
                      comment: "Best purchase I've made this year. Will buy again!",
                      date: "2 weeks ago",
                    },
                  ].map((r, i) => (
                    <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                            {r.name[0]}
                          </div>
                          <span className="font-semibold text-sm">{r.name}</span>
                        </div>
                        <span className="text-xs text-gray-400">{r.date}</span>
                      </div>
                      <div className="flex items-center mb-1.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            className={`w-3 h-3 ${
                              j < r.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-[#e8c9a0] p-5 sm:p-8 bg-[#f1f8e9]">
              <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-5">
                Related <span className="text-red-600">Products</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {relatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onProductClick={onProductClick}
                    onAddToCart={(id) => onAddToCart(id, 1)}
                    onToggleWishlist={onToggleWishlist}
                    isInWishlist={wishlist.includes(p.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
