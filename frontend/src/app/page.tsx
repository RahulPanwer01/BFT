import Link from "next/link";
import { HeroBanner } from "../components/hero-banner";
import { FilterSidebar } from "../components/filter-sidebar";
import { ProductCard } from "../components/product-card";
import { getCategories, getFeaturedProducts, getHomeSections } from "../lib/site-data";

export default function HomePage() {
  const sections = getHomeSections();
  const hero = sections.find((section) => section.type === "hero");
  const banner = sections.find((section) => section.type === "banner");
  const featuredCategories = getCategories().filter((category) => category.featured && !category.parentSlug);
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[250px,1fr]">
      <FilterSidebar />
      <div className="space-y-8">
        {hero ? <HeroBanner section={hero} /> : null}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="border border-slate-200 bg-white p-4"
            >
              <img src={category.heroImage} alt={category.name} className="h-36 w-full object-cover" />
              <div className="mt-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4A2236]">Category</p>
                <h2 className="text-lg font-black uppercase text-ink">{category.name}</h2>
              </div>
            </Link>
          ))}
        </section>

        {banner ? (
          <section className="grid gap-6 border border-slate-200 bg-[#4A2236] p-8 text-white md:grid-cols-[1.3fr,0.7fr]">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-200">Promotion</p>
              <h2 className="text-4xl font-black uppercase">{banner.title}</h2>
              <p className="max-w-xl text-lg text-orange-100">{banner.subtitle}</p>
              <Link href={banner.ctaHref || "/clearance"} className="inline-flex rounded-md bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#4A2236]">
                {banner.ctaLabel}
              </Link>
            </div>
            <img src={banner.image} alt={banner.title} className="h-full w-full object-cover" />
          </section>
        ) : null}

        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4A2236]">Featured products</p>
              <h2 className="text-3xl font-black uppercase text-ink">Latest wholesale picks</h2>
            </div>
            <Link href="/categories" className="text-sm font-bold uppercase tracking-[0.16em] text-ink">
              View all
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
