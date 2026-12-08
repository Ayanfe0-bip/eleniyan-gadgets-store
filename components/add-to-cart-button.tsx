
"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const unavailable =
    product.status !== "Available" ||
    product.stockQuantity < 1;

  function handleAddToCart() {
    if (unavailable) return;

    addToCart(product);
    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1800);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={unavailable}
      className={`flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 font-black transition ${
        unavailable
          ? "cursor-not-allowed bg-white/10 text-white/40"
          : added
            ? "bg-green-500 text-white"
            : "bg-white text-black hover:bg-amber-300"
      }`}
    >
      {unavailable ? (
        <>
          <ShoppingCart className="h-5 w-5" />
          Currently unavailable
        </>
      ) : added ? (
        <>
          <Check className="h-5 w-5" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingCart className="h-5 w-5" />
          Add to Cart
        </>
      )}
    </button>
  );
}
