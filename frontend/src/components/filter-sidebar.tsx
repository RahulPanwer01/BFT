import { getCategories } from "../lib/site-data";

export function FilterSidebar({ activeSlug }: { activeSlug?: string }) {
  const categories = getCategories().filter((category) => !category.parentSlug);
  const children = getCategories().filter((category) => category.parentSlug === activeSlug);

  return (
    <aside className="space-y-6 border border-slate-200 bg-white p-0">
      <div>
        <div className="bg-[#4A2236] px-5 py-4 text-sm font-black uppercase tracking-[0.16em] text-white">Categories</div>
        <div className="grid gap-px bg-slate-200">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`bg-white px-5 py-3 text-sm font-semibold ${
                activeSlug === category.slug ? "text-[#4A2236]" : "text-slate-700"
              }`}
            >
              {category.name}
            </a>
          ))}
        </div>
      </div>
      {children.length ? (
        <div className="px-5 pb-5">
          <p className="border-b border-slate-200 pb-3 text-sm font-black uppercase tracking-[0.16em] text-ink">Subcategories</p>
          <div className="mt-3 grid gap-2">
            {children.map((child) => (
              <a key={child.slug} href={`/category/${child.slug}`} className="text-sm text-slate-700 hover:text-[#4A2236]">
                {child.name}
              </a>
            ))}
          </div>
        </div>
      ) : null}
      <div className="border-t border-slate-200 px-5 pb-5 pt-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Trade note</p>
        <p className="mt-2 text-sm text-slate-600">For volume quotes, pallet deals, or export inquiries, contact Butterfly Fashion Trading sales directly.</p>
      </div>
    </aside>
  );
}
