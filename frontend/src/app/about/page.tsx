export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <p className="text-xs font-black uppercase tracking-[0.3em] text-teal">About</p>
      <h1 className="text-5xl font-black uppercase text-ink">Built for fashion buyers who need speed, margin, and reliable replenishment.</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-8 shadow-panel">
          <h2 className="text-2xl font-black uppercase">Trend-led assortment planning</h2>
          <p className="mt-4 text-slate-600">
            Butterfly Fashion Trading is structured for rapid collection browsing, style-level buying, and polished presentation across dresses, accessories, modestwear, and event-led inventory.
          </p>
        </div>
        <div className="rounded-[2rem] bg-white p-8 shadow-panel">
          <h2 className="text-2xl font-black uppercase">Production-ready trade workflow</h2>
          <p className="mt-4 text-slate-600">
            The platform supports wholesale catalog management, closeout programs, buyer accounts, order intake, and admin tooling for inventory, imports, and merchandising control.
          </p>
        </div>
      </div>
    </div>
  );
}
