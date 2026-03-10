import Link from "next/link";
import { getNavigation } from "../lib/site-data";
import { MegaMenu } from "./mega-menu";

export function Navbar() {
  const nav = getNavigation();

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-xl font-black uppercase tracking-[0.2em] text-ink">
          Butterfly Fashion
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) =>
            item.children ? (
              <MegaMenu key={item.href} item={item} />
            ) : (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink transition hover:text-teal">
                {item.label}
              </Link>
            )
          )}
        </nav>
        <div className="flex items-center gap-4 text-sm font-semibold text-ink">
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
          <Link href="/cart" className="rounded-full bg-ink px-4 py-2 text-sand">
            Cart
          </Link>
        </div>
      </div>
    </header>
  );
}
