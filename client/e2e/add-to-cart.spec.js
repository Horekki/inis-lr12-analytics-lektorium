import { test, expect } from '@playwright/test'

// Фиксированный ответ API ЛР8: тест не зависит от MongoDB и её содержимого
const courses = [
  { _id: 'c1', title: 'Онлайн-курс «Основы TypeScript»', price: 49 },
  { _id: 'c2', title: 'Онлайн-курс «Паттерны React»', price: 59 },
]

test.describe('Сценарий «Добавление в корзину»', () => {
  test('курс из каталога появляется в списке корзины', async ({ page }) => {
    await page.route('**/api/courses', (route) => route.fulfill({ json: courses }))

    // 1 Пользователь открывает каталог
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Каталог курсов' })).toBeVisible()

    // 2 Добавляет второй курс в количестве 2
    const card = page.locator('.MuiCard-root', { hasText: 'Паттерны React' })
    await card.getByRole('button', { name: 'Увеличить' }).click()
    await card.getByRole('button', { name: 'В корзину' }).click()
    await expect(page.getByRole('link', { name: 'Корзина: 2' })).toBeVisible()

    // 3 Переходит в корзину
    await page.getByRole('link', { name: 'Корзина: 2' }).click()
    await expect(page).toHaveURL(/#cart$/)

    // 4 Видит курс в списке и итог
    const list = page.getByRole('list', { name: 'Позиции корзины' })
    await expect(list.getByRole('listitem')).toHaveCount(1)
    await expect(list).toContainText('Онлайн-курс «Паттерны React»')
    await expect(list).toContainText('2 × 59 BYN')
    await expect(page.getByTestId('cart-total')).toHaveText('Итого: 118 BYN')
  })

  test('при ошибке API каталог показывает сообщение', async ({ page }) => {
    await page.route('**/api/courses', (route) => route.fulfill({ status: 500, json: {} }))
    await page.goto('/')
    await expect(page.getByRole('alert')).toContainText('Не удалось загрузить каталог')
  })
})
