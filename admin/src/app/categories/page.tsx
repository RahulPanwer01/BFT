import { getAdminCategories } from "../../lib/data";

export default function CategoriesAdminPage() {
  const categories = getAdminCategories();

  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-black uppercase">Categories</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {categories.map((category) => (
          <div key={category.id} className="rounded-[2rem] bg-white p-6 shadow-lg">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">{category.parentSlug ?? "root"}</p>
            <h3 className="mt-3 text-2xl font-black uppercase">{category.name}</h3>
            <p className="mt-3 text-sm text-slate-600">{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
