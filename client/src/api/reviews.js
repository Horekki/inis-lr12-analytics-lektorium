// Отзывы о курсе — API ЛР11 (server/, порт 5228); в dev Vite проксирует /api
export async function fetchReviews(courseId) {
  const res = await fetch(`/api/courses/${courseId}/reviews`)
  if (!res.ok) throw new Error(`API ответил ${res.status}`)
  return res.json()
}

export async function postReview(courseId, review) {
  const res = await fetch(`/api/courses/${courseId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || `API ответил ${res.status}`)
  return data
}
