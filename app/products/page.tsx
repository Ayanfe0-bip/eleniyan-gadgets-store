
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Laptop,
  Smartphone,
  Tablet,
  Headphones,
  Watch,
  RefreshCw,
  ShoppingBag,
  Handshake,
  Search
} from "lucide-react";

const categories = [
  {
    name: "iPhones",
    description: "Explore iPhone models, generations and storage options.",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1100&q=90",
    icon: Smartphone,
    number: "01"
  },
  {
    name: "Android Phones",
    description: "Discover Samsung, Google Pixel, Tecno, Infinix, Xiaomi and more.",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1100&q=90",
    icon: Smartphone,
    number: "02"
  },
  {
    name: "MacBooks",
    description: "Explore MacBook Air and MacBook Pro computers.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1100&q=90",
    icon: Laptop,
    number: "03"
  },
  {
    name: "iPads",
    description: "Discover tablets for creativity, productivity and entertainment.",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1100&q=90",
    icon: Tablet,
    number: "04"
  },
  {
    name: "Phone Accessories",
    description: "Chargers, cables, cases, screen protectors and power banks.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1100&q=90",
    icon: Headphones,
    number: "05"
  },
  {
    name: "Other Gadgets",
    description: "Smartwatches, headphones, speakers and more electronics.",
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1100&q=90",
    icon: Watch,
    number: "06"
  }
];

const services = [
  {
    title: "BUY A GADGET",
    subtitle: "Find your next upgrade.",
    description:
      "Browse our gadget collections, ask about available models and place your order.",
    icon: ShoppingBag,
    action: "Enquire about buying",
    message: "Hello Eleniyan Gadgets Store, I want to buy a gadget. Please show me your available products and prices."
  },
  {
    title: "SELL YOUR GADGET",
    subtitle: "Turn your device into value.",
    description:
      "Have a phone, laptop or tablet to sell? Send us its details and photographs for assessment.",
    icon: Handshake,
    action: "Enquire about selling",
    message: "Hello Eleniyan Gadgets Store, I want to sell my gadget. Please tell me how to submit its details for assessment."
  },
  {
    title: "SWAP YOUR GADGET",
    subtitle: "Upgrade through exchange.",
    description:
      "Exchange your current device for another gadget. Any additional payment will be discussed after assessment.",
    icon: RefreshCw,
    action: "Enquire about swapping",
    message: "Hello Eleniyan Gadgets Store, I want to swap my gadget. Please explain your swap process."
  }
];

