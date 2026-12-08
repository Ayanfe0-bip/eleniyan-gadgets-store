
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Truck
} from "lucide-react";
import { getProductBySlug } from "@/lib/products";
import AddToCartButton from "@/components/add-to-cart-button";

const WHATSAPP_NUMBER = "2349168949315";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(price);

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailsPage({
  params
}: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryImage =
    product.images.find((image) => image.isPrimary) ??
    product.images[0];

  const otherImages = product.images.filter(
    (image) => image.id !== primaryImage?.id
  );

  const whatsappMessage = [
    "Hello Eleniyan Gadgets Store.",
    "",
    "I am interested in this product:",
    `Product: ${product.name}`,
    `Brand: ${product.brand}`,
    `Model: ${product.model}`,
    `Condition: ${product.condition}`,
    `Price: ${formatPrice(product.price)}`,
    "",
    "Please confirm availability and delivery details."
  ].join("\n");

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="border-b border-white/10 bg-black px-5 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="text-lg font-black tracking-tight"
          >
            ELENIYAN<span className="text-amber-400">.</span>
          </Link>

          <Link
            href="/shop"
            className="flex items-center gap-2 text-sm text-white/60 transition hover:text-amber-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/40">
          <Link href="/" className="hover:text-amber-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-amber-400">
            Shop
          </Link>
          <span>/</span>
          <span className="text-amber-400">{product.category}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#151515]">
              {primaryImage?.url ? (
                <Image
                  src={primaryImage.url}
                  alt={primaryImage.alt || product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-white/30">
                  <ShoppingBag className="h-14 w-14" />
                  <p className="mt-4 text-sm">
                    Product photo coming soon
                  </p>
                </div>
              )}

              {product.featured && (
                <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-black">
                  Featured product
                </span>
              )}
            </div>

            {otherImages.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {otherImages.slice(0, 4).map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#151515]"
                  >
                    <Image
                      src={image.url}
                      alt={image.alt || product.name}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
              {product.category}
            </p>

            <h1 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-sm text-white/50">
              {product.brand} · {product.model}
            </p>

            <div className="mt-8 border-y border-white/10 py-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                Store price
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="text-3xl font-black text-amber-400 md:text-4xl">
                  {formatPrice(product.price)}
                </span>

                {product.previousPrice &&
                  product.previousPrice > product.price && (
                    <span className="text-lg text-white/30 line-through">
                      {formatPrice(product.previousPrice)}
                    </span>
                  )}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-xs">
                <span className="rounded-full border border-white/10 px-4 py-2 text-white/70">
                  {product.condition}
                </span>

                <span className="rounded-full border border-white/10 px-4 py-2 text-white/70">
                  {product.stockQuantity > 0
                    ? `${product.stockQuantity} in stock`
                    : "Availability on request"}
                </span>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-bold">Product description</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-8 text-white/60">
                {product.description}
              </p>
            </div>

            <div className="mt-9 space-y-3">
              <AddToCartButton product={product} />

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-full border border-amber-400 px-7 py-4 font-bold text-amber-400 transition hover:bg-amber-400 hover:text-black"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire on WhatsApp
              </a>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
                <p className="mt-3 text-xs font-bold">
                  Product information
                </p>
                <p className="mt-1 text-[11px] leading-5 text-white/40">
                  Ask us to confirm device condition and availability.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Truck className="h-5 w-5 text-amber-400" />
                <p className="mt-3 text-xs font-bold">
                  Delivery enquiries
                </p>
                <p className="mt-1 text-[11px] leading-5 text-white/40">
                  Confirm delivery options and charges with our team.
                </p>
              </div>
            </div>

            {product.specifications.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-black">
                  Technical specifications
                </h2>

                <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {product.specifications.map((specification, index) => (
                    <div
                      key={`${specification.label}-${index}`}
                      className="flex justify-between gap-5 py-4 text-sm"
                    >
                      <span className="text-white/40">
                        {specification.label}
                      </span>
                      <span className="text-right font-semibold text-white/90">
                        {specification.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center">
        <p className="text-xs tracking-widest text-white/40">
          ELENIYAN GADGETS STORE
        </p>
        <p className="mt-2 text-xs font-bold text-amber-400">
          BUY · SELL · SWAP
        </p>
      </footer>
    </main>
  );
                }
