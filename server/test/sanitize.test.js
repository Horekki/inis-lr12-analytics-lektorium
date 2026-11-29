// Самопроверка очистки: node --test (npm test)
const { test } = require('node:test')
const assert = require('node:assert')
const { cleanReview, cleanPlain } = require('../utils/sanitize')

test('script и обработчики событий вырезаются из отзыва', () => {
  assert.strictEqual(cleanReview("Курс топ<script>alert('XSS PoC')</script>"), 'Курс топ')
  assert.strictEqual(cleanReview('<img src=x onerror=alert(document.cookie)>ок'), 'ок')
  assert.strictEqual(cleanReview('<a href="javascript:alert(1)">тык</a>'), 'тык')
  assert.strictEqual(cleanReview('<b onclick="alert(1)">жирно</b>'), '<b>жирно</b>')
})

test('простое форматирование отзыва остаётся', () => {
  assert.strictEqual(cleanReview('<strong>Отлично</strong><br>рекомендую'), '<strong>Отлично</strong><br />рекомендую')
})

test('имя очищается до текста, пустой ввод не падает', () => {
  assert.strictEqual(cleanPlain('<i>Рома</i>'), 'Рома')
  assert.strictEqual(cleanPlain(undefined), '')
})
