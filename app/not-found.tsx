
import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-5 text-white">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <p className="text-xs font-black tracking-[0.5em] text-amber-400">
          ELENIYAN GADGETS STORE
        </p>

        <h1 className="mt-8 text-8xl font-black tracking-tighter text-white md:text-9xl">
          404<span className="text-amber-400">.</span>
        </h1>

        <h2 className="mt-6 text-2xl font-black md:text-3xl">
          This page is not available.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/50">
          The gadget or page you are looking for may have been
          moved, removed or is no longer available.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-black text-black transition hover:bg-amber-300"
          >
            <Home className="h-4 w-4" />
            Homepage
          </Link>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:border-amber-400 hover:text-amber-400"
          >
            <Search className="h-4 w-4" />
            Browse gadgets
          </Link>
        </div>

        <div className="mt-16 border-t border-white/10 pt-7">
          <p className="text-xs tracking-widest text-white/30">
            BUY · SELL · SWAP
          </p>
          <p className="mt-2 text-[11px] text-white/20">
            Ibadan, Oyo State, Nigeria
          </p>
        </div>
      </div>
    </main>
  );
}
