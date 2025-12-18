import Link from "next/link";

import { categoryTable } from "@/src/db/schema";

/**
 * CategorySelector component props
 */
interface CategorySelectorProps {
  /** List of categories to display */
  categories: (typeof categoryTable.$inferSelect)[];
}

/**
 * Component that displays a category selector in grid format
 *
 * @param categories - Array of categories to display
 * @returns Category selector component
 */
const CategorySelector = ({ categories }: CategorySelectorProps) => {
  return (
    <div className="mx-4 mt-12 mb-6 sm:mx-5">
      {/* Main container with gradient and borders */}
      <div className="rounded-3xl border border-gray-100 bg-linear-to-br from-purple-50 via-gray-50 to-blue-50 p-6 shadow-lg backdrop-blur-sm sm:p-8 dark:border-purple-900/50 dark:from-purple-950/30 dark:via-pink-950/30 dark:to-blue-950/30">
        {/* Responsive categories grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="group relative"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Category card */}
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl sm:p-5 dark:border-gray-800 dark:bg-gray-900">
                {/* Card content */}
                <div className="relative z-10 text-center">
                  <span className="text-sm font-bold text-gray-900 transition-colors duration-300 sm:text-base dark:text-white">
                    {category.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySelector;
