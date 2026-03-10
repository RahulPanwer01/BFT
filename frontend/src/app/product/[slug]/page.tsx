import { notFound } from "next/navigation";
import Script from "next/script";
import { ProductGallery } from "../../../components/product-gallery";
import { ProductCard } from "../../../components/product-card";
import { getProductBySlug, getProducts } from "../../../lib/site-data";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const related = getProducts()
    .filter((entry) => entry.categorySlug === product.categorySlug && entry.id !== product.id)
    .slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: product.inventory > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-12">
      <Script id={`product-schema-${product.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="grid gap-8 lg:grid-cols-[1fr,0.95fr]">
        <ProductGallery images={product.imageUrls} alt={product.name} />
        <div className="space-y-6 rounded-[2rem] bg-white p-8 shadow-panel">
          <div className="space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-teal">{product.sku}</p>
            <h1 className="text-5xl font-black uppercase text-ink">{product.name}</h1>
            <p className="text-xl text-slate-600">{product.shortDescription}</p>
          </div>
          <div className="rounded-[1.5rem] bg-sand p-5">
            <p className="text-3xl font-black text-ink">${product.price.toFixed(2)}</p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Per {product.unit}</p>
          </div>
          <p className="text-base leading-7 text-slate-700">{product.description}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(product.attributes).map(([key, value]) => (
              <div key={key} className="rounded-[1.25rem] border border-slate-200 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{key}</p>
                <p className="mt-2 text-sm font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="space-y-6">
        <h2 className="text-3xl font-black uppercase text-ink">Related styles</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {related.map((entry) => (
            <ProductCard key={entry.id} product={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
