import { getAdminProducts } from "../../lib/data";

export default function ProductsAdminPage() {
  const products = getAdminProducts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-4xl font-black uppercase">Products</h2>
        <button className="rounded-full bg-surface px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white">
          Add product
        </button>
      </div>
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-lg">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Inventory</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-slate-100">
                <td className="px-6 py-4 font-semibold">{product.sku}</td>
                <td className="px-6 py-4">{product.name}</td>
                <td className="px-6 py-4">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4">{product.inventory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
