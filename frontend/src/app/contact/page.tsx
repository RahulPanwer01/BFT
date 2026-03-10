import { getContactDetails } from "../../lib/site-data";

export default function ContactPage() {
  const contact = getContactDetails();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[0.9fr,1.1fr]">
      <div className="border border-slate-200 bg-[#4A2236] p-8 text-white">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-200">Contact us</p>
        <h1 className="mt-4 text-4xl font-black uppercase">{contact.companyName}</h1>
        <div className="mt-6 space-y-3 text-sm text-slate-200">
          <p>{contact.address}</p>
          <p>{contact.phone}</p>
          <p>{contact.email}</p>
          <p>{contact.hours}</p>
        </div>
      </div>
      <form className="space-y-5 border border-slate-200 bg-white p-8">
        <h2 className="text-3xl font-black uppercase text-ink">Send us a message</h2>
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Name" />
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Company" />
        <input className="w-full rounded-full border border-slate-200 px-5 py-3" placeholder="Email" />
        <textarea className="min-h-36 w-full rounded-[1.5rem] border border-slate-200 px-5 py-4" placeholder="Tell us which categories or products you are looking for" />
        <button className="rounded-md bg-[#4A2236] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white">
          Send message
        </button>
      </form>
    </div>
  );
}
