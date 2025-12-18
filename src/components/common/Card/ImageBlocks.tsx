import Image from "next/image";
import Link from "next/link";

import { Card } from "@/src/components/ui/card";

interface ImageBlocksProps {
  isMobile?: boolean;
}

const ImageBlocks = ({ isMobile = false }: ImageBlocksProps) => {
  return (
    <>
      {/* Banner Principal */}
      <Link href="/category/tnis" className="group">
        <Card
          className={`relative cursor-pointer overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 transition-all duration-300 ${
            isMobile
              ? "aspect-16/10 rounded-2xl shadow-lg hover:shadow-xl"
              : "row-span-1 min-h-[320px] rounded-3xl shadow-xl hover:shadow-2xl lg:min-h-[380px] hover:scale-[1.02]"
          }`}
        >
          <Image
            src="/banner.jpg"
            alt="Banner Nike - Nova Coleção"
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
            sizes={isMobile ? "100vw" : "(min-width: 1024px) 50vw, 100vw"}
            priority
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Hover label */}
          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border border-white/20">
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                Ver Coleção Completa
              </span>
              <svg
                className="w-4 h-4 text-gray-900 dark:text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </Card>
      </Link>

      {/* Grade de 3 Imagens Pequenas */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
        {[
          { src: "/desktop-banner-02.jpg", alt: "Tênis Performance" },
          { src: "/desktop-banner-03.jpg", alt: "Tênis Lifestyle" },
          { src: "/desktop-banner-04.jpg", alt: "Tênis Running" },
        ].map((item, index) => (
          <Link key={index} href="/category/tnis" className="group">
            <Card
              className={`relative aspect-square cursor-pointer overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 transition-all duration-300 ${
                isMobile
                  ? "rounded-xl shadow-md hover:shadow-lg"
                  : "rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 lg:rounded-2xl"
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                sizes={isMobile ? "33vw" : "(min-width: 1024px) 20vw, 33vw"}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              
              {/* Corner indicator */}
              <div className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100">
                <svg
                  className="w-4 h-4 text-gray-900 dark:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
};

export default ImageBlocks;