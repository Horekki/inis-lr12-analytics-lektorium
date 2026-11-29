import { createSlice } from '@reduxjs/toolkit'
import { calcCartTotal } from '../utils/cartTotal.js'

// Срез корзины: в ЛР9 хранит список позиций (нужен для итога и E2E-проверки списка)
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    message: 'Выберите количество и добавьте курс в корзину.',
  },
  reducers: {
    // Повторное добавление того же курса увеличивает количество, а не дублирует строку
    addToCart(state, action) {
      const { id, title, price, quantity } = action.payload
      const item = state.items.find((i) => i.id === id)
      if (item) item.quantity += quantity
      else state.items.push({ id, title, price, quantity })
      state.message = `Добавлено в корзину: ${title} × ${quantity}`
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload)
      state.message = 'Курс удалён из корзины'
    },
    buyNow(state, action) {
      state.message = `Оформление заказа: ${action.payload} шт.`
    },
    clearCart(state) {
      state.items = []
      state.message = 'Корзина очищена'
    },
  },
})

export const selectCount = (state) =>
  state.cart.items.reduce((acc, i) => acc + i.quantity, 0)
export const selectTotal = (state) => calcCartTotal(state.cart.items)

export const { addToCart, removeFromCart, buyNow, clearCart } = cartSlice.actions
export default cartSlice.reducer
