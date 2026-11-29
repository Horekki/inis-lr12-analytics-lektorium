// Итог корзины: сумма price × quantity; округляем до копеек, чтобы 49.9 × 3 не давало 149.70000000000002
export function calcCartTotal(items) {
  const sum = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  return Math.round(sum * 100) / 100
}
