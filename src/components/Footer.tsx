import { Phone, Mail, MapPin, Send, Truck, Shield, RotateCcw, CreditCard } from "lucide-react";
import { categories } from "../data/products";

interface FooterProps {
  onCategoryClick: (categoryId: string | null) => void;
  onHomeClick: () => void;
}

export default function Footer({ onCategoryClick, onHomeClick }: FooterProps) {
  return (
    <footer className="bg-[#064e3b] text-emerald-100">
      {/* Features strip */}
      <div className="border-b border-[#065f46]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {[
            { icon: Truck, title: "Free Delivery", desc: "All over Bangladesh" },
            { icon: Shield, title: "Secure Payment", desc: "100% safe checkout" },
            { icon: RotateCcw, title: "Easy Returns", desc: "7-day return policy" },
            { icon: CreditCard, title: "Cash on Delivery", desc: "Pay when you get it" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-red-600 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-xs sm:text-sm text-white">{item.title}</p>
                <p className="text-[10px] sm:text-xs text-emerald-200">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-b border-[#065f46] bg-[#065f46] text-center">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
          <h3 className="text-lg sm:text-xl font-black text-white mb-1.5">
            Get Exclusive <span className="text-red-300">Deals & Offers</span>
          </h3>
          <p className="text-xs sm:text-sm text-emerald-200 mb-4">
            Subscribe to our newsletter and never miss amazing discounts!
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 bg-white rounded-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <button className="btn-red px-5 py-2.5 flex items-center gap-1.5 text-sm">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center">
              <span className="text-white font-black text-base">OB</span>
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                Offer Bazaar <span className="text-red-400">BD</span>
              </h3>
              <p className="text-[10px] text-emerald-200 -mt-0.5">For Your Happiness</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-emerald-200 mb-3 leading-relaxed">
            Your one-stop online shop in Bangladesh for premium home, kitchen, and lifestyle products at unbeatable prices.
          </p>
          <div className="flex gap-2">
            {["FB", "IG", "YT"].map((s, i) => (
              <a key={i} href="#" className="w-8 h-8 bg-[#065f46] hover:bg-red-600 rounded-full flex items-center justify-center transition">
                <span className="text-white text-[10px] font-bold">{s}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-xs text-white uppercase tracking-wider mb-3 border-b-2 border-red-600 inline-block pb-1">
            Quick Links
          </h4>
          <ul className="space-y-1.5 text-xs sm:text-sm">
            {[
              { label: "Home", action: onHomeClick },
              { label: "All Products", action: () => onCategoryClick(null) },
              { label: "Flash Sale", action: () => onCategoryClick(null) },
              { label: "New Arrivals", action: () => onCategoryClick(null) },
            ].map((l) => (
              <li key={l.label}>
                <button onClick={l.action} className="text-emerald-200 hover:text-white transition text-left">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-black text-xs text-white uppercase tracking-wider mb-3 border-b-2 border-red-600 inline-block pb-1">
            Categories
          </h4>
          <ul className="space-y-1.5 text-xs sm:text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <button onClick={() => onCategoryClick(c.id)} className="text-emerald-200 hover:text-white transition text-left">
                  {c.icon} {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-xs text-white uppercase tracking-wider mb-3 border-b-2 border-red-600 inline-block pb-1">
            Contact Us
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
              <span className="text-emerald-200">Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
              <a href="tel:+8801XXXXXXXXX" className="text-emerald-200 hover:text-white">
                +880 1XXX-XXXXXX
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
              <a href="mailto:info@offerbazaarbd.shop" className="text-emerald-200 hover:text-white">
                info@offerbazaarbd.shop
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#065f46]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs text-emerald-200">
          <p>© 2026 Offer Bazaar BD. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
