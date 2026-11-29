// Отзывы о курсе: GET /api/courses/:id/reviews и POST туда же
const Review = require('../models/Review')
const { SECURE, cleanReview, cleanPlain } = require('../utils/sanitize')

function sendError(res, err) {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message })
  }
  console.error(err)
  return res.status(500).json({ message: 'Внутренняя ошибка сервера' })
}

// Чистим и при выдаче: в базе могли остаться записи, сохранённые в режиме «до защиты»
const toJson = (r) => {
  const o = r.toObject()
  return SECURE ? { ...o, author: cleanPlain(o.author), text: cleanReview(o.text) } : o
}

exports.list = async (req, res) => {
  try {
    const reviews = await Review.find({ course: req.params.id }).sort({ createdAt: -1 })
    res.status(200).json(reviews.map(toJson))
  } catch (err) {
    sendError(res, err)
  }
}

exports.create = async (req, res) => {
  try {
    const { author, text } = req.body ?? {}
    // Берём только нужные поля и чистим их ДО сохранения в базу
    const review = await Review.create({
      course: req.params.id,
      author: SECURE ? cleanPlain(author) : author,
      text: SECURE ? cleanReview(text) : text,
    })
    res.status(201).json(toJson(review))
  } catch (err) {
    sendError(res, err)
  }
}
