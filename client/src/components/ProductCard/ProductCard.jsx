import { useState } from 'react'
import { useDispatch } from 'react-redux'
import PropTypes from 'prop-types'
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Stack,
  Typography,
} from '@mui/material'
import QuantitySelector from '../QuantitySelector/QuantitySelector.jsx'
import QuickView from '../QuickView/QuickView.jsx'
import { addToCart, buyNow } from '../../store/cartSlice.js'

// Карточка MUI Card: количество локально, действия корзины через store
function ProductCard({ id, title, price, image, description = '' }) {
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [quickOpen, setQuickOpen] = useState(false)

  return (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardMedia
        component="img"
        image={image}
        alt={title}
        sx={{ height: { xs: 160, sm: 200 }, objectFit: 'contain', bgcolor: '#fafaf9', p: 2 }}
      />
      <CardContent>
        <Typography variant="h2" component="h2" gutterBottom>
          {title}
        </Typography>
        {/* Цена — не заголовок: <p> вместо <h6>, иначе ломается порядок заголовков h1→h2→h6 */}
        <Typography variant="h6" component="p" color="primary" sx={{ mb: 2 }}>
          {price * quantity} BYN
        </Typography>
        <QuantitySelector value={quantity} onChange={setQuantity} />
        {/* Настоящая кнопка: попадает в Tab-порядок и нажимается Enter/Пробелом */}
        <Button
          size="small"
          aria-haspopup="dialog"
          aria-label={`Быстрый просмотр: ${title}`}
          onClick={() => setQuickOpen(true)}
          sx={{ display: 'flex', mt: 1, px: 0 }}
        >
          Быстрый просмотр
        </Button>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} width="100%">
          <Button
            fullWidth
            variant="contained"
            onClick={() => dispatch(addToCart({ id, title, price, quantity }))}
          >
            В корзину
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => dispatch(buyNow(quantity))}
          >
            Купить сейчас
          </Button>
        </Stack>
      </CardActions>
      <QuickView
        open={quickOpen}
        onClose={() => setQuickOpen(false)}
        id={id}
        title={title}
        price={price}
        description={description}
        image={image}
      />
    </Card>
  )
}

ProductCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  description: PropTypes.string,
}

export default ProductCard
