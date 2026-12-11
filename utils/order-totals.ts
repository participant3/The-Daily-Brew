const TAX_RATE = 0.06;

export function getOrderSubtotal(items: { price: number; quantity: number }[]) {
  return items.reduce(
    (subtotal, item) => subtotal + Math.round(item.price * 100) * item.quantity,
    0,
  );
}

export function getOrderTax(subtotalInCents: number) {
  return Math.round(subtotalInCents * TAX_RATE);
}
