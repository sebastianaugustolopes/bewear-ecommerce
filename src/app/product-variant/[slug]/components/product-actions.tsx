"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { useState } from "react";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { Button } from "@/src/components/ui/button";
import { useRequireAuth } from "@/src/hooks/use-require-auth";
import { LoginRequiredDialog } from "@/src/components/common/login-required-dialog";

import AddToCartButton from "./add-to-cart-button";
import { addProductToCart } from "@/src/actions/add-cart-product";

interface ProductActionsProps {
  productVariantId: string;
}

const ProductActions = ({ productVariantId }: ProductActionsProps) => {
  const [quantity, setQuantity] = useState(1);
  const queryClient = useQueryClient();
  const router = useRouter();
  const { requireAuth, showDialog, setShowDialog } = useRequireAuth();

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const buyNowMutation = useMutation({
    mutationKey: ["addProductToCart", productVariantId, quantity, "buy-now"],
    mutationFn: async () => {
      return await addProductToCart({ productVariantId, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      router.push("/cart/identification");
    },
    onError: (error) => {
      if (error.message === "Unauthorized") {
        requireAuth(() => {});
      }
    },
  });

  const handleBuyNow = () => {
    requireAuth(() => {
      buyNowMutation.mutate();
    });
  };

  return (
    <>
      <div className="px-5">
        <div className="space-y-4">
          <h3 className="font-medium">Quantidade</h3>
          <div className="flex w-[100px] items-center justify-between rounded-lg border">
            <Button size="icon" variant="ghost" onClick={handleDecrement}>
              <MinusIcon />
            </Button>
            <p>{quantity}</p>
            <Button size="icon" variant="ghost" onClick={handleIncrement}>
              <PlusIcon />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col space-y-4 px-5">
        <AddToCartButton
          productVariantId={productVariantId}
          quantity={quantity}
        />
        <Button
          className="rounded-full"
          size="lg"
          onClick={handleBuyNow}
          disabled={buyNowMutation.isPending}
        >
          {buyNowMutation.isPending ? "Processando..." : "Comprar agora"}
        </Button>
      </div>
      <LoginRequiredDialog open={showDialog} onOpenChange={setShowDialog} />
    </>
  );
};

export default ProductActions;
