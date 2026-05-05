"use client";

import { ShoppingCart, Eye } from "lucide-react";
import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import StarRating from "./StarRating";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function handleAddToCart() {
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 600);
  }

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge === "Sale" && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {product.badge === "New" && (
            <span className="bg-gray-900 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              NEW
            </span>
          )}
        </div>

        {/* Quick view overlay */}
        <div
          className="absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: isHovered ? 1 : 0 }}
        >
          <button
            className="flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full shadow-lg hover:bg-orange-500 hover:text-white transition-colors duration-200 transform translate-y-2 group-hover:translate-y-0 transition-transform"
            aria-label={"Quick view " + product.name}
          >
            <Eye className="w-4 h-4" />
            Quick View
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="text-xs text-orange-500 font-semibold uppercase tracking-wide">
          {product.category}
        </div>

        <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 flex-1">
          {product.name}
        </h3>

        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        {/* Price row */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-lg font-bold text-gray-900">
            {"$" + product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {"$" + product.originalPrice.toFixed(2)}
            </span>
          )}
          {discount > 0 && (
            <span className="text-xs text-green-600 font-semibold ml-auto">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={adding}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-orange-500 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
          aria-label={"Add " + product.name + " to cart"}
        >
          <ShoppingCart className="w-4 h-4" />
          {adding ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
