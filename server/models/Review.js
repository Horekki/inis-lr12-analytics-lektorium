// Отзыв о курсе (ЛР11, вариант 3: вектор XSS — поле «Отзыв о товаре»)
const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    author: {
      type: String,
      trim: true,
      required: [true, 'Имя обязательно'],
      maxlength: [60, 'Имя не длиннее 60 символов'],
    },
    text: {
      type: String,
      trim: true,
      required: [true, 'Текст отзыва обязателен'],
      maxlength: [1000, 'Отзыв не длиннее 1000 символов'],
    },
  },
  { timestamps: true, versionKey: false }
)

module.exports = mongoose.model('Review', reviewSchema)
