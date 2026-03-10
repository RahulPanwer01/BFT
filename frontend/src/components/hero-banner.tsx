import Link from "next/link";
import type { HomeSection } from "../types/catalog";

export function HeroBanner({ section }: { section: HomeSection }) {
  return (
    <section className="grid gap-8 border border-slate-200 bg-white p-6 shadow-panel md:grid-cols-[1.1fr,0.9fr] md:p-8">
      <div className="space-y-5">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#4A2236]">Butterfly Fashion Trading</p>
        <h1 className="max-w-xl text-4xl font-black uppercase leading-tight text-ink md:text-5xl">{section.title}</h1>
        {section.subtitle ? <p className="max-w-xl text-lg text-slate-600">{section.subtitle}</p> : null}
        {section.ctaHref && section.ctaLabel ? (
          <Link href={section.ctaHref} className="inline-flex rounded-md bg-[#4A2236] px-6 py-3 text-sm font-black uppercase tracking-[0.16em] text-white">
            {section.ctaLabel}
          </Link>
        ) : null}
      </div>
      <div className="border border-slate-200 bg-slate-50 p-4">
        <img src={section.image} alt={section.title} className="h-full w-full object-cover" />
      </div>
    </section>
  );
}
