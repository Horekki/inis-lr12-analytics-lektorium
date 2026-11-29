// ЛР12: наполняет отдельную базу lektorium12 курсами с категориями (базы ЛР8–ЛР11 не трогаем).
// Запуск: npm run seed — каталог пересоздаётся с нуля
require('dotenv').config()
const mongoose = require('mongoose')
const Course = require('./models/Course')

const courses = [
  ['Основы HTML и CSS', 'Frontend', 29],
  ['Основы TypeScript', 'Frontend', 49],
  ['Паттерны React', 'Frontend', 59],
  ['Доступный веб', 'Frontend', 39],
  ['Node.js и REST API', 'Backend', 69],
  ['MongoDB для разработчиков', 'Backend', 55],
  ['Микросервисы на Docker', 'Backend', 89],
  ['Figma с нуля', 'Дизайн', 25],
  ['UX-исследования', 'Дизайн', 45],
  ['Дизайн-системы', 'Дизайн', 52],
  ['SQL для аналитиков', 'Аналитика данных', 45],
  ['Python и pandas', 'Аналитика данных', 65],
  ['Визуализация данных в D3.js', 'Аналитика данных', 79],
  ['SMM-стратегия', 'Маркетинг', 19],
  ['Контекстная реклама', 'Маркетинг', 35],
].map(([title, category, price]) => ({
  title: `Онлайн-курс «${title}»`,
  category,
  price,
  description: `Курс направления «${category}».`,
}))

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  await Course.deleteMany({})
  await Course.insertMany(courses)
  console.log(`Добавлено курсов: ${courses.length} → ${process.env.MONGO_URI}`)
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
