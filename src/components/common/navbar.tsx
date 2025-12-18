import Link from "next/link";

import { db } from "@/src/db";

import { Cart } from "./cart";
import Logo from "./logo";
import { MenuNavigation } from "./menu-mobile-navigation";
import { NavbarAboutButton } from "./navbar-about-button";
import { NavbarCategoriesDropdown } from "./navbar-categories-dropdown";
import { NavbarUserMenu } from "./navbar-user-menu";
import SearchBar from "./search-bar";

export const Navbar = async () => {
  const categories = await db.query.categoryTable.findMany();

  return (
    <>
      {/* Container com padding para criar as margens */}
      <div className="sticky top-0 z-50 w-full px-4 pt-4">
        <header className="w-full rounded-2xl border border-gray-200/50 bg-white/80 shadow-sm backdrop-blur-xl dark:border-gray-800/50 dark:bg-black/80">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
            {/* Left side - Search + greeting */}
            <div className="flex flex-1 items-center gap-2 sm:gap-4">
              <SearchBar />
            </div>

            {/* Center - Logo */}
            <div className="flex flex-1 items-center justify-center px-2">
              <Logo />
            </div>

            {/* Right side - Cart and Auth */}
            <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
              {/* Cart */}
              <Cart />

              {/* User menu mobile*/}
              <div className="block lg:hidden">
                <MenuNavigation />
              </div>

              {/* User menu desktop*/}
              <div className="hidden lg:block">
                <NavbarUserMenu />
              </div>
            </div>
          </div>

          {/* Bottom bar with categories - Desktop only */}
          <div className="hidden border-t border-gray-200/50 bg-linear-to-b from-gray-50/50 to-transparent lg:block dark:border-gray-800/50 dark:from-gray-900/50">
            <nav className="flex items-center justify-center gap-8 px-6 py-3">
              <Link
                href="/"
                className="group relative text-sm font-medium text-gray-700 transition-all duration-200 hover:scale-105 hover:text-black dark:text-gray-300 dark:hover:text-white"
              >
                Início
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-full dark:bg-white" />
              </Link>

              {/* Categories dropdown */}
              <NavbarCategoriesDropdown categories={categories} />

              <Link
                href="/my-orders"
                className="group relative text-sm font-medium text-gray-700 transition-all duration-200 hover:scale-105 hover:text-black dark:text-gray-300 dark:hover:text-white"
              >
                Meus Pedidos
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-full dark:bg-white" />
              </Link>

              <NavbarAboutButton />
            </nav>
          </div>
        </header>
      </div>
    </>
  );
};

