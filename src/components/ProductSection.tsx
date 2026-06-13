import { useEffect, useState } from "react";
import { Zap, Gift, Flame, Sparkles } from "lucide-react";
import { Product } from "../data/products";
import ProductCard from "./ProductCard";

export type SectionType =
  | "flash"
  | "newArrival"
  | "superDiscount"
  | "bestSelling"
  | "default";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  type: SectionType;
  products: Product[];
  showCountdown?: boolean;
  onProductClick: (id: number) => void;
  onAddToCart: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
  bgVariant?: "green" | "light" | "soft";
}

const typeConfig: Record<SectionType, { icon: any; label: string; color: string; badge: string }> = {
  flash: { icon: Zap, label: "Flash Sale", color: "bg-red-600", badge: "🔥" },
  newArrival: { icon: Sparkles, label: "New Arrivals", color: "bg-emerald-600", badge: "✨" },
  superDiscount: { icon: Gift, label: "Super Discount", color: "bg-orange-500", badge: "💰" },
  bestSelling: { icon: Flame, label: "Best Selling", color: "bg-red-600", badge: "🏆" },
  default: { icon: Sparkles, label: "Featured", color: "bg-gray-900", badge: "⭐" },
};

export default function ProductSection({
  title,
  subtitle,
  type,
  products,
  showCountdown = false,
  onProductClick,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  bgVariant = "green",
}: ProductSectionProps) {
  const [time, setTime] = useState({ h: 7, m: 12, s: 33 });
  const config = typeConfig[type];
  const Icon = config.icon;

  useEffect(() => {
    if (!showCountdown) return;
    const interval = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showCountdown]);

  const bgClass = {
    green: "bg-[#e8f5e9]",
    light: "bg-[#f1f8e9]",
    soft: "bg-white",
  }[bgVariant];

  if (products.length === 0) return null;

  return (
    <section className={`py-8 sm:py-12 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className={`${config.color} p-1.5 rounded`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className={`${config.color} text-white font-black text-xs sm:text-sm tracking-wider uppercase px-2 py-0.5 rounded`}>
                {config.label}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              {title}
              {subtitle && <span className="text-red-600"> {subtitle}</span>}
            </h2>
          </div>

          {showCountdown && (
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-semibold text-gray-600">Ends in:</span>
              <div className="flex gap-1.5">
                {[
                  { val: time.h, label: "HRS" },
                  { val: time.m, label: "MIN" },
                  { val: time.s, label: "SEC" },
                ].map((t, i) => (
                  <div key={i} className="flex items-center">
                    <div className="bg-gray-900 text-white px-2.5 py-1.5 rounded-md shadow min-w-[44px] text-center">
                      <div className="font-black text-base">{t.val.toString().padStart(2, "0")}</div>
                      <div className="text-[8px] text-gray-400 tracking-widest">{t.label}</div>
                    </div>
                    {i < 2 && <span className="text-gray-900 font-black text-base mx-0.5">:</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onProductClick={onProductClick}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={wishlist.includes(p.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
