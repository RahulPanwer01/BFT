"use client";

export function NewsletterSignup() {
  return (
    <form className="space-y-4 rounded-[2rem] bg-white/10 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brass">Updates</p>
      <h3 className="text-2xl font-black uppercase">Get first access to new drops and wholesale offers</h3>
      <input
        type="email"
        placeholder="Retail buyer email"
        className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-slate-300"
      />
      <button type="submit" className="rounded-full bg-brass px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-ink">
        Subscribe
      </button>
    </form>
  );
}
