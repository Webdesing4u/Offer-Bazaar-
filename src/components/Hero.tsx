import { ArrowRight, Sparkles, Shield, Truck, Tag } from "lucide-react";
import { products } from "../data/products";

interface HeroProps {
  onCategoryClick: (categoryId: string | null) => void;
  onProductClick: (id: number) => void;
}

export default function Hero({ onCategoryClick, onProductClick }: HeroProps) {
  const featuredProduct = products.find((p) => p.id === 15)!;
  const dealProduct = products.find((p) => p.id === 24)!;

  return (
    <section className="relative overflow-hidden bg-[#e8f5e9]">
      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-10">
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Main banner — green gradient like in design */}
          <div className="lg:col-span-2 relative rounded-xl overflow-hidden bg-gradient-to-br from-emerald-600 to-emerald-700 p-5 sm:p-8 text-white shadow border-2 border-[#e8c9a0]">
            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-1.5 bg-white text-red-600 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Grand Sale – Up to 70% OFF
              </div>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight mb-3">
                For Your <span className="text-[#e8f5e9]">Happiness</span>
              </h1>
              <p className="text-sm sm:text-base text-white/95 mb-5 max-w-md">
                Discover the best home, kitchen & lifestyle gadgets at unbeatable prices. Quality products delivered to your door across Bangladesh.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => onCategoryClick(null)}
                  className="btn-red px-5 sm:px-6 py-2.5 text-sm flex items-center gap-2 shadow"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onCategoryClick("kitchen")}
                  className="bg-white text-gray-900 px-5 sm:px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-50 transition"
                >
                  Browse Deals
                </button>
              </div>

              {/* Trust badges */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
                  <Shield className="w-3.5 h-3.5" />
                  <span>100% Original</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Best Price</span>
                </div>
              </div>
            </div>
          </div>

          {/* Side banners */}
          <div className="space-y-4">
            <button
              onClick={() => onProductClick(featuredProduct.id)}
              className="w-full text-left relative rounded-lg overflow-hidden bg-gradient-to-br from-emerald-600 to-emerald-700 p-4 text-white shadow border-2 border-[#e8c9a0] group"
            >
              <div className="flex items-center gap-3">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="w-20 h-20 object-cover rounded-md bg-white/20 p-1 group-hover:scale-105 transition"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold opacity-90 mb-1">Top Rated</p>
                  <h3 className="font-bold text-sm leading-tight line-clamp-2 mb-1">
                    {featuredProduct.name}
                  </h3>
                  <span className="font-black text-base text-white">
                    BDT {featuredProduct.salePrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </button>

            <button
              onClick={() => onProductClick(dealProduct.id)}
              className="w-full text-left relative rounded-lg overflow-hidden bg-gradient-to-br from-emerald-700 to-emerald-800 p-4 text-white shadow border-2 border-[#e8c9a0] group"
            >
              <div className="flex items-center gap-3">
                <img
                  src={dealProduct.image}
                  alt={dealProduct.name}
                  className="w-20 h-20 object-cover rounded-md bg-white/20 p-1 group-hover:scale-105 transition"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold opacity-90 mb-1">Best Seller</p>
                  <h3 className="font-bold text-sm leading-tight line-clamp-2 mb-1">
                    {dealProduct.name}
                  </h3>
                  <span className="font-black text-base text-white">
                    BDT {dealProduct.salePrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Trust strip */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Truck, title: "Free Delivery", desc: "All over Bangladesh", color: "bg-gradient-to-br from-emerald-600 to-emerald-700" },
            { icon: Shield, title: "Secure Payment", desc: "100% safe checkout", color: "bg-red-600" },
            { icon: Tag, title: "Best Prices", desc: "Up to 70% off", color: "bg-emerald-700" },
            { icon: Sparkles, title: "Premium Quality", desc: "Genuine products", color: "bg-gray-900" },
          ].map((item, i) => (
            <div key={i} className="trust-card p-2.5 sm:p-3 flex items-center gap-2.5">
              <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-md ${item.color} flex items-center justify-center shrink-0`}>
                <item.icon className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-xs sm:text-sm text-gray-900 truncate">{item.title}</p>
                <p className="text-[10px] sm:text-xs text-gray-500 truncate">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
