# Лекториум — ИНИС, лабораторная работа №12 (визуализация данных, D3.js)

Максимович Р. А., гр. 310101, БГУИР. Вариант 3: каталог товаров (e-commerce) — страница `/analytics` с линейным графиком средней цены курсов по категориям.

- `server/` — API (Express 5 + MongoDB) из ЛР8/ЛР11 + **`GET /api/analytics/summary`** (MongoDB `aggregate`). Порт 5228, отдаёт и собранный фронт.
- `client/` — React-приложение (Vite, Redux Toolkit, MUI) + страница **`/analytics`** с графиком на **D3.js**. Dev-порт 5212.

## Новый эндпоинт

`GET /api/analytics/summary` — группировка курсов по категории на стороне MongoDB (`$group` → `$project` → `$sort`):

```json
{
  "currency": "BYN",
  "totalCourses": 15,
  "byCategory": [
    { "category": "Маркетинг", "avgPrice": 27, "minPrice": 19, "maxPrice": 35, "count": 2 },
    { "category": "Дизайн", "avgPrice": 40.67, "minPrice": 25, "maxPrice": 52, "count": 3 }
  ]
}
```

Код: `server/controllers/analyticsController.js`, график: `client/src/components/PriceChart/PriceChart.jsx`, подготовка данных: `client/src/utils/chartData.js`.

## Запуск

Нужны Node.js 20+ и Docker (MongoDB из ЛР8).

```bash
docker start inis-lr8-mongo        # MongoDB на 27017 (первый раз: docker run -d --name inis-lr8-mongo -p 27017:27017 mongo)

# сервер
cd server
npm install
cp .env.example .env               # PORT=5228, база lektorium12
npm run seed                       # 15 курсов в 5 категориях (база пересоздаётся)

# клиент: сборка, которую отдаёт сервер
cd ../client
npm install
npm run build

cd ../server
npm start                          # → http://localhost:5228/analytics
```

Режим разработки клиента (горячая перезагрузка): при запущенном сервере `cd client && npm run dev` → http://localhost:5212/analytics (`/api` проксируется на 5228).

## Тесты

```bash
cd server && npm test          # node --test: конвейер aggregate + очистка XSS (4 теста)
cd client && npm test          # Jest: 20 тестов, в т.ч. toChartPoints и страница аналитики
cd client && npm run test:e2e  # Playwright (Edge): 7 тестов, API мокается; axe на /analytics
```

## Доступность графика

Точки графика доступны с клавиатуры (Tab) и показывают ту же подсказку, что и при наведении; у каждой точки есть текстовая подпись для экранного диктора; под графиком — таблица «Данные графика».
