"use client";

import { categories } from "@/lib/data";

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  counts: Record<string, number>;
}

export default function CategoryTabs({ activeCategory, onCategoryChange, counts }: CategoryTabsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label="Product categories">
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        const count = counts[cat] ?? 0;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onCategoryChange(cat)}
            className={
              "flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 " +
              (isActive
                ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500")
            }
          >
            {cat}
            <span
              className={
                "text-xs px-1.5 py-0.5 rounded-full font-bold " +
                (isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500")
              }
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
