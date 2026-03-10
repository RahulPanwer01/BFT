"use client";

import { useCart } from "../../components/cart-context";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <h1 className="text-5xl font-black uppercase text-ink">Shopping cart</h1>
      <div className="grid gap-6">
        {items.map((item) => (
          <div key={item.sku} className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-panel md:grid-cols-[1fr,120px,120px,auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{item.sku}</p>
              <h2 className="text-2xl font-black uppercase text-ink">{item.name}</h2>
            </div>
            <p className="text-lg font-bold text-ink">${item.price.toFixed(2)}</p>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(event) => updateQuantity(item.sku, Number(event.target.value))}
              className="rounded-full border border-slate-200 px-4 py-3"
            />
            <button onClick={() => removeItem(item.sku)} className="rounded-full bg-slate-100 px-4 py-3 text-sm font-bold uppercase text-ink">
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="border border-slate-200 bg-[#4A2236] p-8 text-white">
        <p className="text-sm uppercase tracking-[0.16em] text-orange-200">Estimated total</p>
        <p className="mt-2 text-4xl font-black">${total.toFixed(2)}</p>
      </div>
    </div>
  );
}
