// ЛР12: аналитика каталога. Считает сама MongoDB (aggregate), сервер только отдаёт результат
const Course = require('../models/Course')

// Группируем курсы по категории: средняя, минимальная, максимальная цена и число курсов.
// Сортировка по средней цене — линия на графике идёт «лесенкой» от дешёвых категорий к дорогим
const pipeline = [
  { $group: {
      _id: '$category',
      avgPrice: { $avg: '$price' },
      minPrice: { $min: '$price' },
      maxPrice: { $max: '$price' },
      count: { $sum: 1 },
  } },
  { $project: {
      _id: 0,
      category: '$_id',
      avgPrice: { $round: ['$avgPrice', 2] },
      minPrice: '$minPrice',
      maxPrice: '$maxPrice',
      count: '$count',
  } },
  { $sort: { avgPrice: 1, category: 1 } },
]

exports.pipeline = pipeline

exports.summary = async (req, res) => {
  try {
    const byCategory = await Course.aggregate(pipeline)
    const totalCourses = byCategory.reduce((sum, c) => sum + c.count, 0)
    res.status(200).json({ currency: 'BYN', totalCourses, byCategory })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Внутренняя ошибка сервера' })
  }
}
