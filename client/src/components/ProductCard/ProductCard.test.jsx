import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { makeStore } from '../../store/index.js'
import ProductCard from './ProductCard.jsx'

// Карточка подключена к Redux, поэтому рендерим её с настоящим (чистым) store
function renderCard() {
  const store = makeStore()
  render(
    <Provider store={store}>
      <ProductCard id="ts" title="Основы TypeScript" price={49} image="course.svg" />
    </Provider>,
  )
  return store
}

describe('ProductCard', () => {
  it('выводит название, цену и картинку из props', () => {
    renderCard()
    expect(screen.getByRole('heading', { name: 'Основы TypeScript' })).toBeInTheDocument()
    expect(screen.getByText('49 BYN')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Основы TypeScript' })).toHaveAttribute('src', 'course.svg')
  })

  it('цена пересчитывается при смене количества', async () => {
    renderCard()
    await userEvent.click(screen.getByRole('button', { name: 'Увеличить' }))
    expect(screen.getByText('98 BYN')).toBeInTheDocument()
  })

  it('«В корзину» кладёт курс с выбранным количеством в store', async () => {
    const store = renderCard()
    await userEvent.click(screen.getByRole('button', { name: 'Увеличить' }))
    await userEvent.click(screen.getByRole('button', { name: 'В корзину' }))
    expect(store.getState().cart.items).toEqual([
      { id: 'ts', title: 'Основы TypeScript', price: 49, quantity: 2 },
    ])
  })
})
