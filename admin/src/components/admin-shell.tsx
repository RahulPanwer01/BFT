import Link from "next/link";

const links = [
  { href: "/", label: "Overview" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/orders", label: "Orders" },
  { href: "/users", label: "Users" },
  { href: "/imports", label: "CSV Import" }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[260px,1fr]">
      <aside className="bg-surface px-6 py-8 text-white">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-amber-300">Admin</p>
        <h1 className="mt-4 text-2xl font-black uppercase">BFT Control</h1>
        <nav className="mt-10 grid gap-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="px-6 py-8">{children}</main>
    </div>
  );
}
