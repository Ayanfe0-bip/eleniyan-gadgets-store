
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  ShoppingBag,
  X
} from "lucide-react";
import { getProducts } from "@/lib/products";
import type { ProductCategory } from "@/types/product";

const WHATSAPP_NUMBER = "2349168949315";

const categories: ProductCategory[] = [
  "iPhones",
  "Android Phones",
  "MacBooks",
  "iPads",
  "Phone Accessories",
  "Other Gadgets"
];

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(price);

export default async function ShopPage({
  searchParams
}: ShopPageProps) {
  const params = await searchParams;

  const selectedCategory = categories.find(
    (category) => category === params.category
  );

  const products = await getProducts({
    category: selectedCategory
  });

  const heading = selectedCategory || "All available gadgets";

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#17130b] via-[#090909] to-black px-5 py-20 md:px-12 md:py-28">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 text-sm text-amber-400 transition hover:text-amber-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to collections
          </Link>

          <p className="mb-4 text-xs font-bold tracking-[0.4em] text-amber-400">
            ELENIYAN GADGETS STORE
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-7xl">
            {selectedCategory ? (
              <>
                Explore
                <span className="block text-amber-400">
                  {selectedCategory}.
                </span>
              </>
            ) : (
              <>
                Discover your
                <span className="block text-amber-400">
                  next gadget.
                </span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/60 md:text-lg">
            Choose your preferred model, compare available conditions,
            check prices and select the gadget that suits you.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello Eleniyan Gadgets Store, I would like to make an enquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" />
              Contact us
            </a>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-amber-400 hover:text-amber-400"
            >
              All categories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-12 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.3em] text-amber-400">
              OUR COLLECTION
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              {heading}
            </h2>

            <p className="mt-3 text-sm text-white/50">
              Select a product to view its price, condition and specifications.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/50">
            <ShoppingBag className="h-4 w-4 text-amber-400" />
            {products.length}{" "}
            {products.length === 1 ? "listing" : "listings"}
          </div>
        </div>

        {selectedCategory && (
          <Link
            href="/shop"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white/60 transition hover:border-amber-400 hover:text-amber-400"
          >
            <X className="h-3 w-3" />
            Clear category filter
          </Link>
        )}

        {products.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-20 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10">
              <ShoppingBag className="h-7 w-7 text-amber-400" />
            </div>

            <h3 className="text-2xl font-bold">
              No listings available yet.
            </h3>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/50">
              We are updating this collection. Contact our team
              to ask about the models and prices currently available.
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hello Eleniyan Gadgets Store, please show me the available ${selectedCategory || "gadgets"} and their prices.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-bold text-black transition hover:bg-amber-300"
            >
              Ask about availability
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const primaryImage =
                product.images.find((image) => image.isPrimary) ??
                product.images[0];

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition duration-300 hover:-translate-y-1 hover:border-amber-400/50"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#1b1b1b]">
                    {primaryImage?.url ? (
                      <Image
                        src={primaryImage.url}
                        alt={primaryImage.alt || product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <div className="text-center">
                          <ShoppingBag className="mx-auto h-10 w-10 text-white/20" />
                          <p className="mt-3 text-xs text-white/30">
                            Product image not uploaded
                          </p>
                        </div>
                      </div>
                    )}

                    {product.featured && (
                      <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                      {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-1 text-lg font-bold transition group-hover:text-amber-400">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-xs text-white/40">
                      {product.model} · {product.condition}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-lg font-black text-white">
                        {formatPrice(product.price)}
                      </span>

                      <span className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                        View details
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="border-t border-white/10 bg-[#0d0d0d] px-5 py-12 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-amber-400">
          BUY · SELL · SWAP
        </p>

        <h2 className="mt-4 text-2xl font-black md:text-3xl">
          The gadget you want is one conversation away.
        </h2>

        <p className="mt-3 text-sm text-white/50">
          Eleniyan Gadgets Store · Ibadan, Oyo State, Nigeria
        </p>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber-400 px-7 py-3 text-sm font-bold text-amber-400 transition hover:bg-amber-400 hover:text-black"
        >
          Chat on WhatsApp
          <ArrowRight className="h-4 w-4" />
        </a>
      </section>
    </main>
  );
        }
