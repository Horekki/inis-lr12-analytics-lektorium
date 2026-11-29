import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material'
import { fetchReviews, postReview } from '../../api/reviews.js'

// Отзывы о курсе (ЛР11). Текст отзыва может содержать простое форматирование (<b>, <i>, <br>),
// поэтому выводится как HTML. Очистку делает сервер (sanitize-html), CSP — второй рубеж.
// В режиме сервера SECURITY=off это место и есть XSS-уязвимость для демонстрации
function Reviews({ courseId }) {
  const [reviews, setReviews] = useState([])
  const [author, setAuthor] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchReviews(courseId)
      .then(setReviews)
      .catch(() => setReviews([]))
  }, [courseId])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const saved = await postReview(courseId, { author, text })
      setReviews((list) => [saved, ...list])
      setText('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Box component="section" aria-labelledby={`reviews-${courseId}`} sx={{ mt: 2 }}>
      <Typography id={`reviews-${courseId}`} variant="h3" component="h3" sx={{ fontSize: '1rem', fontWeight: 600, mb: 1 }}>
        Отзывы
      </Typography>
      {reviews.length === 0 ? (
        <Typography color="text.secondary">Отзывов пока нет.</Typography>
      ) : (
        <Box component="ul" aria-label="Отзывы о курсе" sx={{ pl: 0, listStyle: 'none', m: 0 }}>
          {reviews.map((r) => (
            <Box component="li" key={r._id} sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}>
              <Typography fontWeight={600}>{r.author}</Typography>
              <Typography component="div" dangerouslySetInnerHTML={{ __html: r.text }} />
            </Box>
          ))}
        </Box>
      )}
      <Stack component="form" onSubmit={submit} spacing={1} sx={{ mt: 2 }}>
        <TextField label="Ваше имя" size="small" required value={author} onChange={(e) => setAuthor(e.target.value)} />
        <TextField
          label="Отзыв о курсе"
          size="small"
          required
          multiline
          minRows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button type="submit" variant="contained">
          Отправить отзыв
        </Button>
      </Stack>
    </Box>
  )
}

Reviews.propTypes = { courseId: PropTypes.string.isRequired }

export default Reviews
