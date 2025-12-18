"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  InfoIcon,
  LogInIcon,
  LogOutIcon,
  MenuIcon,
  PackageIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/src/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import { useAboutModal } from "@/src/contexts/about-modal-context";

import Logo from "./logo";

export const MenuNavigation = () => {
  const { data: session } = authClient.useSession();
  const { openModal } = useAboutModal();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleAboutClick = () => {
    setIsSheetOpen(false);
    openModal();
  };

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full border-gray-200 transition-all duration-200 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          <MenuIcon className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[320px] bg-white p-0 sm:w-[380px] dark:bg-gray-900">
        <SheetHeader className="border-b border-gray-200 p-6 pb-4 dark:border-gray-800">
          {session?.user ? (
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14 overflow-hidden rounded-full ring-2 ring-gray-200 dark:ring-gray-700">
                <AvatarImage
                  src={session?.user?.image as string | undefined}
                  className="h-full w-full object-cover"
                />
                <AvatarFallback className="flex h-full w-full items-center justify-center bg-linear-to-br from-gray-900 to-gray-700 text-lg font-bold text-white dark:from-gray-700 dark:to-gray-900">
                  {session?.user?.name?.split(" ")?.[0]?.[0]}
                  {session?.user?.name?.split(" ")?.[1]?.[0]}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-bold text-gray-900 dark:text-white">
                  {session?.user?.name}
                </h3>
                <p className="truncate text-sm text-gray-600 dark:text-gray-400">
                  {session?.user?.email}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => authClient.signOut()}
                  className="mt-3 w-full rounded-lg text-xs transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
                >
                  <LogOutIcon className="mr-2 h-3.5 w-3.5" />
                  Sair da conta
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-gray-900 to-gray-700 dark:from-gray-700 dark:to-gray-900">
                  <UserIcon className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Bem-vindo!
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Faça login para continuar
                </p>
              </div>
              <Button
                asChild
                className="w-full rounded-lg bg-black hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                <Link href="/authentication">
                  <LogInIcon className="mr-2 h-4 w-4" />
                  Entrar na conta
                </Link>
              </Button>
            </div>
          )}
        </SheetHeader>

        {/* Navigation Links */}
        <nav className="space-y-2 p-4">
          {session?.user && (
            <Link
              href="/my-orders"
              className="group flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition-all duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <PackageIcon className="h-5 w-5 text-gray-600 transition-colors group-hover:text-black dark:text-gray-400 dark:group-hover:text-white" />
              <span className="font-medium">Meus Pedidos</span>
            </Link>
          )}

          <button
            onClick={handleAboutClick}
            className="group flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-700 transition-all duration-200 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <InfoIcon className="h-5 w-5 text-gray-600 transition-colors group-hover:text-black dark:text-gray-400 dark:group-hover:text-white" />
            <span className="font-medium">Sobre</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="absolute right-0 bottom-0 left-0 border-t border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-800/50">
          <div className="mb-2 flex items-center justify-center gap-2">
            <Logo />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
