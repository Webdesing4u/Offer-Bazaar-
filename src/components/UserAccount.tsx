import { useState } from "react";
import {
  X, User, Mail, Lock, Phone, Eye, EyeOff, LogIn,
  UserPlus, ShoppingBag, Heart, MapPin, Package, Bell, Settings
} from "lucide-react";

interface UserAccountProps {
  isOpen: boolean;
  onClose: () => void;
}

type View = "login" | "register" | "dashboard";

export default function UserAccount({ isOpen, onClose }: UserAccountProps) {
  const [view, setView] = useState<View>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.email) newErrors.email = "Email required";
    if (!form.password) newErrors.password = "Password required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setView("dashboard");
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.name) newErrors.name = "Name required";
    if (!form.email) newErrors.email = "Email required";
    if (!form.phone) newErrors.phone = "Phone required";
    if (!form.password || form.password.length < 6) newErrors.password = "Min 6 chars";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setView("dashboard");
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row">
        {/* Left - Branding */}
        <div className="hidden md:flex md:w-2/5 bg-gradient-to-br from-emerald-700 to-emerald-900 text-white p-8 relative overflow-hidden flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="relative">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-5">
              <span className="text-emerald-700 font-black text-xl">OB</span>
            </div>
            <h2 className="text-2xl font-black mb-2">
              {view === "login" ? "Welcome Back!" : view === "register" ? "Join Offer Bazaar BD" : "My Account"}
            </h2>
            <p className="text-white/80 text-sm">
              {view === "dashboard"
                ? "Manage your orders, wishlist, and preferences."
                : "Your one-stop shop for premium home & kitchen products in Bangladesh."}
            </p>
          </div>
          <div className="relative space-y-3 text-sm">
            {[
              { icon: ShoppingBag, text: "Track your orders anytime" },
              { icon: Heart, text: "Save items to wishlist" },
              { icon: Bell, text: "Get exclusive deal alerts" },
              { icon: Package, text: "Fast & free delivery" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <item.icon className="w-4 h-4" />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Form */}
        <div className="flex-1 p-5 sm:p-8 overflow-y-auto">
          <button
            onClick={() => { onClose(); setView("login"); }}
            className="absolute top-3 right-3 w-9 h-9 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded-full flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>

          {view === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-black text-gray-900">Sign In</h3>
                <p className="text-sm text-gray-500 mt-1">Enter your credentials to access your account</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border-2 rounded-lg text-sm focus:outline-none focus:border-red-500 ${
                      errors.email ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter your password"
                    className={`w-full pl-10 pr-10 py-2.5 bg-gray-50 border-2 rounded-lg text-sm focus:outline-none focus:border-red-500 ${
                      errors.password ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-red-600 font-semibold hover:underline">Forgot password?</button>
              </div>

              <button type="submit" className="btn-red w-full py-2.5 flex items-center justify-center gap-2">
                <LogIn className="w-4 h-4" />
                Sign In
              </button>

              <div className="relative text-center py-2">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                <span className="relative bg-white px-3 text-xs text-gray-500">OR</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="py-2 border-2 border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:border-red-500 hover:bg-red-50">Google</button>
                <button type="button" className="py-2 border-2 border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:border-red-500 hover:bg-red-50">Facebook</button>
              </div>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <button type="button" onClick={() => setView("register")} className="text-red-600 font-bold hover:underline">
                  Sign Up
                </button>
              </p>
            </form>
          )}

          {view === "register" && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-black text-gray-900">Create Account</h3>
                <p className="text-sm text-gray-500 mt-1">Join us and start shopping with exclusive deals</p>
              </div>

              {[
                { id: "name", label: "Full Name", icon: User, type: "text", placeholder: "Your full name" },
                { id: "email", label: "Email", icon: Mail, type: "email", placeholder: "your@email.com" },
                { id: "phone", label: "Phone Number", icon: Phone, type: "tel", placeholder: "01XXXXXXXXX" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="text-xs font-semibold text-gray-700 mb-1.5 block">{f.label}</label>
                  <div className="relative">
                    <f.icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={f.type}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      placeholder={f.placeholder}
                      className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border-2 rounded-lg text-sm focus:outline-none focus:border-red-500 ${
                        errors[f.id] ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                  </div>
                  {errors[f.id] && <p className="text-xs text-red-500 mt-1">{errors[f.id]}</p>}
                </div>
              ))}

              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min 6 characters"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border-2 rounded-lg text-sm focus:outline-none focus:border-red-500 ${
                      errors.password ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
                <input type="checkbox" required className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500 mt-0.5" />
                <span>I agree to the <a href="#" className="text-red-600 font-semibold">Terms</a> and <a href="#" className="text-red-600 font-semibold">Privacy Policy</a></span>
              </label>

              <button type="submit" className="btn-red w-full py-2.5 flex items-center justify-center gap-2">
                <UserPlus className="w-4 h-4" />
                Create Account
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <button type="button" onClick={() => setView("login")} className="text-red-600 font-bold hover:underline">
                  Sign In
                </button>
              </p>
            </form>
          )}

          {view === "dashboard" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b-2 border-[#e8c9a0]">
                <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-black text-xl">
                  {form.name[0]?.toUpperCase() || "U"}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-black text-gray-900">{form.name || "Welcome!"}</h3>
                  <p className="text-sm text-gray-500">{form.email}</p>
                </div>
                <button onClick={() => setView("login")} className="text-xs text-red-600 font-bold hover:underline">
                  Logout
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: ShoppingBag, label: "My Orders", count: "3 active", color: "bg-red-600" },
                  { icon: Heart, label: "Wishlist", count: "12 items", color: "bg-pink-600" },
                  { icon: MapPin, label: "Addresses", count: "2 saved", color: "bg-emerald-600" },
                  { icon: Package, label: "Returns", count: "0 pending", color: "bg-orange-500" },
                  { icon: Bell, label: "Notifications", count: "5 new", color: "bg-blue-500" },
                  { icon: Settings, label: "Settings", count: "Edit profile", color: "bg-gray-700" },
                ].map((item, i) => (
                  <button
                    key={i}
                    className="text-left bg-gray-50 hover:bg-red-50 border-2 border-gray-100 hover:border-red-500 rounded-xl p-3.5 transition group"
                  >
                    <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-sm font-bold text-gray-900">{item.label}</p>
                    <p className="text-xs text-gray-500">{item.count}</p>
                  </button>
                ))}
              </div>

              {/* Recent Orders Preview */}
              <div>
                <h4 className="font-bold text-sm text-gray-900 mb-2">Recent Orders</h4>
                <div className="space-y-2">
                  {[
                    { id: "#OB-2847", product: "Water Filter", status: "Delivered", color: "bg-emerald-100 text-emerald-700" },
                    { id: "#OB-2851", product: "Tissue Box Organizer", status: "In Transit", color: "bg-orange-100 text-orange-700" },
                    { id: "#OB-2856", product: "Electric Blender", status: "Processing", color: "bg-blue-100 text-blue-700" },
                  ].map((order, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg p-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#e8f5e9] rounded flex items-center justify-center text-gray-500">
                          <Package className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">{order.product}</p>
                          <p className="text-[10px] text-gray-500">{order.id}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${order.color}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
