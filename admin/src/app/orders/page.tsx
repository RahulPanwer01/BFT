const orders = [
  { id: "ORD-1009", buyer: "Luna Boutique", total: "$1,840.00", status: "Processing" },
  { id: "ORD-1010", buyer: "Velvet Avenue", total: "$960.00", status: "Awaiting payment" },
  { id: "ORD-1011", buyer: "Noor Modest Studio", total: "$2,420.00", status: "Packed" }
];

export default function OrdersAdminPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-black uppercase">Orders</h2>
      <div className="grid gap-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-[2rem] bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">{order.id}</p>
                <h3 className="mt-2 text-2xl font-black uppercase">{order.buyer}</h3>
              </div>
              <div className="text-right">
                <p className="text-xl font-black">{order.total}</p>
                <p className="text-sm text-slate-500">{order.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
