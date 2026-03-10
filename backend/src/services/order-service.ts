const orders: Array<Record<string, unknown>> = [];

export function createOrder(payload: Record<string, unknown>) {
  const order = {
    id: crypto.randomUUID(),
    orderNo: `ORD-${1000 + orders.length + 1}`,
    status: "PENDING",
    createdAt: new Date().toISOString(),
    ...payload
  };

  orders.push(order);
  return order;
}

export function listOrders() {
  return orders;
}
