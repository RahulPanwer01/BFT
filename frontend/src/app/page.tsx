import Link from "next/link";
import { HeroBanner } from "../components/hero-banner";
import { ProductCard } from "../components/product-card";
import { getCategories, getFeaturedProducts, getHomeSections } from "../lib/site-data";

export default function HomePage() {
  const sections = getHomeSections();
  const hero = sections.find((section) => section.type === "hero");
  const banner = sections.find((section) => section.type === "banner");
  const featuredCategories = getCategories().filter((category) => category.featured && !category.parentSlug);
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-6 py-10">
      {hero ? <HeroBanner section={hero} /> : null}

      <section className="grid gap-6 md:grid-cols-3">
        {featuredCategories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="overflow-hidden rounded-[2rem] bg-white p-5 shadow-panel"
          >
            <img src={category.heroImage} alt={category.name} className="h-48 w-full rounded-[1.5rem] object-cover" />
            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Collection</p>
              <h2 className="text-2xl font-black uppercase text-ink">{category.name}</h2>
              <p className="text-sm text-slate-600">{category.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {banner ? (
        <section className="grid gap-6 overflow-hidden rounded-[2rem] bg-[#7F1D1D] p-8 text-white shadow-panel md:grid-cols-[1.3fr,0.7fr]">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-200">Buyer Alert</p>
            <h2 className="text-4xl font-black uppercase">{banner.title}</h2>
            <p className="max-w-xl text-lg text-orange-100">{banner.subtitle}</p>
            <Link href={banner.ctaHref || "/clearance"} className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#7F1D1D]">
              {banner.ctaLabel}
            </Link>
          </div>
          <img src={banner.image} alt={banner.title} className="h-full w-full rounded-[1.5rem] object-cover" />
        </section>
      ) : null}

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Featured</p>
            <h2 className="text-4xl font-black uppercase text-ink">Best-selling fashion lines</h2>
          </div>
          <Link href="/categories" className="text-sm font-bold uppercase tracking-[0.16em] text-ink">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
