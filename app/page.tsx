import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Laptop,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tablet,
  Truck,
  Zap
} from "lucide-react";

const categories = [
  {
    name: "Smartphones",
    description: "Discover your next upgrade",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85",
    icon: Smartphone
  },
  {
    name: "MacBooks",
    description: "Power meets sophistication",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85",
    icon: Laptop
  },
  {
    name: "iPads",
    description: "Creativity without limits",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=85",
    icon: Tablet
  },
  {
    name: "Accessories",
    description: "Complete your setup",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85",
    icon: Headphones
  }
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Quality-focused selection",
    description: "Carefully selected gadgets and accessories"
  },
  {
    icon: Truck,
    title: "Delivery arrangements",
    description: "Discuss delivery options when ordering"
  },
  {
    icon: Zap,
    title: "Personal assistance",
    description: "Speak with us directly on WhatsApp"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="border-b border-white/10 bg-[#11100e] px-4 py-2 text-center">
        <p className="text-[9px] font-medium tracking-[0.2em] text-[#d7bd83] sm:text-[10px]">
          ELENIYAN GADGETS STORE · IBADAN, NIGERIA
        </p>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/95 backdrop-blur-xl">
        <div className="section-container flex h-[76px] items-center justify-between">
          <a href="/" className="flex flex-col">
            <span className="text-[17px] font-black tracking-[0.16em]">
              ELENIYAN
            </span>
            <span className="text-[8px] tracking-[0.42em] text-[#c9a45c]">
              GADGETS STORE
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            <a href="#home" className="text-xs text-white/75 transition hover:text-[#e8ce91]">
              Home
            </a>
            <a href="#categories" className="text-xs text-white/75 transition hover:text-[#e8ce91]">
              Collections
            </a>
            <a href="#about" className="text-xs text-white/75 transition hover:text-[#e8ce91]">
              About us
            </a>
            <a href="#contact" className="text-xs text-white/75 transition hover:text-[#e8ce91]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="hidden text-white/80 transition hover:text-[#e8ce91] sm:block"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-2 border border-[#c9a45c]/60 px-4 py-3 text-[9px] font-bold tracking-[0.15em] text-[#e8ce91] transition hover:bg-[#c9a45c] hover:text-black sm:flex"
            >
              CONTACT US
              <ArrowUpRight size={14} />
            </a>

            <button aria-label="Open menu" className="text-white md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <section id="home" className="relative min-h-[650px] overflow-hidden sm:min-h-[730px]">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.75) 48%, rgba(5,5,5,0.2) 100%), url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=2000&q=90')"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/20" />

        <div className="section-container relative z-10 flex min-h-[650px] items-center py-20 sm:min-h-[730px]">
          <div className="max-w-[720px] animate-fade-up">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#c9a45c]" />
              <span className="section-label">
                THE ART OF PREMIUM TECHNOLOGY
              </span>
            </div>

            <h1 className="max-w-[700px] text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
              Technology.
              <br />
              Elegance.
              <br />
              <span className="gold-text">Excellence.</span>
            </h1>

            <p className="mt-7 max-w-[430px] text-sm leading-7 text-white/65 sm:text-base">
              Explore a world of premium smartphones, MacBooks, tablets and
              accessories. Find technology that complements your lifestyle.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#categories" className="premium-button">
                Explore collection
                <ArrowRight size={16} />
              </a>

              <a
                href="https://wa.me/2349168949315"
                target="_blank"
                rel="noreferrer"
                className="outline-button"
              >
                Speak to us
              </a>
            </div>

            <div className="mt-16 flex items-center gap-4 text-[10px] tracking-[0.2em] text-white/45">
              <span className="h-px w-10 bg-[#c9a45c]" />
              DISCOVER SOMETHING EXCEPTIONAL
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] tracking-[0.2em] text-white/50 sm:flex">
          SCROLL TO DISCOVER
          <ArrowDown size={14} />
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d0d0c]">
        <div className="section-container grid grid-cols-1 gap-8 py-9 sm:grid-cols-3 sm:gap-5">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#c9a45c]/30 text-[#d9bd82]">
                  <Icon size={21} strokeWidth={1.4} />
                </div>

                <div>
                  <h3 className="text-xs font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-white/45">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="categories" className="section-container py-24 sm:py-32">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="section-label">EXPLORE OUR WORLD</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Discover the collection<span className="gold-text">.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/45">
              Explore technology designed to inspire, perform and elevate
              everyday experiences.
            </p>
          </div>

          <span className="text-xs tracking-widest text-[#c9a45c]">
            FOUR SIGNATURE CATEGORIES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <a
                href="#contact"
                key={category.name}
                className="group relative min-h-[340px] overflow-hidden border border-white/10 bg-[#111] sm:min-h-[430px]"
              >
                <img
                  src={category.image}
                  alt={`${category.name} collection`}
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center border border-white/30 bg-black/20 text-white backdrop-blur-sm">
                  <Icon size={20} strokeWidth={1.4} />
                </div>

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 sm:p-8">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] text-[#e8ce91]">
                      COLLECTION 0{index + 1}
                    </span>
                    <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/60">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition group-hover:border-[#c9a45c] group-hover:bg-[#c9a45c] group-hover:text-black">
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#11100e] py-20 sm:py-28">
        <div className="section-container grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label">THE ELENIYAN EXPERIENCE</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              More than gadgets.
              <br />
              <span className="gold-text">A better experience.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-8 text-white/55">
              We believe choosing technology should feel as exceptional as
              using it. Explore our collections and speak with our team for
              product availability, pricing and delivery arrangements.
            </p>
            <a
              href="https://wa.me/2349168949315"
              target="_blank"
              rel="noreferrer"
              className="premium-button mt-8"
            >
              Talk to our team
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="relative min-h-[320px] overflow-hidden border border-[#c9a45c]/20 sm:min-h-[430px]">
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85"
              alt="Premium laptop technology"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-7 left-7">
              <p className="text-[10px] tracking-[0.25em] text-[#e8ce91]">
                TECHNOLOGY WITHOUT COMPROMISE
              </p>
              <p className="mt-2 text-xl font-semibold">
                Find your next upgrade.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-container py-20 text-center sm:py-28">
        <p className="section-label">YOUR NEXT UPGRADE STARTS HERE</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Discover the technology you've been looking for.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
          Contact Eleniyan Gadgets Store for current products, specifications,
          prices and availability.
        </p>
        <a
          href="https://wa.me/2349168949315"
          target="_blank"
          rel="noreferrer"
          className="premium-button mt-8"
        >
          Chat on WhatsApp
          <ArrowUpRight size={16} />
        </a>
      </section>

      <footer id="contact" className="border-t border-white/10 bg-[#050505]">
        <div className="section-container grid gap-12 py-14 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="text-xl font-black tracking-[0.15em]">
              ELENIYAN
            </p>
            <p className="mt-1 text-[9px] tracking-[0.4em] text-[#c9a45c]">
              GADGETS STORE
            </p>
            <p className="mt-5 max-w-xs text-xs leading-7 text-white/45">
              Premium technology. Exceptional experiences. Your gadget
              destination in Ibadan, Nigeria.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#e8ce91]">
              EXPLORE
            </h3>
            <div className="mt-5 flex flex-col gap-4 text-xs text-white/55">
              <a href="#home" className="hover:text-white">Home</a>
              <a href="#categories" className="hover:text-white">Collections</a>
              <a href="#about" className="hover:text-white">About us</a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-widest text-[#e8ce91]">
              GET IN TOUCH
            </h3>
            <p className="mt-5 text-xs text-white/55">
              Ibadan, Oyo State, Nigeria
            </p>
            <a
              href="https://wa.me/2349168949315"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white transition hover:text-[#e8ce91]"
            >
              WhatsApp: 09168949315
              <ArrowUpRight size={15} />
            </a>
            <p className="mt-4 text-xs text-white/55">
              X: @Bigwavee00
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <div className="section-container flex flex-col justify-between gap-3 text-[10px] text-white/35 sm:flex-row">
            <p>© {new Date().getFullYear()} Eleniyan Gadgets Store. All rights reserved.</p>
            <p>Designed for a premium technology experience.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
