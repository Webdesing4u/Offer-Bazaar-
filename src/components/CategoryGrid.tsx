import { categories } from "../data/products";

interface CategoryGridProps {
  activeCategory: string | null;
  onCategoryClick: (categoryId: string | null) => void;
}

export default function CategoryGrid({ activeCategory, onCategoryClick }: CategoryGridProps) {
  return (
    <section className="py-8 sm:py-12 bg-[#e8f5e9]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="text-center mb-7 sm:mb-10">
          <span className="inline-block text-red-600 font-bold text-xs sm:text-sm tracking-widest uppercase mb-2">
            Browse By Category
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            Shop <span className="bg-gradient-to-r from-red-600 to-gray-900 bg-clip-text text-transparent">Categories</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className={`card-category p-3 sm:p-4 text-center ${
                activeCategory === cat.id ? "!border-red-600 !bg-white shadow-md" : ""
              }`}
            >
              <div className={`w-full aspect-square rounded-md flex items-center justify-center text-3xl sm:text-4xl mb-2 ${
                activeCategory === cat.id ? "bg-red-50" : "bg-white border border-[#e8c9a0]"
              }`}>
                {cat.icon}
              </div>
              <p className={`text-xs sm:text-sm font-bold leading-tight ${
                activeCategory === cat.id ? "text-red-600" : "text-gray-900"
              }`}>
                {cat.name}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
