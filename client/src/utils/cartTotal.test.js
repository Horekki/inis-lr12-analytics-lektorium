import { calcCartTotal } from './cartTotal.js'

// Вариант 3, п. 1: функция-калькулятор итога корзины
describe('calcCartTotal', () => {
  it('возвращает 0 для пустой корзины', () => {
    expect(calcCartTotal([])).toBe(0)
  })

  it('суммирует price × quantity по всем позициям', () => {
    const items = [
      { id: 'a', price: 49, quantity: 2 },
      { id: 'b', price: 59, quantity: 1 },
    ]
    expect(calcCartTotal(items)).toBe(157)
  })

  it('округляет дробные цены до копеек', () => {
    expect(calcCartTotal([{ id: 'c', price: 49.9, quantity: 3 }])).toBe(149.7)
  })
})
