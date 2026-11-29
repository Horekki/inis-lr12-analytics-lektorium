import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice.js'

// Фабрика нужна тестам: каждый тест получает чистый store
export const makeStore = () => configureStore({ reducer: { cart: cartReducer } })

// Единое хранилище приложения
export const store = makeStore()
