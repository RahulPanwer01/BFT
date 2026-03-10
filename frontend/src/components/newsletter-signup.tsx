"use client";

export function NewsletterSignup() {
  return (
    <form className="space-y-4 border border-slate-200 bg-slate-50 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4A2236]">Newsletter</p>
      <h3 className="text-2xl font-black uppercase text-ink">Get notified when new products and deals arrive</h3>
      <input
        type="email"
        placeholder="Your email"
        className="w-full rounded-md border border-slate-300 bg-white px-5 py-3 text-sm text-slate-700 placeholder:text-slate-400"
      />
      <button type="submit" className="rounded-md bg-[#4A2236] px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white">
        Subscribe
      </button>
    </form>
  );
}
