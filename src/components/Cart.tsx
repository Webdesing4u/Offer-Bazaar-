import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from "lucide-react";
import { Product, formatBDT } from "../data/products";

const FREE_SHIPPING_THRESHOLD = 2000;

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, qty: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.salePrice * item.quantity,
    0
  );
  const originalTotal = items.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );
  const savings = originalTotal - subtotal;
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const qualifiesForFree = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[440px] bg-[#e8f5e9] z-[95] shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
      {/* Header */}
      <div className="bg-red-600 text-white p-4 sm:p-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            <div>
              <h2 className="font-black text-base sm:text-lg">Your Cart</h2>
              <p className="text-xs text-white/80">
                {items.length} {items.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 hover:bg-white/20 rounded-full flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      {/* Shipping progress */}
      <div className="bg-white border-b border-[#e8c9a0] p-4">
        {qualifiesForFree ? (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            <span className="text-2xl">🎉</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-emerald-700">You've unlocked FREE shipping!</p>
              <p className="text-xs text-emerald-600">Your order qualifies for free delivery across Bangladesh.</p>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-red-600" />
                Add <span className="text-red-600 font-black">BDT {remainingForFree.toLocaleString()}</span> more for <strong>FREE shipping</strong>!
              </p>
              <span className="text-xs font-bold text-gray-500">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-500 mt-1">
              🎁 Orders over BDT 2,000 get free delivery (saves BDT 60–200)
            </p>
          </div>
        )}
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4">
        {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-12 h-12 text-rose-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Your cart is empty</h3>
              <p className="text-sm text-gray-500 mb-5">
                Add some products to get started!
              </p>
              <button
                onClick={onClose}
                className="btn-red px-6 py-2.5"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 bg-gray-50 rounded-2xl p-3 border border-gray-100"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0 bg-white"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                        `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fef2f2"/><text x="50%" y="50%" font-family="sans-serif" font-size="10" fill="#f43f5e" text-anchor="middle" dy=".3em">Image</text></svg>`
                      )}`;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-black text-rose-500 text-sm">
                        {formatBDT(item.product.salePrice)}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        {formatBDT(item.product.originalPrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-white rounded-full border border-gray-200">
                        <button
                          onClick={() =>
                            onUpdateQuantity(
                              item.product.id,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          className="w-7 h-7 flex items-center justify-center hover:bg-rose-50 rounded-full transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center hover:bg-rose-50 rounded-full transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="w-7 h-7 hover:bg-red-50 rounded-full flex items-center justify-center transition group"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-gray-400 group-hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 p-4 sm:p-5 bg-white">
            {savings > 0 && (
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-3 mb-3 flex items-center gap-2">
                <span className="text-lg">🎉</span>
                <p className="text-xs sm:text-sm font-semibold text-emerald-700">
                  You're saving {formatBDT(savings)} on this order!
                </p>
              </div>
            )}

            <div className="space-y-1.5 mb-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">BDT {subtotal.toLocaleString("en-BD")}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  Delivery
                </span>
                {qualifiesForFree ? (
                  <span className="font-semibold text-emerald-600">FREE</span>
                ) : (
                  <span className="font-semibold">BDT 60</span>
                )}
              </div>
              {qualifiesForFree && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 text-xs text-emerald-700 flex items-center gap-1.5">
                  🎉 Free shipping applied!
                </div>
              )}
              <div className="border-t-2 border-dashed border-[#e8c9a0] pt-2 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-black text-red-600 text-xl">
                  BDT {total.toLocaleString("en-BD")}
                </span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full btn-red py-3.5 flex items-center justify-center gap-2 shadow"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-full text-gray-500 hover:text-gray-700 text-sm font-semibold py-2.5 transition"
            >
              ← Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
