// ЛР12: готовит ответ API к рисованию — график не должен падать или врать из-за кривых строк
export function toChartPoints(byCategory) {
  const points = (Array.isArray(byCategory) ? byCategory : [])
    // без названия или с нечисловой ценой точку не нарисовать честно — пропускаем
    .filter((r) => r && r.category && Number.isFinite(r.avgPrice) && r.avgPrice >= 0 && r.count > 0)
    .map((r) => ({
      category: String(r.category),
      avgPrice: Math.round(r.avgPrice * 100) / 100,
      minPrice: Number.isFinite(r.minPrice) ? r.minPrice : r.avgPrice,
      maxPrice: Number.isFinite(r.maxPrice) ? r.maxPrice : r.avgPrice,
      count: r.count,
    }))
    // от дешёвой категории к дорогой: линия читается как «лесенка цен»
    .sort((a, b) => a.avgPrice - b.avgPrice || a.category.localeCompare(b.category, 'ru'))

  // Ось Y от нуля (иначе разница цен визуально раздувается) с запасом 10 % сверху, кратно 10
  const top = Math.max(0, ...points.map((p) => p.avgPrice))
  const yMax = top === 0 ? 10 : Math.ceil((top * 1.1) / 10) * 10
  return { points, yMax }
}
