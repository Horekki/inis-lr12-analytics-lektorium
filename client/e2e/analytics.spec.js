import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// ЛР12: страница /analytics. Ответ GET /api/analytics/summary мокается — тест не зависит от MongoDB
const summary = {
  currency: 'BYN',
  totalCourses: 15,
  byCategory: [
    { category: 'Маркетинг', avgPrice: 27, minPrice: 19, maxPrice: 35, count: 2 },
    { category: 'Дизайн', avgPrice: 40.67, minPrice: 25, maxPrice: 52, count: 3 },
    { category: 'Frontend', avgPrice: 44, minPrice: 29, maxPrice: 59, count: 4 },
    { category: 'Аналитика данных', avgPrice: 63, minPrice: 45, maxPrice: 79, count: 3 },
    { category: 'Backend', avgPrice: 71, minPrice: 55, maxPrice: 89, count: 3 },
  ],
}

test.beforeEach(async ({ page }) => {
  await page.route('**/api/analytics/summary', (route) => route.fulfill({ json: summary }))
  await page.route('**/api/courses', (route) => route.fulfill({ json: [] }))
})

test('из каталога по ссылке «Аналитика» открывается график, наведение показывает подсказку', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Аналитика' }).click()
  await expect(page).toHaveURL(/\/analytics$/)
  await expect(page.getByRole('heading', { name: 'Средняя цена курса по категориям' })).toBeVisible()

  const points = page.locator('.chart-point')
  await expect(points).toHaveCount(5)
  await points.nth(4).hover()
  await expect(page.getByTestId('chart-tooltip')).toContainText('Backend')
  await expect(page.getByTestId('chart-tooltip')).toContainText('Средняя цена: 71 BYN')
})

test('клавиатура: Tab на точку графика показывает ту же подсказку; axe без нарушений', async ({ page }) => {
  await page.goto('/analytics')
  const first = page.getByRole('img', { name: /^Маркетинг: средняя цена 27 BYN/ })
  await first.focus()
  await expect(page.getByTestId('chart-tooltip')).toContainText('Курсов: 2')

  const axe = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])
  expect((await axe.analyze()).violations).toEqual([])
})
