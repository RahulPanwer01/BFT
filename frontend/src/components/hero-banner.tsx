import Link from "next/link";
import type { HomeSection } from "../types/catalog";

export function HeroBanner({ section }: { section: HomeSection }) {
  return (
    <section className="grid gap-8 overflow-hidden rounded-[2rem] bg-ink p-8 text-sand shadow-panel md:grid-cols-[1.1fr,0.9fr] md:p-12">
      <div className="space-y-5">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-brass">Butterfly Fashion Trading</p>
        <h1 className="max-w-xl text-4xl font-black uppercase leading-tight md:text-6xl">{section.title}</h1>
        {section.subtitle ? <p className="max-w-xl text-lg text-slate-300">{section.subtitle}</p> : null}
        {section.ctaHref && section.ctaLabel ? (
          <Link href={section.ctaHref} className="inline-flex rounded-full bg-brass px-6 py-3 text-sm font-black uppercase tracking-[0.16em] text-ink">
            {section.ctaLabel}
          </Link>
        ) : null}
      </div>
      <div className="rounded-[2rem] bg-white/10 p-4">
        <img src={section.image} alt={section.title} className="h-full w-full rounded-[1.5rem] object-cover" />
      </div>
    </section>
  );
}
