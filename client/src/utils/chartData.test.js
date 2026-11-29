import { toChartPoints } from './chartData.js'

// ЛР12: подготовка данных из GET /api/analytics/summary для линейного графика
describe('toChartPoints', () => {
  it('сортирует категории по средней цене и округляет до копеек', () => {
    const { points } = toChartPoints([
      { category: 'Backend', avgPrice: 71, minPrice: 55, maxPrice: 89, count: 3 },
      { category: 'Дизайн', avgPrice: 40.666666, minPrice: 25, maxPrice: 52, count: 3 },
    ])
    expect(points.map((p) => p.category)).toEqual(['Дизайн', 'Backend'])
    expect(points[0].avgPrice).toBe(40.67)
  })

  it('отбрасывает строки без категории, с нечисловой ценой или без курсов', () => {
    const { points } = toChartPoints([
      { category: '', avgPrice: 10, count: 1 },
      { category: 'A', avgPrice: null, count: 1 },
      { category: 'B', avgPrice: 20, count: 0 },
      { category: 'C', avgPrice: 30, count: 2 },
    ])
    expect(points).toEqual([{ category: 'C', avgPrice: 30, minPrice: 30, maxPrice: 30, count: 2 }])
  })

  it('верх оси Y — с запасом 10 % и кратен 10; пустой ответ не ломает график', () => {
    expect(toChartPoints([{ category: 'A', avgPrice: 71, count: 1 }]).yMax).toBe(80)
    expect(toChartPoints(undefined)).toEqual({ points: [], yMax: 10 })
  })
})
