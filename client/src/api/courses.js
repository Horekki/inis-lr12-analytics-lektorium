// Каталог берём из REST API (server/, Express + MongoDB — копия ЛР8); в dev Vite проксирует /api на :5228
export async function fetchCourses() {
  const res = await fetch('/api/courses')
  if (!res.ok) throw new Error(`API ответил ${res.status}`)
  return res.json()
}
