"use client";

import Image from "next/image";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

import SignInWithGoogle from "./sign-in-with-google-button";

const LoginMobile = () => {
  return (
    <div className="fixed inset-0 h-screen w-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/loginpage-mobile-cover.jpg"
        alt="Mobile cover"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/60 to-black/95" />

      {/* Content Container */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom Content */}
        <div className="space-y-6 px-6 pb-8">
          {/* Quote Section */}
          <div className="space-y-3 text-center">
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-white">
              A jornada mais difícil é vencer a si mesmo.
            </h1>
            <p className="text-sm leading-relaxed text-white/80">
              Descubra os melhores produtos para transformar sua casa em um lar
            </p>
          </div>

          {/* Feature Pills */}
          <div className="no-scrollbar aling-center flex justify-center gap-3 overflow-x-auto pb-2">
            <Badge className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 whitespace-nowrap backdrop-blur-md">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-xs font-medium text-white">
                Entrega Rápida
              </span>
            </Badge>
            <Badge className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 whitespace-nowrap backdrop-blur-md">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-xs font-medium text-white">
                Melhor Preço
              </span>
            </Badge>
            <Badge className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 whitespace-nowrap backdrop-blur-md">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="text-xs font-medium text-white">
                100% Seguro
              </span>
            </Badge>
          </div>

          {/* Google Login Button */}
          <div className="space-y-3">
            <SignInWithGoogle />

            {/* Terms and Privacy */}
            <p className="px-4 text-center text-xs leading-relaxed text-white/60">
              Ao continuar, você concorda com nossos{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 text-white/90 underline underline-offset-2 hover:text-white"
              >
                Termos de Uso
              </Button>{" "}
              e{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 text-white/90 underline underline-offset-2 hover:text-white"
              >
                Política de Privacidade
              </Button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginMobile;
