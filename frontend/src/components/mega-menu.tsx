import Link from "next/link";
import type { NavItem } from "../types/catalog";

export function MegaMenu({ item }: { item: NavItem }) {
  return (
    <div className="group relative">
      <button className="text-sm font-semibold text-ink transition group-hover:text-[#4A2236]">
        {item.label}
      </button>
      <div className="invisible absolute left-0 top-full mt-3 w-80 border border-slate-200 bg-white p-3 opacity-0 shadow-panel transition group-hover:visible group-hover:opacity-100">
        <div className="grid gap-2">
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className="px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-ink"
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
