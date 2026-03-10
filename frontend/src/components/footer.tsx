import Link from "next/link";
import { getContactDetails, getNavigation } from "../lib/site-data";
import { NewsletterSignup } from "./newsletter-signup";

export function Footer() {
  const contact = getContactDetails();
  const navigation = getNavigation();

  return (
    <footer className="mt-20 bg-ink text-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.3fr,1fr,1fr]">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-brass">Butterfly Fashion Trading</p>
          <h2 className="max-w-sm text-3xl font-black uppercase">Wholesale fashion curated for boutiques that sell with confidence.</h2>
          <p className="max-w-md text-sm text-slate-300">{contact.address}</p>
          <p className="text-sm text-slate-300">{contact.phone}</p>
          <p className="text-sm text-slate-300">{contact.email}</p>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brass">Navigate</p>
          <div className="grid gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-200 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <NewsletterSignup />
      </div>
    </footer>
  );
}
