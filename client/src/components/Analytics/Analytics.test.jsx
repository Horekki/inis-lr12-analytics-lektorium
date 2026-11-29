import { fireEvent, render, screen } from '@testing-library/react'
import { fetchSummary } from '../../api/analytics.js'
import Analytics from './Analytics.jsx'

// ЛР12: страница аналитики без сервера — ответ API подменяем
jest.mock('../../api/analytics.js')

const summary = {
  currency: 'BYN',
  totalCourses: 5,
  byCategory: [
    { category: 'Backend', avgPrice: 71, minPrice: 55, maxPrice: 89, count: 3 },
    { category: 'Маркетинг', avgPrice: 27, minPrice: 19, maxPrice: 35, count: 2 },
  ],
}

describe('Analytics', () => {
  it('строит точку на каждую категорию и показывает подсказку при наведении', async () => {
    fetchSummary.mockResolvedValue(summary)
    render(<Analytics />)
    const points = await screen.findAllByRole('img', { name: /средняя цена/ })
    expect(points).toHaveLength(2)
    // отсортировано по средней цене: первая точка — самая дешёвая категория
    expect(points[0]).toHaveAccessibleName('Маркетинг: средняя цена 27 BYN, от 19 до 35 BYN, курсов: 2')

    fireEvent.mouseEnter(points[1])
    expect(screen.getByTestId('chart-tooltip')).toHaveTextContent('Диапазон: 55–89 BYN')
    expect(screen.getByRole('table', { name: 'Данные графика' })).toBeInTheDocument()
  })

  it('показывает ошибку, если API недоступен', async () => {
    fetchSummary.mockRejectedValue(new Error('down'))
    render(<Analytics />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить аналитику')
  })
})
