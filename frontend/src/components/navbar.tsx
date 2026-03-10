import Link from "next/link";
import { getNavigation } from "../lib/site-data";
import { MegaMenu } from "./mega-menu";

export function Navbar() {
  const nav = getNavigation();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-[#4A2236] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs">
          <p>Welcome to Butterfly Fashion Trading</p>
          <div className="flex items-center gap-4">
            <Link href="/register">Register</Link>
            <Link href="/login">Log in</Link>
            <Link href="/contact">Contact us</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-5">
        <Link href="/" className="min-w-[220px] text-2xl font-black uppercase tracking-[0.18em] text-ink">
          Butterfly Fashion Trading
        </Link>
        <form className="hidden flex-1 items-center gap-3 lg:flex">
          <input
            type="search"
            placeholder="Search the catalog"
            className="h-12 w-full rounded-md border border-slate-300 bg-slate-50 px-4 text-sm text-slate-700"
          />
          <button type="submit" className="h-12 rounded-md bg-[#4A2236] px-5 text-sm font-bold uppercase tracking-[0.12em] text-white">
            Search
          </button>
        </form>
        <div className="ml-auto flex items-center gap-5 text-sm font-semibold text-ink">
          <Link href="/login">My account</Link>
          <Link href="/cart">Shopping cart</Link>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-3">
          <p className="hidden min-w-[220px] text-sm font-black uppercase tracking-[0.16em] text-[#4A2236] lg:block">Categories</p>
          <nav className="flex flex-wrap items-center gap-6">
          {nav.map((item) =>
            item.children ? (
              <MegaMenu key={item.href} item={item} />
            ) : (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink transition hover:text-[#4A2236]">
                {item.label}
              </Link>
            )
          )}
          </nav>
        </div>
      </div>
    </header>
  );
}
