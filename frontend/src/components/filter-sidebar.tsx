import { getCategories } from "../lib/site-data";

export function FilterSidebar({ activeSlug }: { activeSlug?: string }) {
  const categories = getCategories().filter((category) => !category.parentSlug);

  return (
    <aside className="space-y-6 rounded-[2rem] bg-white p-6 shadow-panel">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-teal">Filters</p>
        <h3 className="mt-2 text-2xl font-black uppercase text-ink">Collections</h3>
      </div>
      <div className="grid gap-3">
        {categories.map((category) => (
          <a
            key={category.slug}
            href={`/category/${category.slug}`}
            className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
              activeSlug === category.slug ? "bg-ink text-sand" : "bg-sand text-ink"
            }`}
          >
            {category.name}
          </a>
        ))}
      </div>
      <div className="rounded-[1.5rem] bg-sand p-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Trade note</p>
        <p className="mt-2 text-sm text-slate-600">Pricing is optimized for boutique and reseller orders. Contact sales for private-label, export, or mixed-style programs.</p>
      </div>
    </aside>
  );
}
