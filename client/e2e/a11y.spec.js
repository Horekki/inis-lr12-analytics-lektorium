import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// ЛР10: автоматическая (axe) и клавиатурная проверка доступности. API ЛР8 мокается, как в ЛР9
const courses = [
  { _id: 'c1', title: 'Онлайн-курс «Основы TypeScript»', price: 49, description: 'Типы и дженерики.' },
  { _id: 'c2', title: 'Онлайн-курс «Паттерны React»', price: 59, description: 'Хуки и композиция.' },
]
// Окно MUI появляется с fade-анимацией: ждём конца, иначе axe меряет контраст полупрозрачного текста
const settled = (page) => expect(page.locator('.MuiDialog-container')).toHaveCSS('opacity', '1')
const axe = (page) => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'])

test.beforeEach(async ({ page }) => {
  await page.route('**/api/courses', (route) => route.fulfill({ json: courses }))
  // ЛР11: в окне появились отзывы — их API тоже мокаем
  await page.route('**/api/courses/*/reviews', (route) => route.fulfill({ json: [] }))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Паттерны React' })).toBeVisible()
})

test('axe: нет нарушений в каталоге и в окне быстрого просмотра', async ({ page }) => {
  expect((await axe(page).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: /Быстрый просмотр: .*TypeScript/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await settled(page)
  expect((await axe(page).analyze()).violations).toEqual([])
})

test('клавиатура: окно открывается Enter, фокус заперт внутри, Esc закрывает и возвращает фокус', async ({ page }) => {
  const opener = page.getByRole('button', { name: /Быстрый просмотр: .*TypeScript/ })
  await opener.focus()
  await page.keyboard.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'Онлайн-курс «Основы TypeScript»' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAttribute('aria-modal', 'true')

  // 6 нажатий Tab (кнопки и форма отзыва в окне) — фокус ни разу не уходит на страницу под окном
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab')
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true)
  }

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener).toBeFocused()
})

test('очистка корзины спрашивает подтверждение в alertdialog', async ({ page }) => {
  await page.getByRole('button', { name: 'В корзину' }).first().click()
  await page.getByRole('link', { name: 'Корзина: 1' }).click()
  await page.getByRole('button', { name: 'Очистить корзину' }).click()

  const alert = page.getByRole('alertdialog', { name: 'Очистить корзину?' })
  await expect(alert).toBeVisible()
  await expect(alert.getByRole('button', { name: 'Отмена' })).toBeFocused()
  await alert.getByRole('button', { name: 'Очистить' }).click()
  await expect(page.getByText('Корзина пуста')).toBeVisible()
})
