
"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart-provider";

export default function CartLink() {
  const { itemCount, isLoaded } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Shopping cart, ${itemCount} items`}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-amber-400 hover:text-amber-400"
    >
      <ShoppingCart className="h-5 w-5" />

      {isLoaded && itemCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-black text-black">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );
}
