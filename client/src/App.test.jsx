import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { makeStore } from './store/index.js'
import { fetchCourses } from './api/courses.js'
import App from './App.jsx'

// API ЛР8 в unit-тестах не поднимаем — подменяем модуль через jest.mock()
jest.mock('./api/courses.js')

function renderApp() {
  render(
    <Provider store={makeStore()}>
      <App />
    </Provider>,
  )
}

describe('App (каталог из API)', () => {
  it('рисует карточку на каждый курс из ответа API', async () => {
    fetchCourses.mockResolvedValue([
      { _id: '1', title: 'Основы TypeScript', price: 49 },
      { _id: '2', title: 'Паттерны React', price: 59 },
    ])
    renderApp()
    expect(await screen.findByRole('heading', { name: 'Паттерны React' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'В корзину' })).toHaveLength(2)
  })

  it('показывает ошибку, если API недоступен', async () => {
    fetchCourses.mockRejectedValue(new Error('down'))
    renderApp()
    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить каталог')
  })
})
