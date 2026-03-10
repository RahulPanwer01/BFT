import Link from "next/link";
import { getCategories } from "../../lib/site-data";

export default function CategoriesPage() {
  const categories = getCategories().filter((category) => !category.parentSlug);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="space-y-3">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-teal">Catalog</p>
        <h1 className="text-5xl font-black uppercase text-ink">Shop by collection</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`} className="overflow-hidden rounded-[2rem] bg-white p-5 shadow-panel">
            <img src={category.heroImage} alt={category.name} className="h-52 w-full rounded-[1.5rem] object-cover" />
            <div className="mt-5">
              <h2 className="text-2xl font-black uppercase text-ink">{category.name}</h2>
              <p className="mt-3 text-sm text-slate-600">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
