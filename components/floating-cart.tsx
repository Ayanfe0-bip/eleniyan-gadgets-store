
"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";

export default function FloatingCart() {
  const { itemCount, isLoaded } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Open shopping cart with ${itemCount} items`}
      className="fixed bottom-6 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/40 bg-[#c9a45c] text-black shadow-[0_8px_35px_rgba(201,164,92,0.3)] transition hover:scale-105 hover:bg-[#e8ce91] sm:bottom-8 sm:right-8"
    >
      <ShoppingBag size={22} />

      {isLoaded && itemCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-[#080808] bg-white px-1 text-[10px] font-black text-black">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );
}
