
"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2
} from "lucide-react";

const WHATSAPP_NUMBER = "2349168949315";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(price);

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    isLoaded,
    updateQuantity,
    removeFromCart
  } = useCart();

  const checkoutMessage = [
    "Hello Eleniyan Gadgets Store.",
    "",
    "I would like to place an order:",
    "",
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.product.name}\n   Quantity: ${item.quantity}\n   Unit price: ${formatPrice(item.product.price)}\n   Amount: ${formatPrice(item.product.price * item.quantity)}`
    ),
    "",
    `Total items: ${itemCount}`,
    `Order subtotal: ${formatPrice(subtotal)}`,
    "",
    "Please confirm product availability, delivery charges and payment details."
  ].join("\n");

  const checkoutLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      checkoutMessage
    )}`;

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] text-white">
        <p className="text-sm text-white/50">
          Loading your shopping cart...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="border-b border-white/10 bg-black px-5 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-lg font-black">
            ELENIYAN<span className="text-amber-400">.</span>
          </Link>

          <Link
            href="/shop"
            className="flex items-center gap-2 text-sm text-white/60 transition hover:text-amber-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-16">
        <div className="mb-10">
          <p className="text-xs font-bold tracking-[0.3em] text-amber-400">
            YOUR SELECTION
          </p>

          <h1 className="mt-3 text-3xl font-black md:text-5xl">
            Shopping cart
          </h1>

          <p className="mt-3 text-sm text-white/50">
            Review your gadgets before placing your order.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10">
              <ShoppingBag className="h-8 w-8 text-amber-400" />
            </div>

            <h2 className="mt-7 text-2xl font-black">
              Your cart is empty.
            </h2>

            <p className="mt-3 text-sm text-white/50">
              Discover gadgets and add your favourites to your cart.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-black text-black transition hover:bg-amber-300"
            >
              Explore gadgets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-4">
              {items.map((item) => {
                const product = item.product;
                const image =
                  product.images.find((entry) => entry.isPrimary) ??
                  product.images[0];

                return (
                  <article
                    key={product.id}
                    className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#111] p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#1c1c1c] sm:h-32 sm:w-32 sm:flex-shrink-0">
                      {image?.url ? (
                        <img
                          src={image.url}
                          alt={image.alt || product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <ShoppingBag className="h-8 w-8 text-white/20" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                        {product.category}
                      </p>

                      <h2 className="mt-2 text-lg font-bold">
                        {product.name}
                      </h2>

                      <p className="mt-1 text-xs text-white/40">
                        {product.condition} · {product.brand}
                      </p>

                      <p className="mt-3 font-black text-amber-400">
                        {formatPrice(product.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <div className="flex items-center gap-3 rounded-full border border-white/10 px-3 py-2">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() =>
                            updateQuantity(product.id, item.quantity - 1)
                          }
                          className="text-white/60 transition hover:text-amber-400"
                        >
                          <Minus className="h-4 w-4" />
                        </button>

                        <span className="min-w-5 text-center text-sm font-bold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          disabled={item.quantity >= product.stockQuantity}
                          onClick={() =>
                            updateQuantity(product.id, item.quantity + 1)
                          }
                          className="text-white/60 transition hover:text-amber-400 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-sm font-bold">
                          {formatPrice(product.price * item.quantity)}
                        </p>

                        <button
                          type="button"
                          aria-label={`Remove ${product.name} from cart`}
                          onClick={() => removeFromCart(product.id)}
                          className="rounded-full p-2 text-white/40 transition hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="rounded-3xl border border-white/10 bg-[#111] p-6 md:p-7 lg:sticky lg:top-8">
              <h2 className="text-xl font-black">
                Order summary
              </h2>

              <div className="mt-7 space-y-4 border-b border-white/10 pb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">
                    Total products
                  </span>
                  <span className="font-semibold">
                    {itemCount}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-white/50">
                    Subtotal
                  </span>
                  <span className="font-semibold">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-white/50">
                    Delivery
                  </span>
                  <span className="text-xs text-white/40">
                    Confirm on WhatsApp
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between py-6">
                <span className="font-bold">Order total</span>
                <span className="text-2xl font-black text-amber-400">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <a
                href={checkoutLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-amber-400 px-5 py-4 text-sm font-black text-black transition hover:bg-amber-300"
              >
                <MessageCircle className="h-5 w-5" />
                Checkout on WhatsApp
              </a>

              <p className="mt-4 text-center text-[11px] leading-6 text-white/40">
                Your order details will be sent to our WhatsApp.
                Availability, delivery and payment will be confirmed
                by our team.
              </p>

              <Link
                href="/shop"
                className="mt-6 flex items-center justify-center gap-2 text-sm text-white/50 transition hover:text-amber-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
