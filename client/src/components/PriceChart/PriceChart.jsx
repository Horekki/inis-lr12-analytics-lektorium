import { useState } from 'react'
import PropTypes from 'prop-types'
import { line, scaleLinear, scalePoint } from 'd3'

// Размеры в единицах viewBox: SVG тянется на ширину контейнера, пропорции сохраняются
const W = 720
const H = 380
const M = { top: 32, right: 24, bottom: 64, left: 72 }
const fmt = (n) => `${n.toLocaleString('ru-RU')} BYN`

// ЛР12: линейный график на D3. D3 считает шкалы и путь линии, а DOM рисует React —
// так элементы графика остаются обычными React-узлами (фокус, aria, тесты)
function PriceChart({ points, yMax, titleId, descId }) {
  const [active, setActive] = useState(null)
  const x = scalePoint()
    .domain(points.map((p) => p.category))
    .range([M.left, W - M.right])
    .padding(0.5)
  const y = scaleLinear().domain([0, yMax]).range([H - M.bottom, M.top])
  const path = line()
    .x((p) => x(p.category))
    .y((p) => y(p.avgPrice))(points)
  const tip = active === null ? null : points[active]

  return (
    <div style={{ position: 'relative' }}>
      {/* role=group + подписи: скринридер слышит название графика, потом каждую точку */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="group"
        aria-labelledby={titleId}
        aria-describedby={descId}
        style={{ display: 'block', overflow: 'visible' }}
      >
        {/* Только горизонтальная сетка по делениям Y — минимум «графического мусора» */}
        {y.ticks(5).map((t) => (
          <g key={t} aria-hidden="true">
            <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} stroke="#e7e5e4" />
            <text x={M.left - 10} y={y(t)} dy="0.32em" textAnchor="end" fontSize="13" fill="#57534e">
              {t}
            </text>
          </g>
        ))}
        <g aria-hidden="true">
          {points.map((p) => (
            <text key={p.category} x={x(p.category)} y={H - M.bottom + 24} textAnchor="middle" fontSize="13" fill="#44403c">
              {p.category}
            </text>
          ))}
          <text x={(M.left + W - M.right) / 2} y={H - 12} textAnchor="middle" fontSize="14" fill="#1c1917">
            Категория курсов
          </text>
          <text
            transform={`translate(18 ${(M.top + H - M.bottom) / 2}) rotate(-90)`}
            textAnchor="middle"
            fontSize="14"
            fill="#1c1917"
          >
            Средняя цена, BYN
          </text>
          <path d={path} fill="none" stroke="#0f766e" strokeWidth="3" />
        </g>
        {points.map((p, i) => (
          <g key={p.category}>
            <text x={x(p.category)} y={y(p.avgPrice) - 14} textAnchor="middle" fontSize="13" fontWeight="600" fill="#115e59" aria-hidden="true">
              {p.avgPrice}
            </text>
            {/* Точка доступна с клавиатуры: Tab показывает ту же подсказку, что и наведение мыши */}
            <circle
              className="chart-point"
              cx={x(p.category)}
              cy={y(p.avgPrice)}
              r={active === i ? 9 : 7}
              fill={active === i ? '#115e59' : '#0f766e'}
              stroke="#fff"
              strokeWidth="2"
              tabIndex={0}
              role="img"
              aria-label={`${p.category}: средняя цена ${fmt(p.avgPrice)}, от ${p.minPrice} до ${p.maxPrice} BYN, курсов: ${p.count}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            />
          </g>
        ))}
      </svg>

      {/* Подсказка дублирует aria-label точки, поэтому скрыта от скринридера */}
      {tip && (
        <div
          className="chart-tooltip"
          data-testid="chart-tooltip"
          aria-hidden="true"
          style={{
            left: `${(x(tip.category) / W) * 100}%`,
            top: `${(y(tip.avgPrice) / H) * 100}%`,
          }}
        >
          <strong>{tip.category}</strong>
          <br />
          Средняя цена: {fmt(tip.avgPrice)}
          <br />
          Диапазон: {tip.minPrice}–{tip.maxPrice} BYN
          <br />
          Курсов: {tip.count}
        </div>
      )}
    </div>
  )
}

PriceChart.propTypes = {
  points: PropTypes.arrayOf(
    PropTypes.shape({
      category: PropTypes.string.isRequired,
      avgPrice: PropTypes.number.isRequired,
      minPrice: PropTypes.number.isRequired,
      maxPrice: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    }),
  ).isRequired,
  yMax: PropTypes.number.isRequired,
  titleId: PropTypes.string.isRequired,
  descId: PropTypes.string.isRequired,
}

export default PriceChart
