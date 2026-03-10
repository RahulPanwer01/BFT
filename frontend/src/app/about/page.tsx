export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <p className="text-xs font-black uppercase tracking-[0.3em] text-[#4A2236]">About us</p>
      <h1 className="text-5xl font-black uppercase text-ink">Built for wholesale buyers who need dense category access and fast reordering.</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-slate-200 bg-white p-8">
          <h2 className="text-2xl font-black uppercase">Category-first navigation</h2>
          <p className="mt-4 text-slate-600">
            Butterfly Fashion Trading organizes the catalog around practical retail departments, persistent side navigation, and fast access to high-turn product groups.
          </p>
        </div>
        <div className="border border-slate-200 bg-white p-8">
          <h2 className="text-2xl font-black uppercase">Wholesale-ready operations</h2>
          <p className="mt-4 text-slate-600">
            The platform supports large category trees, account flows, quote-style ordering, clearance programs, and administrative control for inventory and imports.
          </p>
        </div>
      </div>
    </div>
  );
}
