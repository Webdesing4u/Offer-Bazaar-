import { ShoppingCart, Heart } from "lucide-react";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  onProductClick: (id: number) => void;
  onAddToCart: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  isInWishlist: boolean;
  showOrderButton?: boolean;
}

export default function ProductCard({
  product,
  onProductClick,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  showOrderButton = true,
}: ProductCardProps) {
  return (
    <div className="card-product overflow-hidden group">
      {/* Image area */}
      <div className="relative aspect-square bg-white p-2">
        {product.salePrice < product.originalPrice && (
          <span className="badge-sale absolute top-2.5 left-2.5 z-10">
            Sale!
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full bg-white border-2 flex items-center justify-center transition ${
            isInWishlist
              ? "border-red-600 bg-red-600 text-white"
              : "border-[#e8c9a0]"
          }`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? "fill-white" : ""}`} />
        </button>
        <button
          onClick={() => onProductClick(product.id)}
          className="block w-full h-full"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain rounded-md"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#e8f5e9"/><text x="50%" y="50%" font-family="sans-serif" font-size="16" fill="#374151" text-anchor="middle" dy=".3em">${product.name.slice(0, 30)}</text></svg>`
              )}`;
            }}
          />
        </button>
      </div>

      {/* Body */}
      <div className="p-2.5">
        <p className="text-xs text-gray-500 font-medium">{product.category}</p>
        <button
          onClick={() => onProductClick(product.id)}
          className="block text-left w-full"
        >
          <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight min-h-[2.4em] hover:text-red-600 transition">
            {product.name}
          </h3>
        </button>

        {/* Price — BDT 450 struck + BDT 220 red */}
        <div className="flex items-baseline gap-2 mt-1.5 mb-2.5">
          <span className="text-xs text-gray-400 line-through font-medium">
            BDT {product.originalPrice.toLocaleString("en-BD")}
          </span>
          <span className="text-base font-black text-red-600">
            BDT {product.salePrice.toLocaleString("en-BD")}
          </span>
        </div>

        {/* Buttons — RED Add to cart + BLACK অর্ডার করুন */}
        <div className="space-y-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product.id);
            }}
            className="btn-red w-full py-2 text-sm flex items-center justify-center gap-1.5"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to cart
          </button>
          {showOrderButton && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product.id);
              }}
              className="btn-black w-full py-2 text-sm"
            >
              অর্ডার করুন
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
