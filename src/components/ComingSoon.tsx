import { useState } from "react";
import { Clock, Bell, Users, Check } from "lucide-react";
import { comingSoonProducts } from "../data/products";

export default function ComingSoon() {
  const [notified, setNotified] = useState<number[]>([]);

  const handleNotify = (id: number) => {
    setNotified((prev) => [...prev, id]);
  };

  return (
    <section className="py-8 sm:py-12 bg-[#f1f8e9]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="text-center mb-7 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="bg-gray-900 p-1.5 rounded">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <span className="bg-gray-900 text-white font-black text-xs sm:text-sm tracking-wider uppercase px-2 py-0.5 rounded">
              Coming Soon
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Upcoming <span className="text-red-600">Arrivals</span>
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Be the first to know! Get notified when these products become available.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {comingSoonProducts.map((p) => (
            <div
              key={p.id}
              className="card-product p-4 bg-white relative"
            >
              {/* Coming Soon Badge */}
              <div className="absolute top-3 left-3 z-10 bg-gray-900 text-white text-xs font-black px-3 py-1 rounded-full shadow">
                Available {p.date}
              </div>

              {/* Image */}
              <div className="aspect-square bg-[#e8f5e9] rounded-md mb-3 overflow-hidden flex items-center justify-center p-2 relative">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover rounded-md opacity-70"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#e8f5e9"/><text x="50%" y="50%" font-family="sans-serif" font-size="18" fill="#065f46" text-anchor="middle" dy=".3em">Coming Soon</text></svg>`
                    )}`;
                  }}
                />
              </div>

              {/* Category */}
              <span className="text-xs text-gray-500 font-medium">{p.category}</span>

              {/* Title */}
              <h3 className="font-bold text-gray-900 text-sm leading-tight min-h-[2.6em] mt-1 mb-2">
                {p.name}
              </h3>

              {/* Expected Price */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#e8c9a0]">
                <div>
                  <p className="text-[10px] text-gray-500">Expected Price</p>
                  <p className="text-base font-black text-red-600">BDT {p.expectedPrice.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 flex items-center gap-1">
                    <Users className="w-3 h-3" /> Interested
                  </p>
                  <p className="text-sm font-black text-gray-900">{p.interested}</p>
                </div>
              </div>

              {/* Notify Button */}
              {notified.includes(p.id) ? (
                <button className="w-full bg-emerald-600 text-white py-2 rounded-full text-sm font-bold flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" />
                  You'll Be Notified!
                </button>
              ) : (
                <button
                  onClick={() => handleNotify(p.id)}
                  className="btn-black w-full py-2 text-sm flex items-center justify-center gap-1.5"
                >
                  <Bell className="w-4 h-4" />
                  Notify Me
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
