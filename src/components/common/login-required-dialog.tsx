"use client";

import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";

interface LoginRequiredDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const LoginRequiredDialog = ({
  open,
  onOpenChange,
}: LoginRequiredDialogProps) => {
  const router = useRouter();

  const handleConfirm = () => {
    onOpenChange(false);
    router.push("/authentication");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Login necessário</DialogTitle>
          <DialogDescription>
            Você precisa fazer login para continuar com esta operação. Deseja
            ser redirecionado para a página de autenticação?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm}>Fazer login</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

