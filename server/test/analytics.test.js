// ЛР12: самопроверка конвейера aggregate без базы — группировка по категории и средняя цена
const { test } = require('node:test')
const assert = require('node:assert')
const { pipeline } = require('../controllers/analyticsController')

test('aggregate группирует по категории, считает среднюю и сортирует по ней', () => {
  const [group, , sort] = pipeline
  assert.strictEqual(group.$group._id, '$category')
  assert.deepStrictEqual(group.$group.avgPrice, { $avg: '$price' })
  assert.deepStrictEqual(group.$group.count, { $sum: 1 })
  assert.deepStrictEqual(sort.$sort, { avgPrice: 1, category: 1 })
})
