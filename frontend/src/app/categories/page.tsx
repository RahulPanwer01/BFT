import Link from "next/link";
import { FilterSidebar } from "../../components/filter-sidebar";
import { getCategories } from "../../lib/site-data";

export default function CategoriesPage() {
  const categories = getCategories().filter((category) => !category.parentSlug);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[250px,1fr]">
      <FilterSidebar />
      <div className="space-y-6">
        <div className="border border-slate-200 bg-white p-6">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#4A2236]">Catalog</p>
          <h1 className="mt-2 text-4xl font-black uppercase text-ink">All categories</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="border border-slate-200 bg-white p-4">
              <img src={category.heroImage} alt={category.name} className="h-40 w-full object-cover" />
              <div className="mt-4">
                <h2 className="text-xl font-black uppercase text-ink">{category.name}</h2>
                <p className="mt-3 text-sm text-slate-600">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
