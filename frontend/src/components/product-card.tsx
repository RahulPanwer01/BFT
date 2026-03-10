"use client";

import Link from "next/link";
import type { Product } from "../types/catalog";
import { useCart } from "./cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden border border-slate-200 bg-white transition hover:shadow-panel">
      <Link href={`/product/${product.slug}`} className="block bg-white p-4">
        <img src={product.imageUrls[0]} alt={product.name} className="mx-auto h-48 w-full object-contain" />
      </Link>
      <div className="space-y-4 border-t border-slate-200 p-4">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A2236]">{product.sku}</p>
          <Link href={`/product/${product.slug}`} className="block min-h-[56px] text-base font-black uppercase leading-tight text-ink">
            {product.name}
          </Link>
          <p className="text-sm text-slate-600">{product.shortDescription}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-lg font-black text-ink">{product.price > 0 ? `$${product.price.toFixed(2)}` : "Call for price"}</p>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{product.unit}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem({ sku: product.sku, name: product.name, price: product.price })}
            className="rounded-md bg-[#4A2236] px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