function whatsappLink(message: string) {
  return `https://wa.me/2349168949315?text=${encodeURIComponent(message)}`;
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/95 backdrop-blur-xl">
        <div className="section-container flex h-[76px] items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="text-[17px] font-black tracking-[0.16em]">
              ELENIYAN
            </span>
            <span className="text-[8px] tracking-[0.42em] text-[#c9a45c]">
              GADGETS STORE
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-xs text-white/65 hover:text-[#e8ce91]">
              Home
            </Link>
            <Link href="/products" className="text-xs text-[#e8ce91]">
              Collections
            </Link>
            <a href="#services" className="text-xs text-white/65 hover:text-[#e8ce91]">
              Buy, Sell & Swap
            </a>
            <a href="#contact" className="text-xs text-white/65 hover:text-[#e8ce91]">
              Contact
            </a>
          </nav>

          <a
            href={whatsappLink("Hello Eleniyan Gadgets Store, I want to make an enquiry.")}
            target="_blank"
            rel="noreferrer"
            className="border border-[#c9a45c] px-4 py-3 text-[9px] font-bold tracking-widest text-[#e8ce91] transition hover:bg-[#c9a45c] hover:text-black"
          >
            CONTACT US
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=2000&q=90"
            alt="Premium smartphone technology"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/35" />
        </div>

        <div className="section-container relative py-24 sm:py-32">
          <p className="section-label">THE ELENIYAN COLLECTION</p>

          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl">
            Find your next
            <br />
            <span className="gold-text">great device.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
            From iPhones and Android smartphones to MacBooks, iPads and
            accessories, explore the technology that fits your lifestyle.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#categories" className="premium-button">
              Explore categories
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="outline-button">
              Buy, sell or swap
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-5 text-[10px] font-semibold tracking-[0.18em] text-[#e8ce91]">
            <span>BUY</span>
            <span className="text-white/30">/</span>
            <span>SELL</span>
            <span className="text-white/30">/</span>
            <span>SWAP</span>
          </div>
        </div>
      </section>

      <section id="categories" className="section-container py-20 sm:py-28">
        <div className="mb-12">
          <p className="section-label">SHOP BY DEPARTMENT</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Explore our categories<span className="gold-text">.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/45">
            Browse our departments and contact us for current models, prices
            and availability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.number}
                className="group overflow-hidden border border-white/10 bg-[#10100f] transition duration-500 hover:border-[#c9a45c]/50"
              >
                <div className="relative h-[260px] overflow-hidden bg-[#171715]">
                  <Image
                    src={category.image}
                    alt={`${category.name} product category`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

                  <span className="absolute left-5 top-5 text-[10px] tracking-[0.2em] text-white/75">
                    DEPARTMENT {category.number}
                  </span>

                  <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center border border-white/40 bg-black/30 text-white backdrop-blur-sm">
                    <Icon size={20} strokeWidth={1.4} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                  <p className="mt-3 min-h-[48px] text-xs leading-6 text-white/45">
                    {category.description}
                  </p>

                  <a
                    href={whatsappLink(`Hello Eleniyan Gadgets Store, please show me your available ${category.name} and their prices.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-bold tracking-[0.14em] text-[#e8ce91]"
                  >
                    ASK ABOUT PRODUCTS
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="services" className="border-y border-white/10 bg-[#10100e] py-20 sm:py-28">
        <div className="section-container">
          <div className="mb-12 text-center">
            <p className="section-label">THREE WAYS TO DO BUSINESS</p>
            <h2 className="mt-5 text-3xl font-semibold sm:text-5xl">
              Buy. Sell. <span className="gold-text">Swap.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
              Whether you are purchasing a new device, selling your current
              gadget or exchanging it for another, we are ready to assist.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="border border-white/10 bg-[#080808] p-7 transition hover:border-[#c9a45c]/50 sm:p-9"
                >
                  <div className="flex h-14 w-14 items-center justify-center border border-[#c9a45c]/40 text-[#e8ce91]">
                    <Icon size={25} strokeWidth={1.4} />
                  </div>

                  <p className="mt-8 text-[10px] tracking-[0.2em] text-[#c9a45c]">
                    SERVICE 0{index + 1}
                  </p>

                  <h3 className="mt-3 text-xl font-bold tracking-wide">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-white/75">
                    {service.subtitle}
                  </p>

                  <p className="mt-4 min-h-[75px] text-xs leading-7 text-white/45">
                    {service.description}
                  </p>

                  <a
                    href={whatsappLink(service.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-bold tracking-widest text-[#e8ce91]"
                  >
                    {service.action.toUpperCase()}
                    <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-container py-20 text-center sm:py-28">
        <p className="section-label">ELENIYAN GADGETS STORE</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
          Your gadget. Your choice. Your upgrade.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50">
          Contact our team in Ibadan for product enquiries, buying, selling
          and gadget exchange.
        </p>

        <a
          href={whatsappLink("Hello Eleniyan Gadgets Store, I would like to make an enquiry.")}
          target="_blank"
          rel="noreferrer"
          className="premium-button mt-8"
        >
          Chat with us
          <ArrowUpRight size={16} />
        </a>
      </section>

      <footer id="contact" className="border-t border-white/10 bg-[#050505]">
        <div className="section-container flex flex-col justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-black tracking-[0.15em]">ELENIYAN GADGETS STORE</p>
            <p className="mt-2 text-[10px] tracking-[0.2em] text-[#c9a45c]">
              BUY • SELL • SWAP
            </p>
            <p className="mt-3 text-xs text-white/40">
              Ibadan, Oyo State, Nigeria
            </p>
          </div>

          <div className="text-xs text-white/50">
            WhatsApp: 09168949315
            <p className="mt-2">X: @Bigwavee00</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-center text-[10px] text-white/35">
          © {new Date().getFullYear()} Eleniyan Gadgets Store. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
