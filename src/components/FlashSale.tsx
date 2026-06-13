import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

interface FlashSaleProps {
  onProductClick: (id: number) => void;
  onAddToCart: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
}

export default function FlashSale({
  onProductClick,
  onAddToCart,
  onToggleWishlist,
  wishlist,
}: FlashSaleProps) {
  const [time, setTime] = useState({ h: 5, m: 23, s: 47 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 5; m = 23; s = 47; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hotProducts = products
    .filter((p) => p.isHot || p.salePrice < p.originalPrice)
    .slice(0, 8);

  return (
    <section className="py-8 sm:py-12 bg-[#e8f5e9]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-red-600 p-1.5 rounded">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="text-red-600 font-black text-sm sm:text-lg tracking-wide uppercase">
                Flash Sale
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              Best Selling Products
            </h2>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-gray-600">Ends in:</span>
            <div className="flex gap-1.5">
              {[
                { val: time.h, label: "HRS" },
                { val: time.m, label: "MIN" },
                { val: time.s, label: "SEC" },
              ].map((t, i) => (
                <div key={i} className="flex items-center">
                  <div className="bg-gray-900 text-white px-2.5 sm:px-3 py-1.5 rounded-md shadow min-w-[46px] sm:min-w-[52px] text-center">
                    <div className="font-black text-base sm:text-lg">
                      {t.val.toString().padStart(2, "0")}
                    </div>
                    <div className="text-[8px] sm:text-[9px] text-gray-400 tracking-widest">
                      {t.label}
                    </div>
                  </div>
                  {i < 2 && <span className="text-gray-900 font-black text-base sm:text-lg mx-0.5">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {hotProducts.map((p) => (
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
