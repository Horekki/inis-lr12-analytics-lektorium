// Маршруты /api/courses → контроллеры
const router = require('express').Router()
const c = require('../controllers/courseController')
const r = require('../controllers/reviewController')

router.route('/').get(c.getAll).post(c.create)
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove)
router.route('/:id/reviews').get(r.list).post(r.create)

module.exports = router
