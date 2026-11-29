// ЛР12: агрегированные данные для графика — считает MongoDB на сервере (GET /api/analytics/summary)
export async function fetchSummary() {
  const res = await fetch('/api/analytics/summary')
  if (!res.ok) throw new Error(`API ответил ${res.status}`)
  return res.json()
}
