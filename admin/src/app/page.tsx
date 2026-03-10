import { getAdminCategories, getAdminProducts } from "../lib/data";

export default function AdminHomePage() {
  const products = getAdminProducts();
  const categories = getAdminCategories();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.24em] text-amber-600">Overview</p>
        <h2 className="mt-3 text-4xl font-black uppercase">Butterfly Fashion Trading dashboard</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[2rem] bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Products</p>
          <p className="mt-3 text-4xl font-black">{products.length}</p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Categories</p>
          <p className="mt-3 text-4xl font-black">{categories.length}</p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Low stock items</p>
          <p className="mt-3 text-4xl font-black">{products.filter((product) => product.inventory < 25).length}</p>
        </div>
      </div>
    </div>
  );
}
