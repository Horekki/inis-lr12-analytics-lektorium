// ЛР12: + GET /api/analytics/summary (средняя цена по категориям).
// Точка входа: читаем .env, подключаемся к MongoDB, поднимаем Express
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const helmet = require('helmet')
const path = require('path')
const { SECURE } = require('./utils/sanitize')

const app = express()

// Helmet: X-Frame-Options, HSTS, X-Content-Type-Options, Referrer-Policy и др. + CSP.
// CSP — второй рубеж: даже если HTML-инъекция проскочит, inline-скрипты и on*-обработчики не выполнятся
if (SECURE) {
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"], // скрипты только с нашего домена, без inline
          styleSrc: ["'self'", "'unsafe-inline'"], // MUI (emotion) вставляет <style> в рантайме
          imgSrc: ["'self'", 'data:'],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
    })
  )
}

// Лимит тела — отзыв не длиннее 1000 символов, мегабайты JSON не нужны
app.use(express.json({ limit: '10kb' }))

app.use('/api/courses', require('./routes/courses'))
app.use('/api/analytics', require('./routes/analytics'))

// Собранный фронт (client/dist) отдаёт тот же сервер — тогда заголовки Helmet/CSP действуют и на страницу
const dist = path.join(__dirname, '..', 'client', 'dist')
app.use(express.static(dist))
// ЛР12: /analytics — маршрут SPA, на F5 отдаём тот же index.html
app.get('/analytics', (req, res) => res.sendFile(path.join(dist, 'index.html')))

// Неизвестный маршрут — 404 в JSON, а не HTML-страница Express
app.use((req, res) => res.status(404).json({ message: 'Маршрут не найден' }))

// Битый JSON в теле запроса — это ошибка клиента (400)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Некорректный JSON' })
  }
  console.error(err)
  res.status(500).json({ message: 'Внутренняя ошибка сервера' })
})

const PORT = process.env.PORT || 5228

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB подключена')
    app.listen(PORT, () =>
      console.log(`Лекториум: http://localhost:${PORT} (защита: ${SECURE ? 'ВКЛ' : 'ВЫКЛ'})`)
    )
  } catch (err) {
    console.error('Не удалось подключиться к MongoDB:', err.message)
    process.exit(1)
  }
}

start()
