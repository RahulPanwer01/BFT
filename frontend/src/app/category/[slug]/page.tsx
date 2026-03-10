import { notFound } from "next/navigation";
import { FilterSidebar } from "../../../components/filter-sidebar";
import { Pagination } from "../../../components/pagination";
import { ProductCard } from "../../../components/product-card";
import { getCategoryBySlug, getCategoryChildren, getCategoryProducts } from "../../../lib/site-data";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const products = getCategoryProducts(category.slug);
  const children = getCategoryChildren(category.slug);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[250px,1fr]">
      <FilterSidebar activeSlug={category.slug} />
      <div className="space-y-8">
        <section className="border border-slate-200 bg-white">
          <div className="grid gap-6 p-6 md:grid-cols-[1.3fr,0.7fr]">
            <div className="space-y-4">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#4A2236]">Category</p>
              <h1 className="text-4xl font-black uppercase text-ink">{category.name}</h1>
              <p className="max-w-2xl text-slate-600">{category.description}</p>
              {children.length ? (
                <div className="flex flex-wrap gap-3">
                  {children.map((child) => (
                    <a key={child.slug} href={`/category/${child.slug}`} className="border border-slate-300 px-4 py-2 text-sm font-bold text-ink">
                      {child.name}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <img src={category.heroImage} alt={category.name} className="h-full w-full object-cover" />
          </div>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-white px-5 py-4">
          <div className="text-sm text-slate-600">Displaying {products.length} product(s)</div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <label className="flex items-center gap-2">
              Sort by
              <select className="border border-slate-300 px-3 py-2">
                <option>Position</option>
                <option>Name</option>
              </select>
            </label>
            <label className="flex items-center gap-2">
              Display
              <select className="border border-slate-300 px-3 py-2">
                <option>12</option>
                <option>24</option>
              </select>
            </label>
          </div>
        </section>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
        <Pagination page={1} totalPages={1} />
      </div>
    </div>
  );
}
