import reducer, { addToCart, clearCart, removeFromCart, selectCount, selectTotal } from './cartSlice.js'

const ts = { id: 'ts', title: 'Основы TypeScript', price: 49 }
const react = { id: 'react', title: 'Паттерны React', price: 59 }

// Редьюсер — чистая функция: проверяем переходы состояния без UI
describe('cartSlice', () => {
  const initial = reducer(undefined, { type: '@@init' })

  it('добавляет курс в пустую корзину', () => {
    const state = reducer(initial, addToCart({ ...ts, quantity: 2 }))
    expect(state.items).toEqual([{ ...ts, quantity: 2 }])
  })

  it('повторное добавление увеличивает количество, а не дублирует строку', () => {
    let state = reducer(initial, addToCart({ ...ts, quantity: 1 }))
    state = reducer(state, addToCart({ ...ts, quantity: 3 }))
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(4)
  })

  it('удаляет позицию и очищает корзину', () => {
    let state = reducer(initial, addToCart({ ...ts, quantity: 1 }))
    state = reducer(state, addToCart({ ...react, quantity: 1 }))
    state = reducer(state, removeFromCart('ts'))
    expect(state.items.map((i) => i.id)).toEqual(['react'])
    expect(reducer(state, clearCart()).items).toEqual([])
  })

  it('селекторы считают количество и итог', () => {
    let cart = reducer(initial, addToCart({ ...ts, quantity: 2 }))
    cart = reducer(cart, addToCart({ ...react, quantity: 1 }))
    expect(selectCount({ cart })).toBe(3)
    expect(selectTotal({ cart })).toBe(157)
  })
})
