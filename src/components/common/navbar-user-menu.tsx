"use client";

import { ChevronDown, LogIn, LogOut, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar";
import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

export const NavbarUserMenu = () => {
  const { data: session } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  if (session?.user) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            className="flex h-10 items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-full px-3"
          >
            <Avatar className="h-8 w-8 ring-2 ring-gray-200 dark:ring-gray-700 transition-all hover:ring-black dark:hover:ring-white">
              <AvatarImage src={session?.user?.image as string} />
              <AvatarFallback className="bg-linear-to-br from-black to-gray-700 dark:from-white dark:to-gray-300 text-sm font-semibold text-white dark:text-black">
                {session?.user?.name?.split(" ")?.[0]?.[0]}
                {session?.user?.name?.split(" ")?.[1]?.[0]}
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="h-4 w-4 text-gray-600 dark:text-gray-400" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="end" 
          className="w-64 backdrop-blur-xl bg-white/95 dark:bg-black/95 border-gray-200/50 dark:border-gray-800/50 shadow-2xl"
        >
          {/* User Info Section */}
          <div className="px-3 py-3">
            <div className="flex items-center gap-3 mb-2">
              <Avatar className="h-12 w-12 ring-2 ring-gray-200 dark:ring-gray-700">
                <AvatarImage src={session?.user?.image as string} />
                <AvatarFallback className="bg-linear-to-br from-black to-gray-700 dark:from-white dark:to-gray-300 text-white dark:text-black font-semibold">
                  {session?.user?.name?.split(" ")?.[0]?.[0]}
                  {session?.user?.name?.split(" ")?.[1]?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                  {session?.user?.name}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                  {session?.user?.email}
                </p>
              </div>
            </div>
          </div>
          
          <DropdownMenuSeparator className="bg-gray-200/50 dark:bg-gray-800/50" />
          
          {/* Menu Items */}
          
          
          <DropdownMenuItem asChild className="cursor-pointer focus:bg-gray-100 dark:focus:bg-gray-800">
            <Link
              href="/my-orders"
              className="flex items-center gap-3 px-3 py-2"
            >
              <div className="h-9 w-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <ShoppingBag className="h-4 w-4 text-gray-700 dark:text-gray-300" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Meus Pedidos</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Ver histórico</p>
              </div>
            </Link>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator className="bg-gray-200/50 dark:bg-gray-800/50" />
          
          <DropdownMenuItem
            onClick={handleSignOut}
            className="cursor-pointer focus:bg-red-50 dark:focus:bg-red-950 text-red-600 dark:text-red-400"
          >
            <div className="flex items-center gap-3 px-3 py-2 w-full">
              <div className="h-9 w-9 rounded-lg bg-red-50 dark:bg-red-950 flex items-center justify-center">
                <LogOut className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Sair da Conta</p>
                <p className="text-xs opacity-80">Desconectar-se</p>
              </div>
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button 
      asChild 
      size="sm"
      className="bg-primary hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 dark:text-black transition-all hover:scale-105 shadow-sm"
    >
      <Link href="/authentication" className="flex items-center gap-2">
        <LogIn className="h-4 w-4" />
        <span className="font-medium">Entrar</span>
      </Link>
    </Button>
  );
};