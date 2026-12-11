"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Check } from "lucide-react";
import { useProducts } from "@/lib/products-context";
import { useCurrency } from "@/lib/currency";
import { createCartItemId, ProductSKU } from "@/lib/products";
import { CartItem } from "@/components/cart/cart-drawer";

interface CategoryShowcaseProps {
  onAddToCart: (item: CartItem) => void;
}

export function CategoryShowcase({ onAddToCart }: CategoryShowcaseProps) {
  const { products } = useProducts();
  const { formatPrice, getUnitPrice, getOriginalPrice, formatAmount } =
    useCurrency();
  const [activeCategory, setActiveCategory] = useState<string>("Gift Boxes");
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        products
          .map((p) => p.category as string)
          .filter((c) => c && c !== "Brassware" && c !== "Accessories")
      )
    );
  }, [products]);

  const filteredProducts = useMemo(() => {
    const current = categories.includes(activeCategory)
      ? activeCategory
      : categories[0];
    if (!current) return products;
    return products.filter((p) => p.category === current);
  }, [products, activeCategory, categories]);

  const handleAdd = (product: ProductSKU) => {
    onAddToCart({
      id: createCartItemId(product.id),
      skuId: product.id,
      name: product.name,
      price: getUnitPrice(product.price, product.id, product.name),
      priceDisplay: formatPrice(product.price, product.id, product.name),
      image: product.image,
      quantity: 1,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  if (products.length === 0) return null;

  return (
    <section
      id="category-showcase"
      className="relative w-full bg-cover bg-center bg-no-repeat text-[#1C1B18] py-14 sm:py-20 px-4 sm:px-8 lg:px-14"
      style={{ backgroundImage: "url('/images/scroll-showcase-bg.jpg')" }}
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Centered Heading */}
        <div className="text-center space-y-2">
          <h2 className="text-[#1C1B18] font-normal">Shop By Category</h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#123D2D] text-white border border-[#123D2D] shadow-sm"
                    : "bg-white text-stone-600 border border-stone-200 hover:bg-[#123D2D] hover:text-white hover:border-[#123D2D]"
                }`}
              >
                {cat === "Fragrances" ? "Incense" : cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid (Single Row of up to 4 Products) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.slice(0, 4).map((product) => {
            const regOriginal = getOriginalPrice(
              product.originalPrice,
              product.id,
              product.name
            );
            const regPrice = getUnitPrice(
              product.price,
              product.id,
              product.name
            );
            const isAdded = addedId === product.id;

            return (
              <div key={product.id} className="flex flex-col group">
                {/* Image Card */}
                <Link
                  href={`/products/${product.id}`}
                  className="block relative aspect-[3/4] w-full overflow-hidden rounded-xl"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </Link>

                {/* Minimal Footer: Title + Price on Left, Cart Icon on Right */}
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/products/${product.id}`} className="block">
                      <h3 className="text-xs sm:text-sm font-semibold text-black line-clamp-1 group-hover:text-[#092B20] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs sm:text-sm font-semibold text-black">
                        {formatPrice(product.price, product.id, product.name)}
                      </span>
                      {regOriginal && regOriginal > regPrice && (
                        <span className="text-[11px] text-stone-600 line-through">
                          {formatAmount(regOriginal)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    aria-label={`Add ${product.name} to cart`}
                    className="p-1.5 text-black hover:text-[#092B20] transition-colors cursor-pointer shrink-0"
                  >
                    {isAdded ? (
                      <Check className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <ShoppingCart className="w-4 h-4 stroke-[1.75]" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="flex justify-center pt-2">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-md bg-white border border-stone-200 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:bg-[#123D2D] hover:text-white hover:border-[#123D2D] active:bg-[#123D2D] active:text-white transition-all shadow-sm"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
