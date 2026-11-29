// Очистка пользовательского ввода от HTML-инъекций (sanitize-html — серверный аналог DOMPurify)
const sanitizeHtml = require('sanitize-html')

// Режим «до защиты» для демонстрации атаки: SECURITY=off в .env
const SECURE = process.env.SECURITY !== 'off'

// В отзыве разрешено только простое форматирование. script, img, iframe, on*-атрибуты,
// ссылки javascript: и прочее вырезаются; атрибуты не разрешены вообще
const REVIEW_RULES = { allowedTags: ['b', 'i', 'em', 'strong', 'br'], allowedAttributes: {} }
// Имя — только текст, без тегов
const PLAIN_RULES = { allowedTags: [], allowedAttributes: {} }

const cleanReview = (s) => sanitizeHtml(String(s ?? ''), REVIEW_RULES).trim()
const cleanPlain = (s) => sanitizeHtml(String(s ?? ''), PLAIN_RULES).trim()

module.exports = { SECURE, cleanReview, cleanPlain }
