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
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">
      <Script id={`product-schema-${product.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="text-sm text-slate-500">
        <span>Home</span> / <span>Products</span> / <span className="text-ink">{product.name}</span>
      </div>
      <section className="grid gap-8 lg:grid-cols-[1fr,0.95fr]">
        <ProductGallery images={product.imageUrls} alt={product.name} />
        <div className="space-y-6 border border-slate-200 bg-white p-8">
          <div className="space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#4A2236]">SKU: {product.sku}</p>
            <h1 className="text-4xl font-black uppercase text-ink">{product.name}</h1>
            <p className="text-lg text-slate-600">{product.shortDescription}</p>
          </div>
          <div className="grid gap-3 border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-3xl font-black text-ink">{product.price > 0 ? `$${product.price.toFixed(2)}` : "Call for pricing"}</p>
              <button className="rounded-md bg-[#4A2236] px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white">
                Add to cart
              </button>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{product.unit}</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-ink">Product description</h2>
            <p className="text-base leading-7 text-slate-700">{product.description}</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-lg font-black uppercase text-ink">Specifications</h2>
            <div className="grid gap-px border border-slate-200 bg-slate-200">
            {Object.entries(product.attributes).map(([key, value]) => (
                <div key={key} className="grid grid-cols-[180px,1fr] bg-white">
                  <p className="border-r border-slate-200 px-4 py-3 text-sm font-bold text-slate-500">{key}</p>
                  <p className="px-4 py-3 text-sm font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="space-y-4 border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-black uppercase text-ink">Customers who bought this item also bought</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {related.map((entry) => (
            <ProductCard key={entry.id} product={entry} />
          ))}
        </div>
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-black uppercase text-ink">Related products</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {related.map((entry) => (
            <ProductCard key={`related-${entry.id}`} product={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
