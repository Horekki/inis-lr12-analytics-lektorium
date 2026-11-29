import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { clearCart, removeFromCart, selectTotal } from '../../store/cartSlice.js'

// Страница корзины: список позиций, итог и очистка; данные только из store
function CartPanel() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const message = useSelector((state) => state.cart.message)
  const total = useSelector(selectTotal)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const cancelRef = useRef(null)

  return (
    <Paper elevation={1} sx={{ p: { xs: 2, sm: 3 } }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Корзина
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {message}
      </Typography>
      {items.length === 0 ? (
        <Typography sx={{ my: 2 }}>Корзина пуста</Typography>
      ) : (
        <List aria-label="Позиции корзины">
          {items.map((item) => (
            <ListItem
              key={item.id}
              divider
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label={`Удалить ${item.title}`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              }
            >
              <ListItemText
                primary={item.title}
                secondary={`${item.quantity} × ${item.price} BYN`}
              />
            </ListItem>
          ))}
        </List>
      )}
      <Typography variant="h6" component="p" color="primary" sx={{ my: 2 }} data-testid="cart-total">
        Итого: {total} BYN
      </Typography>
      <Button
        fullWidth
        variant="outlined"
        disabled={items.length === 0}
        aria-haspopup="dialog"
        onClick={() => setConfirmOpen(true)}
      >
        Очистить корзину
      </Button>
      {/* Необратимое действие — alertdialog: скринридер сразу зачитывает вопрос */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        role="alertdialog"
        aria-labelledby="clear-title"
        aria-describedby="clear-desc"
        // autoFocus в Edge иногда перебивает ловушка фокуса (фокус уходит на сам Paper) — ставим фокус после анимации
        slotProps={{ transition: { onEntered: () => cancelRef.current?.focus() } }}
      >
        <DialogTitle id="clear-title" component="h2">
          Очистить корзину?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-desc">
            Все курсы будут удалены из корзины. Отменить это нельзя.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          {/* Фокус по умолчанию на безопасной кнопке */}
          <Button ref={cancelRef} onClick={() => setConfirmOpen(false)}>
            Отмена
          </Button>
          <Button
            color="error"
            onClick={() => {
              dispatch(clearCart())
              setConfirmOpen(false)
            }}
          >
            Очистить
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}

export default CartPanel
