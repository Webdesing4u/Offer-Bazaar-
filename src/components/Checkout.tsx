import { useState, useEffect } from "react";
import {
  X,
  MapPin,
  CreditCard,
  Check,
  ShoppingBag,
  Truck,
  Phone,
  User,
  Smartphone,
  Banknote,
} from "lucide-react";
import { CartItem } from "./Cart";

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onPlaceOrder: () => void;
}

// বাংলাদেশের জেলা সমূহ
const DISTRICTS = [
  "ঢাকা", "গাজীপুর", "নারায়ণগঞ্জ", "সাভার", "চট্টগ্রাম", "কুমিল্লা",
  "সিলেট", "রাজশাহী", "খুলনা", "বরিশাল", "রংপুর", "ময়মনসিংহ",
  "নরসিংদী", "টাঙ্গাইল", "বগুড়া", "যশোর", "দিনাজপুর", "কক্সবাজার",
  "ফরিদপুর", "পাবনা", "কুষ্টিয়া", "নোয়াখালী", "ফেনী", "ব্রাহ্মণবাড়িয়া",
  "জামালপুর", "মাদারীপুর", "মানিকগঞ্জ", "মুন্সিগঞ্জ", "কিশোরগঞ্জ", "নেত্রকোণা",
  "চাঁদপুর", "লক্ষ্মীপুর", "চাঁপাইনবাবগঞ্জ", "নওগাঁ", "নাটোর", "সিরাজগঞ্জ",
  "জয়পুরহাট", "গাইবান্ধা", "কুড়িগ্রাম", "লালমনিরহাট", "নীলফামারী", "পঞ্চগড়",
  "ঠাকুরগাঁও", "সাতক্ষীরা", "বাগেরহাট", "চুয়াডাঙ্গা", "ঝিনাইদহ", "মাগুরা",
  "মেহেরপুর", "নড়াইল", "পিরোজপুর", "ঝালকাঠি", "পটুয়াখালী", "বরগুনা",
  "ভোলা", "হবিগঞ্জ", "মৌলভীবাজার", "সুনামগঞ্জ", "রাঙ্গামাটি", "বান্দরবান",
  "খাগড়াছড়ি", "শেরপুর", "রাজবাড়ী", "গোপালগঞ্জ", "শরীয়তপুর",
];

// ঢাকার ভেতরের জেলা (শিপিং নির্ণয়ের জন্য)
const INSIDE_DHAKA = ["ঢাকা", "গাজীপুর", "নারায়ণগঞ্জ", "সাভার"];

// শিপিং মেথড (WooCommerce সেটআপ অনুযায়ী)
const SHIPPING_METHODS = [
  { id: "dhaka", label: "ঢাকার ভেতরে", price: 60, days: "১-২ দিন", icon: "🛵" },
  { id: "outside", label: "ঢাকার বাইরে", price: 120, days: "২-৪ দিন", icon: "🚚" },
  { id: "express", label: "এক্সপ্রেস ডেলিভারি", price: 200, days: "একই দিনে", icon: "⚡" },
];

// ইংরেজি সংখ্যাকে বাংলায় রূপান্তর
const toBengaliNumber = (num: number): string => {
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num
    .toLocaleString("en-BD")
    .replace(/\d/g, (d) => bengaliDigits[parseInt(d)]);
};

