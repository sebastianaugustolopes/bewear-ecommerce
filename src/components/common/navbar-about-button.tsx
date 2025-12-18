"use client";

import { useAboutModal } from "@/src/contexts/about-modal-context";

export const NavbarAboutButton = () => {
  const { openModal } = useAboutModal();

  return (
    <button
      onClick={openModal}
      className="group relative text-sm font-medium text-gray-700 transition-all duration-200 hover:scale-105 hover:text-black dark:text-gray-300 dark:hover:text-white"
    >
      Sobre
      <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-black transition-all duration-200 group-hover:w-full dark:bg-white" />
    </button>
  );
};
