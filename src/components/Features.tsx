import { TrendingUp, Award, Headphones, CreditCard } from "lucide-react";

export default function Features() {
  return (
    <section className="py-8 sm:py-12 bg-[#f1f8e9]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="text-center mb-7 sm:mb-10">
          <span className="inline-block text-red-600 font-bold text-xs sm:text-sm tracking-widest uppercase mb-2">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            The <span className="bg-gradient-to-r from-red-600 to-gray-900 bg-clip-text text-transparent">Offer Bazaar</span> Promise
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: TrendingUp, title: "Best Prices in BD", desc: "Up to 70% off on premium products.", color: "bg-red-600" },
            { icon: Award, title: "100% Authentic", desc: "Every product is genuine & quality-checked.", color: "bg-emerald-600" },
            { icon: Headphones, title: "24/7 Support", desc: "Friendly team ready to help anytime.", color: "bg-blue-500" },
            { icon: CreditCard, title: "Cash on Delivery", desc: "Pay when you receive. Safe & easy.", color: "bg-gray-900" },
          ].map((item, i) => (
            <div
              key={i}
              className="trust-card p-4 sm:p-5 hover:shadow-lg hover:-translate-y-1 transition"
            >
              <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-md ${item.color} flex items-center justify-center mb-3 shadow`}>
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-gray-900 mb-1">{item.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
