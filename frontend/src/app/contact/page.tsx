import { getContactDetails } from "../../lib/site-data";

export default function ContactPage() {
  const contact = getContactDetails();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[0.9fr,1.1fr]">
      <div className="rounded-[2rem] bg-ink p-8 text-sand shadow-panel">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-brass">Contact</p>
        <h1 className="mt-4 text-4xl font-black uppercase">{contact.companyName}</h1>
        <div className="mt-6 space-y-3 text-sm text-slate-300">
          <p>{contact.address}</p>
          <p>{contact.phone}</p>
          <p>{contact.email}</p>
          <p>{contact.hours}</p>
        </div>
      </div>
      <form className="space-y-5 rounded-[2rem] bg-white p-8 shadow-panel">
        <h2 className="text-3xl font-black uppercase text-ink">Request a wholesale line sheet</h2>
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Name" />
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Company" />
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Email" />
        <textarea className="min-h-36 w-full rounded-[1.5rem] border border-slate-200 px-5 py-4" placeholder="Tell us which collections, quantities, or markets you serve" />
        <button className="rounded-full bg-ink px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-sand">
          Send message
        </button>
      </form>
    </div>
  );
}
