"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { addProductToCart } from "@/src/actions/add-cart-product";
import { Button } from "@/src/components/ui/button";
import { useRequireAuth } from "@/src/hooks/use-require-auth";
import { LoginRequiredDialog } from "@/src/components/common/login-required-dialog";

interface AddToCartButtonProps {
  productVariantId: string;
  quantity: number;
}

const AddToCartButton = ({
  productVariantId,
  quantity,
}: AddToCartButtonProps) => {
  const queryClient = useQueryClient();
  const { requireAuth, showDialog, setShowDialog } = useRequireAuth();
  
  const { mutate, isPending } = useMutation({
    mutationKey: ["addProductToCart", productVariantId, quantity],
    mutationFn: () =>
      addProductToCart({
        productVariantId,
        quantity,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      if (error.message === "Unauthorized") {
        requireAuth(() => {});
      }
    },
  });

  const handleClick = () => {
    requireAuth(() => {
      mutate();
    });
  };

  return (
    <>
      <Button
        className="rounded-full"
        size="lg"
        variant="outline"
        disabled={isPending}
        onClick={handleClick}
      >
        {isPending && <Loader2 className="animate-spin" />}
        Adicionar à sacola
      </Button>
      <LoginRequiredDialog open={showDialog} onOpenChange={setShowDialog} />
    </>
  );
};

export default AddToCartButton;
