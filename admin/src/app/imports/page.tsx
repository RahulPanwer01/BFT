export default function ImportsAdminPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-black uppercase">Bulk CSV Import</h2>
      <div className="rounded-[2rem] bg-white p-8 shadow-lg">
        <p className="max-w-2xl text-slate-600">
          Upload normalized CSV exports from sourcing or merchandising pipelines to create or update fashion products, categories, and inventory in bulk.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input type="file" className="rounded-[1.5rem] border border-dashed border-slate-300 p-6" />
          <div className="rounded-[1.5rem] bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-700">Expected columns</p>
            <p className="mt-2 text-sm text-slate-500">sku, name, slug, categorySlug, price, inventory, imageUrls, attributes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
