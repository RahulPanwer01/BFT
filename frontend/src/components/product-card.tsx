"use client";

import Link from "next/link";
import type { Product } from "../types/catalog";
import { useCart } from "./cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-panel">
      <Link href={`/product/${product.slug}`} className="block bg-slate-100 p-6">
        <img src={product.imageUrls[0]} alt={product.name} className="mx-auto h-56 w-full object-contain" />
      </Link>
      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{product.sku}</p>
          <Link href={`/product/${product.slug}`} className="block text-xl font-black text-ink">
            {product.name}
          </Link>
          <p className="text-sm text-slate-600">{product.shortDescription}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-black text-ink">${product.price.toFixed(2)}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Per {product.unit}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem({ sku: product.sku, name: product.name, price: product.price })}
            className="rounded-full bg-ink px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-sand"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
