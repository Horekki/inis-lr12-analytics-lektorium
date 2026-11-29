// Маршруты /api/analytics → агрегированные данные для графиков
const router = require('express').Router()
const a = require('../controllers/analyticsController')

router.get('/summary', a.summary)

module.exports = router
