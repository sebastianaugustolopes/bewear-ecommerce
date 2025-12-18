"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { useAboutModal } from "@/src/contexts/about-modal-context";

import { SocialMediaIcons } from "./social-media-icons";

export const AboutModal = () => {
  const { isOpen, closeModal } = useAboutModal();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeModal]);

  useEffect(() => {
    if (isOpen) {
      // Blocks body scroll when modal is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const target = e.target as HTMLElement;
      if (containerRef.current === target) {
        closeModal();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", onClick);
    }
    return () => document.removeEventListener("mousedown", onClick);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
    typeof document !== "undefined" &&
    createPortal(
      <div
        ref={containerRef}
        className="animate-in fade-in fixed inset-0 z-9999 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm duration-200"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          margin: 0,
          padding: "1rem",
        }}
      >
        <div className="animate-in zoom-in-95 w-full max-w-md duration-300">
          {/* Modal content */}
          <div className="flex max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900">
            {/* Hero Section */}
            <div className="relative shrink-0 bg-linear-to-br from-gray-900 via-gray-800 to-black px-8 pt-10 pb-12">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                    backgroundSize: "40px 40px",
                  }}
                ></div>
              </div>

              {/* Content */}
              <div className="relative text-center">
                <div className="mb-4 inline-flex h-20 w-20 transform items-center justify-center rounded-2xl bg-white shadow-xl transition-transform duration-300 hover:scale-110">
                  <span className="text-4xl font-black text-black">B</span>
                </div>
                <h2 className="mb-2 text-3xl font-black tracking-tight text-white">
                  BEWEAR
                </h2>
                <p className="text-sm text-gray-300">Estilo que Veste Você</p>
              </div>
            </div>

            {/* Content Section */}
            <div className="min-h-0 flex-1 overflow-y-auto p-8">
              <div className="space-y-6">
                {/* Description */}
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Sobre Nós
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    A BEWEAR é uma marca comprometida em trazer os melhores
                    produtos de moda e estilo para você. Com qualidade premium e
                    preços acessíveis, buscamos transformar sua forma de se
                    vestir.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    Somos apaixonados por inovação, sustentabilidade e
                    satisfação do cliente. Cada peça é cuidadosamente
                    selecionada para garantir sua satisfação.
                  </p>
                </div>

                {/* Social Networks */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800/50">
                  <h3 className="mb-4 text-center text-sm font-semibold text-gray-900 dark:text-white">
                    Conecte-se Conosco
                  </h3>
                  <div className="flex justify-center">
                    <SocialMediaIcons
                      size="md"
                      iconClassName="hover:shadow-lg dark:border-gray-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body,
    )
  );
};
