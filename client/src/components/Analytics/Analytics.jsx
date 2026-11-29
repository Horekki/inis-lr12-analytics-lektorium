import { useEffect, useState } from 'react'
import {
  Alert,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import PriceChart from '../PriceChart/PriceChart.jsx'
import { fetchSummary } from '../../api/analytics.js'
import { toChartPoints } from '../../utils/chartData.js'

// ЛР12: страница /analytics — запрос агрегатов к API, график и та же сводка таблицей
function Analytics() {
  const [summary, setSummary] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetchSummary()
      .then((data) => {
        setSummary(data)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  const { points, yMax } = toChartPoints(summary?.byCategory)

  return (
    <>
      <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
        Аналитика каталога
      </Typography>
      {status === 'loading' && <Typography role="status">Загрузка аналитики…</Typography>}
      {status === 'error' && (
        <Alert severity="error">
          Не удалось загрузить аналитику. Проверьте, запущен ли сервер (server/, порт 5228).
        </Alert>
      )}
      {status === 'ok' && points.length === 0 && <Typography>В каталоге пока нет курсов для анализа.</Typography>}
      {points.length > 0 && (
        <>
          <Paper component="section" aria-labelledby="chart-title" sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
            <Typography id="chart-title" variant="h2" component="h2" sx={{ mb: 0.5 }}>
              Средняя цена курса по категориям
            </Typography>
            <Typography id="chart-desc" color="text.secondary" sx={{ mb: 2 }}>
              {summary.totalCourses} курсов в {points.length} категориях. Наведите курсор или перейдите
              Tab на точку, чтобы увидеть диапазон цен и число курсов.
            </Typography>
            <PriceChart points={points} yMax={yMax} titleId="chart-title" descId="chart-desc" />
          </Paper>

          {/* Таблица — текстовая альтернатива графику (WCAG 1.1.1) и точные числа для сверки */}
          <TableContainer component={Paper}>
            <Table size="small" aria-labelledby="table-title">
              <caption id="table-title" style={{ captionSide: 'top', textAlign: 'left', fontWeight: 600 }}>
                Данные графика
              </caption>
              <TableHead>
                <TableRow>
                  <TableCell component="th" scope="col">Категория</TableCell>
                  <TableCell component="th" scope="col" align="right">Средняя цена, BYN</TableCell>
                  <TableCell component="th" scope="col" align="right">Мин.–макс., BYN</TableCell>
                  <TableCell component="th" scope="col" align="right">Курсов</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {points.map((p) => (
                  <TableRow key={p.category}>
                    <TableCell component="th" scope="row">{p.category}</TableCell>
                    <TableCell align="right">{p.avgPrice}</TableCell>
                    <TableCell align="right">{p.minPrice}–{p.maxPrice}</TableCell>
                    <TableCell align="right">{p.count}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </>
  )
}

export default Analytics
