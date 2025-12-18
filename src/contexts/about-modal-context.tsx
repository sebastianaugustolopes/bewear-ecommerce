"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface AboutModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const AboutModalContext = createContext<AboutModalContextType | undefined>(
  undefined,
);

export const AboutModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <AboutModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </AboutModalContext.Provider>
  );
};

export const useAboutModal = () => {
  const context = useContext(AboutModalContext);
  if (context === undefined) {
    throw new Error("useAboutModal must be used within AboutModalProvider");
  }
  return context;
};

