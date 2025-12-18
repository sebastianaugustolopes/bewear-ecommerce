"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { categoryTable } from "@/src/db/schema";

interface NavbarCategoriesDropdownProps {
  categories: (typeof categoryTable.$inferSelect)[];
}

export const NavbarCategoriesDropdown = ({
  categories,
}: NavbarCategoriesDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative z-[60]"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-200 hover:scale-105 relative group flex items-center gap-1">
        Categorias
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full" />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-[60] w-56 rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="py-2">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white transition-all duration-150 relative group"
                style={{
                  animationDelay: `${index * 30}ms`,
                }}
              >
                <span className="relative">
                  {category.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};