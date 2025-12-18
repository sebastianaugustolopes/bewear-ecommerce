"use client";

import Image from "next/image";
import { useState } from "react";

import Logo from "@/src/components/common/logo";
import { Badge } from "@/src/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";

import SignInForm from "./sign-in-form";
import SignUpForm from "./sign-up-form";

const LoginDesktop = () => {
  const [activeTab, setActiveTab] = useState("sign-in");

  return (
    <div className="relative flex h-screen w-screen bg-gray-100">
      {/* Main Container */}
      <div className="relative flex h-full w-full bg-white">
        {/* Left Side - Forms */}
        <div className="flex w-1/2 flex-col p-16">
          {/* Logo */}
          <div className="mb-16">
            <Logo />
          </div>

          {/* Form Content */}
          <div className="flex flex-1 items-center justify-center">
            <div className="w-full max-w-md">
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="mb-8 grid w-full grid-cols-2">
                  <TabsTrigger value="sign-in">Entrar</TabsTrigger>
                  <TabsTrigger value="sign-up">Cadastrar</TabsTrigger>
                </TabsList>
                <TabsContent value="sign-in" className="mt-0">
                  <SignInForm
                    onSwitchToSignUp={() => setActiveTab("sign-up")}
                  />
                </TabsContent>
                <TabsContent value="sign-up" className="mt-0">
                  <SignUpForm
                    onSwitchToSignIn={() => setActiveTab("sign-in")}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Right Side - Image and Marketing Content */}
        <div className="relative flex w-1/2 items-center justify-center overflow-hidden bg-linear-to-br from-gray-50 to-gray-100 p-16">
          <div className="relative h-full w-full max-w-2xl">
            <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/loginpage-desktop-cover.jpg"
                alt="Discovering the Best Furniture for Your Home"
                fill
                className="object-cover"
                priority
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-12">
                <h2 className="mb-4 text-4xl leading-tight font-bold text-white">
                  Descubra os Melhores
                  <br />
                  Produtos para Sua Casa
                </h2>
                <p className="mb-8 text-lg leading-relaxed text-white/90">
                  Nossa prática é projetar ambientes completos excepcionais,
                  construindo comunidades e lugares em situações especiais
                </p>

                {/* Feature badges */}
                <div className="flex gap-4">
                  <Badge className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-sm">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-white">
                      100% Garantia
                    </span>
                  </Badge>
                  <Badge className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-sm">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-white">
                      Entrega Grátis
                    </span>
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginDesktop;
