import Link from "next/link";
import { getContactDetails, getNavigation } from "../lib/site-data";
import { NewsletterSignup } from "./newsletter-signup";

export function Footer() {
  const contact = getContactDetails();
  const navigation = getNavigation();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.2fr,1fr,1fr]">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#4A2236]">Butterfly Fashion Trading</p>
          <h2 className="max-w-sm text-3xl font-black uppercase text-ink">Wholesale distribution with a category-first catalog and reorder-friendly flow.</h2>
          <p className="max-w-md text-sm">{contact.address}</p>
          <p className="text-sm">{contact.phone}</p>
          <p className="text-sm">{contact.email}</p>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4A2236]">Information</p>
          <div className="grid gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm transition hover:text-ink">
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
