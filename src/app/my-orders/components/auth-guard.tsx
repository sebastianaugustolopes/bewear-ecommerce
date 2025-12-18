"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { LoginRequiredDialog } from "@/src/components/common/login-required-dialog";

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const { data: session, isPending } = authClient.useSession();
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      setShowDialog(true);
    }
  }, [session, isPending]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <>
        <LoginRequiredDialog open={showDialog} onOpenChange={setShowDialog} />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Verificando autenticação...</p>
          </div>
        </div>
      </>
    );
  }

  return <>{children}</>;
};

