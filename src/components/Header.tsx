import { useState } from "react";
import { Search, ShoppingCart, Menu, X, Phone, User } from "lucide-react";
import { categories, products } from "../data/products";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onCategoryClick: (categoryId: string | null) => void;
  onProductClick: (id: number) => void;
  onHomeClick: () => void;
  onUserClick: () => void;
}

export default function Header({
  cartCount,
  onCartClick,
  onCategoryClick,
  onProductClick,
  onHomeClick,
  onUserClick,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = searchQuery
    ? products
        .filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  return (
    <>
      {/* Top bar — dark green like the screenshot style */}
      <div className="bg-[#065f46] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">+880 1XXX-XXXXXX</span>
              <span className="sm:hidden">Call Us</span>
            </div>
            <span className="hidden md:inline opacity-70">|</span>
            <span className="hidden md:inline opacity-90">📦 Free Delivery All Over Bangladesh</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">🚚 Cash on Delivery</span>
            <span className="hidden sm:inline opacity-70">|</span>
            <span>💯 100% Original</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b-2 border-[#e8c9a0]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-3">
          {/* Logo */}
          <button onClick={onHomeClick} className="flex items-center gap-2 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shadow">
              <span className="text-white font-black text-lg">OB</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base sm:text-lg font-black text-gray-900 leading-tight">
                Offer Bazaar <span className="text-red-600">BD</span>
              </h1>
              <p className="text-[10px] text-gray-500 -mt-0.5">For Your Happiness</p>
            </div>
          </button>

          {/* Search */}
          <div className="hidden md:flex flex-1 relative">
            <div className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#e8f5e9] border-2 border-[#e8c9a0] rounded-full focus:outline-none focus:border-red-600 focus:bg-white transition text-sm"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            </div>
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-[#e8c9a0] rounded-xl shadow-xl overflow-hidden z-50">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { onProductClick(p.id); setSearchQuery(""); }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-[#e8f5e9] transition text-left"
                  >
                    <img src={p.image} alt={p.name} className="w-11 h-11 object-cover rounded-md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{p.name}</p>
                      <p className="text-xs text-red-600 font-bold">BDT {p.salePrice}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto">
            <button onClick={() => setSearchOpen(!searchOpen)} className="md:hidden p-2 hover:bg-[#e8f5e9] rounded-full">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <button onClick={onUserClick} className="p-2 hover:bg-[#e8f5e9] rounded-full transition relative">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            </button>
            <button onClick={onCartClick} className="p-2 hover:bg-[#e8f5e9] rounded-full transition relative">
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 hover:bg-[#e8f5e9] rounded-full">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="md:hidden border-t border-[#e8c9a0] p-3 bg-white">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#e8f5e9] border-2 border-[#e8c9a0] rounded-full focus:outline-none focus:border-red-600"
                autoFocus
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            </div>
            {searchResults.length > 0 && (
              <div className="mt-2 bg-white border-2 border-[#e8c9a0] rounded-xl shadow-lg max-h-80 overflow-y-auto">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { onProductClick(p.id); setSearchQuery(""); setSearchOpen(false); }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-[#e8f5e9] text-left"
                  >
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-md object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{p.name}</p>
                      <p className="text-xs text-red-600 font-bold">BDT {p.salePrice}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Category nav — desktop */}
        <nav className="hidden lg:block border-t border-gray-200 bg-[#e8f5e9]">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-1">
              <li>
                <button onClick={() => onCategoryClick(null)} className="px-4 py-3 text-sm font-bold text-gray-900 hover:text-red-600 flex items-center gap-1.5">
                  🏠 All Products
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button onClick={() => onCategoryClick(c.id)} className="px-4 py-3 text-sm font-bold text-gray-900 hover:text-red-600 flex items-center gap-1.5">
                    {c.icon} {c.name}
                  </button>
                </li>
              ))}
              <li className="ml-auto">
                <button className="px-4 py-3 text-sm font-bold text-red-600 flex items-center gap-1.5">
                  🔥 Flash Sale
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="p-4 space-y-1">
              <button onClick={() => { onCategoryClick(null); setMenuOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-bold hover:bg-[#e8f5e9] rounded-md">
                🏠 All Products
              </button>
              {categories.map((c) => (
                <button key={c.id} onClick={() => { onCategoryClick(c.id); setMenuOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-bold hover:bg-[#e8f5e9] rounded-md">
                  {c.icon} {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