export default function Checkout({ isOpen, onClose, items, onPlaceOrder }: CheckoutProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    district: "ঢাকা",
    notes: "",
    payment: "cod",
    shipping: "dhaka",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.salePrice * item.quantity,
    0
  );

  // জেলা অনুযায়ী শিপিং মেথড অটো নির্ণয়
  useEffect(() => {
    if (INSIDE_DHAKA.includes(form.district) && form.shipping === "outside") {
      setForm((f) => ({ ...f, shipping: "dhaka" }));
    } else if (!INSIDE_DHAKA.includes(form.district) && form.shipping === "dhaka") {
      setForm((f) => ({ ...f, shipping: "outside" }));
    }
  }, [form.district]);

  const shipping = SHIPPING_METHODS.find((m) => m.id === form.shipping) || SHIPPING_METHODS[0];
  // ২০০০ টাকার উপরে ফ্রি শিপিং
  const isFreeShipping = subtotal >= 2000;
  const deliveryFee = isFreeShipping ? 0 : shipping.price;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "নাম দিন";
    if (!form.phone.trim()) newErrors.phone = "ফোন নম্বর দিন";
    else if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/\s/g, "")))
      newErrors.phone = "সঠিক মোবাইল নম্বর দিন (যেমন: ০১৭১২৩৪৫৬৭৮)";
    if (!form.address.trim()) newErrors.address = "ঠিকানা দিন";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStep("success");
    onPlaceOrder();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-2 sm:p-4 py-4 sm:py-10">
        <div className="bg-white w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-red-600 hover:text-white rounded-full flex items-center justify-center shadow-lg transition"
          >
            <X className="w-5 h-5" />
          </button>

          {step === "form" ? (
            <div className="grid lg:grid-cols-5">
              {/* Form */}
              <div className="lg:col-span-3 p-5 sm:p-8">
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-1">
                    চেকআউট
                  </h2>
                  <p className="text-sm text-gray-500">অর্ডার সম্পন্ন করতে আপনার তথ্য দিন</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* যোগাযোগের তথ্য */}
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase tracking-wider mb-3">
                      <User className="w-4 h-4 text-red-600" />
                      যোগাযোগের তথ্য
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          পুরো নাম *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="আপনার পুরো নাম"
                          className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 ${
                            errors.name ? "border-red-400" : "border-gray-200"
                          }`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          মোবাইল নম্বর *
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="০১XXXXXXXXX"
                          className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 ${
                            errors.phone ? "border-red-400" : "border-gray-200"
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          ইমেইল (ঐচ্ছিক)
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="your@email.com"
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ডেলিভারি ঠিকানা */}
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase tracking-wider mb-3">
                      <MapPin className="w-4 h-4 text-red-600" />
                      ডেলিভারি ঠিকানা
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          জেলা *
                        </label>
                        <select
                          value={form.district}
                          onChange={(e) => setForm({ ...form, district: e.target.value })}
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                        >
                          {DISTRICTS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          সম্পূর্ণ ঠিকানা *
                        </label>
                        <textarea
                          rows={2}
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          placeholder="বাসা, রোড, এলাকা, থানা..."
                          className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none ${
                            errors.address ? "border-red-400" : "border-gray-200"
                          }`}
                        />
                        {errors.address && (
                          <p className="text-xs text-red-500 mt-1">{errors.address}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                          ডেলিভারি নোট (ঐচ্ছিক)
                        </label>
                        <input
                          type="text"
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder="বিশেষ কোনো নির্দেশনা থাকলে লিখুন..."
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                      </div>

                      {/* শিপিং মেথড */}
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-2 block flex items-center gap-1.5">
                          <Truck className="w-4 h-4 text-red-600" />
                          ডেলিভারি পদ্ধতি *
                        </label>
                        {isFreeShipping && (
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-3 flex items-center gap-2">
                            <span className="text-lg">🎉</span>
                            <p className="text-sm font-semibold text-emerald-700">
                              🚚 ফ্রি ডেলিভারি! ২,০০০ টাকার উপরে অর্ডারে ফ্রি ডেলিভারি
                            </p>
                          </div>
                        )}
                        <div className="space-y-2">
                          {SHIPPING_METHODS.map((m) => {
                            const isDisabled = isFreeShipping;
                            const isSelected = form.shipping === m.id;
                            return (
                              <label
                                key={m.id}
                                className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition ${
                                  isSelected
                                    ? "border-red-500 bg-red-50"
                                    : "border-gray-200 hover:border-red-300"
                                } ${isDisabled && isSelected ? "bg-emerald-50 border-emerald-400" : ""}`}
                              >
                                <input
                                  type="radio"
                                  name="shipping"
                                  value={m.id}
                                  checked={isSelected}
                                  onChange={(e) => setForm({ ...form, shipping: e.target.value })}
                                  disabled={isDisabled}
                                  className="w-4 h-4 text-red-500"
                                />
                                <div className="text-xl">{m.icon}</div>
                                <div className="flex-1">
                                  <p className="text-sm font-bold text-gray-900">
                                    {m.label}
                                    {isDisabled && isSelected && (
                                      <span className="ml-2 text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full">
                                        ফ্রি
                                      </span>
                                    )}
                                  </p>
                                  <p className="text-xs text-gray-500">ডেলিভারি {m.days}</p>
                                </div>
                                <div className="text-right">
                                  {isFreeShipping ? (
                                    <div>
                                      <span className="text-xs text-gray-400 line-through block">
                                        ৳{toBengaliNumber(m.price)}
                                      </span>
                                      <span className="text-sm font-black text-emerald-600">ফ্রি</span>
                                    </div>
                                  ) : (
                                    <span className="text-sm font-black text-red-600">
                                      ৳{toBengaliNumber(m.price)}
                                    </span>
                                  )}
                                </div>
                                {isSelected && (
                                  <Check className="w-5 h-5 text-red-500 shrink-0" />
                                )}
                              </label>
                            );
                          })}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          💡 ডেলিভারি হবে: <span className="font-semibold">{form.district}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* পেমেন্ট পদ্ধতি */}
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase tracking-wider mb-3">
                      <CreditCard className="w-4 h-4 text-red-600" />
                      পেমেন্ট পদ্ধতি
                    </h3>
                    <div className="space-y-2">
                      {[
                        { id: "cod", label: "ক্যাশ অন ডেলিভারি", desc: "পণ্য হাতে পেয়ে টাকা দিন", icon: Banknote },
                        { id: "bkash", label: "বিকাশ", desc: "মোবাইল ব্যাংকিং", icon: Smartphone },
                        { id: "nagad", label: "নগদ", desc: "মোবাইল ব্যাংকিং", icon: Smartphone },
                      ].map((p) => (
                        <label
                          key={p.id}
                          className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition ${
                            form.payment === p.id
                              ? "border-red-500 bg-red-50"
                              : "border-gray-200 hover:border-red-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={p.id}
                            checked={form.payment === p.id}
                            onChange={(e) => setForm({ ...form, payment: e.target.value })}
                            className="w-4 h-4 text-red-500"
                          />
                          <p.icon className="w-5 h-5 text-red-600" />
                          <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900">{p.label}</p>
                            <p className="text-xs text-gray-500">{p.desc}</p>
                          </div>
                          {form.payment === p.id && (
                            <Check className="w-5 h-5 text-red-500" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-red py-3.5 flex items-center justify-center gap-2 shadow font-bold"
                  >
                    অর্ডার নিশ্চিত করুন – ৳{toBengaliNumber(total)}
                  </button>
                </form>
              </div>

              {/* অর্ডার সারাংশ */}
              <div className="lg:col-span-2 bg-[#e8f5e9] p-5 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#e8c9a0]">
                <h3 className="flex items-center gap-2 text-sm font-black text-gray-900 uppercase tracking-wider mb-4">
                  <ShoppingBag className="w-4 h-4 text-red-600" />
                  অর্ডার সারাংশ
                </h3>

                <div className="space-y-3 mb-5 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-3 bg-white rounded-xl p-2.5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                            `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" fill="#e8f5e9"/></svg>`
                          )}`;
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 line-clamp-2 leading-tight">
                          {item.product.name}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-500">
                            পরিমাণ: {toBengaliNumber(item.quantity)}
                          </span>
                          <span className="text-xs font-black text-red-600">
                            ৳{toBengaliNumber(item.product.salePrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm border-t-2 border-dashed border-[#e8c9a0] pt-4">
                  <div className="flex justify-between text-gray-700">
                    <span>সাবটোটাল</span>
                    <span className="font-semibold">৳{toBengaliNumber(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      {shipping.icon} {shipping.label}
                    </span>
                    {isFreeShipping ? (
                      <span className="font-semibold text-emerald-600">ফ্রি</span>
                    ) : (
                      <span className="font-semibold">৳{toBengaliNumber(shipping.price)}</span>
                    )}
                  </div>
                  {isFreeShipping && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 text-xs text-emerald-700 flex items-center gap-1.5">
                      🎉 ফ্রি ডেলিভারিতে ৳{toBengaliNumber(shipping.price)} সাশ্রয় হলো!
                    </div>
                  )}
                  <div className="border-t-2 border-[#e8c9a0] pt-2 flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-base">সর্বমোট</span>
                    <span className="font-black text-red-600 text-2xl">
                      ৳{toBengaliNumber(total)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {[
                    { icon: Truck, text: "২-৩ দিনে দ্রুত ডেলিভারি" },
                    { icon: Phone, text: "২৪/৭ কাস্টমার সাপোর্ট" },
                    { icon: Check, text: "১০০% অরিজিনাল পণ্য" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                      <item.icon className="w-3.5 h-3.5 text-red-600" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* সফল */
            <div className="p-8 sm:p-12 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-2xl animate-bounce">
                <Check className="w-10 h-10 sm:w-12 sm:h-12 text-white" strokeWidth={3} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
                অর্ডার সফল হয়েছে! 🎉
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-1">
                Offer Bazaar BD থেকে কেনাকাটার জন্য ধন্যবাদ
              </p>
              <p className="text-sm text-gray-500 mb-6">
                আমরা <span className="font-semibold text-red-600">{form.phone}</span> নম্বরে কল করে অর্ডার নিশ্চিত করবো
              </p>
              <div className="bg-[#e8f5e9] rounded-2xl p-5 sm:p-6 max-w-md mx-auto mb-6 border-2 border-[#e8c9a0]">
                <p className="text-xs text-gray-500 mb-1">মোট মূল্য</p>
                <p className="text-3xl sm:text-4xl font-black text-red-600 mb-3">
                  ৳{toBengaliNumber(total)}
                </p>
                <div className="space-y-1.5 text-xs text-gray-600 text-left">
                  <p>📍 <strong>ডেলিভারি:</strong> {form.district}</p>
                  <p>{shipping.icon} <strong>ডেলিভারি পদ্ধতি:</strong> {shipping.label} ({shipping.days}){isFreeShipping ? " — ফ্রি" : ` — ৳${toBengaliNumber(shipping.price)}`}</p>
                  <p>💳 <strong>পেমেন্ট:</strong> {form.payment === "cod" ? "ক্যাশ অন ডেলিভারি" : form.payment === "bkash" ? "বিকাশ" : "নগদ"}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="btn-red px-8 py-3"
              >
                আরো কেনাকাটা করুন
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
