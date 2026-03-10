export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-lg px-6 py-12">
      <form className="space-y-5 rounded-[2rem] bg-white p-8 shadow-panel">
        <h1 className="text-4xl font-black uppercase text-ink">Open a trade account</h1>
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Full name" />
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Boutique or business name" />
        <input type="email" className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Email" />
        <input type="password" className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Password" />
        <button className="rounded-full bg-ink px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-sand">
          Create account
        </button>
      </form>
    </div>
  );
}
