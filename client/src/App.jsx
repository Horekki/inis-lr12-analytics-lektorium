import { useEffect, useState } from 'react'
import { Alert, AppBar, Box, Button, Container, Grid, Link, Toolbar, Typography } from '@mui/material'
import Logo from './components/Logo/Logo.jsx'
import CartIcon from './components/CartIcon/CartIcon.jsx'
import CartPanel from './components/CartPanel/CartPanel.jsx'
import ProductCard from './components/ProductCard/ProductCard.jsx'
import Analytics from './components/Analytics/Analytics.jsx'
import { fetchCourses } from './api/courses.js'
import courseImage from './assets/course.svg'

// «Страницы»: #cart, каталог и (ЛР12) путь /analytics. Роутер ради трёх экранов не тянем:
// pushState без перезагрузки — корзина в Redux не теряется; popstate — кнопка «Назад»
function useLocation() {
  const read = () => ({ path: window.location.pathname, hash: window.location.hash })
  const [loc, setLoc] = useState(read)
  useEffect(() => {
    const onChange = () => setLoc(read())
    window.addEventListener('hashchange', onChange)
    window.addEventListener('popstate', onChange)
    return () => {
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('popstate', onChange)
    }
  }, [])
  return loc
}

function goAnalytics(e) {
  e.preventDefault()
  window.history.pushState(null, '', '/analytics')
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function App() {
  const { path, hash } = useLocation()
  // Хеш-ссылки (#cart, #catalog) работают и с /analytics; аналитика — только «чистый» путь
  const page = hash === '#cart' ? 'cart' : path === '/analytics' && !hash ? 'analytics' : 'catalog'
  const [courses, setCourses] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetchCourses()
      .then((list) => {
        setCourses(list)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 4 }}>
      {/* Ссылка-пропуск: первым Tab можно перепрыгнуть шапку сразу к контенту.
          preventDefault — иначе #main затрёт hash-«страницу» #cart */}
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main').focus()
        }}
      >
        Перейти к содержимому
      </a>
      <AppBar position="static" color="transparent" elevation={0} sx={{ mb: 3 }}>
        <Container maxWidth="md">
          <Toolbar
            component="nav"
            aria-label="Основная навигация"
            disableGutters
            sx={{ justifyContent: 'space-between', py: 1 }}
          >
            <Link href="#catalog" aria-label="Каталог">
              <Logo />
            </Link>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                href="/analytics"
                onClick={goAnalytics}
                aria-current={page === 'analytics' ? 'page' : undefined}
              >
                Аналитика
              </Button>
              <CartIcon />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* tabIndex=-1: после skip-ссылки фокус реально переходит в main */}
      <Container component="main" id="main" tabIndex={-1} maxWidth="md" sx={{ outline: 'none' }}>
        {page === 'analytics' ? (
          <Analytics />
        ) : page === 'cart' ? (
          <>
            <Button href="#catalog" sx={{ mb: 2 }}>
              ← В каталог
            </Button>
            <CartPanel />
          </>
        ) : (
          <>
            <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
              Каталог курсов
            </Typography>
            {status === 'loading' && <Typography role="status">Загрузка каталога…</Typography>}
            {status === 'error' && (
              <Alert severity="error">
                Не удалось загрузить каталог. Проверьте, запущен ли сервер (server/, порт 5228).
              </Alert>
            )}
            {status === 'ok' && courses.length === 0 && (
              <Typography>Каталог пуст — добавьте курсы через API (POST /api/courses).</Typography>
            )}
            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {courses.map((course) => (
                <Grid size={{ xs: 12, sm: 6 }} key={course._id}>
                  {/* shortcut: картинка всегда локальная, поле image из API не используем */}
                  <ProductCard
                    id={course._id}
                    title={course.title}
                    price={course.price}
                    description={course.description}
                    image={courseImage}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>
    </Box>
  )
}

export default App
