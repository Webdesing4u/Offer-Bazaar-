import { Package, Check, ShoppingCart, Tag } from "lucide-react";
import { comboPackages, formatBDT } from "../data/products";

interface ComboPackagesProps {
  onAddToCart: (id: number) => void;
}

export default function ComboPackages({ onAddToCart }: ComboPackagesProps) {
  return (
    <section className="py-8 sm:py-12 bg-gradient-to-br from-[#e8f5e9] to-[#f1f8e9]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="text-center mb-7 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="bg-orange-500 p-1.5 rounded">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="bg-orange-500 text-white font-black text-xs sm:text-sm tracking-wider uppercase px-2 py-0.5 rounded">
              Combo Offers
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Combo <span className="text-red-600">Packages</span>
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Save more when you buy together! Exclusive bundle deals just for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {comboPackages.map((combo) => (
            <div
              key={combo.id}
              className="card-product p-4 bg-white"
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="badge-sale flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {combo.badge}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  SAVE {formatBDT(combo.savings)}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-black text-gray-900 text-sm mb-3">
                {combo.title}
              </h3>

              {/* Items */}
              <ul className="space-y-1.5 mb-4">
                {combo.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Prices */}
              <div className="border-t-2 border-dashed border-[#e8c9a0] pt-3 mb-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500 line-through">
                    {formatBDT(combo.originalPrice)}
                  </span>
                  <span className="font-black text-red-600 text-base">
                    {formatBDT(combo.comboPrice)}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => onAddToCart(combo.id)}
                className="btn-red w-full py-2 text-sm flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="w-4 h-4" />
                Add Combo to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Promo banner */}
        <div className="mt-8 bg-red-600 rounded-xl p-5 sm:p-6 text-white text-center">
          <p className="text-xl sm:text-2xl font-black mb-1">
            🎁 Want more savings?
          </p>
          <p className="text-sm sm:text-base opacity-95 mb-4">
            Buy 3 or more products and get <strong className="text-yellow-300">extra 10% OFF</strong> automatically applied!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full">
              <Check className="w-3.5 h-3.5" /> Free Delivery
            </span>
            <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full">
              <Check className="w-3.5 h-3.5" /> Cash on Delivery
            </span>
            <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full">
              <Check className="w-3.5 h-3.5" /> 7-Day Returns
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
