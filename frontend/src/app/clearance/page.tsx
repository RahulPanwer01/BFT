import { ProductCard } from "../../components/product-card";
import { getClearanceProducts } from "../../lib/site-data";

export default function ClearancePage() {
  const products = getClearanceProducts();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="border border-slate-200 bg-[#4A2236] p-8 text-white">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-200">Clearance</p>
        <h1 className="mt-3 text-5xl font-black uppercase">Clearance pricing, mixed lots, and promotional buys</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
