"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export const useRequireAuth = () => {
  const { data: session } = authClient.useSession();
  const [showDialog, setShowDialog] = useState(false);

  const requireAuth = (callback: () => void) => {
    if (!session?.user) {
      setShowDialog(true);
      return false;
    }
    callback();
    return true;
  };

  return {
    requireAuth,
    isAuthenticated: !!session?.user,
    showDialog,
    setShowDialog,
  };
};

