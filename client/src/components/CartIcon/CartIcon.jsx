import { useSelector } from 'react-redux'
import { Badge, IconButton } from '@mui/material'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import { selectCount } from '../../store/cartSlice.js'

// Иконка корзины: ссылка на #cart, счётчик из store
function CartIcon() {
  const count = useSelector(selectCount)

  return (
    <IconButton href="#cart" aria-label={`Корзина: ${count}`} color="primary" size="large">
      <Badge badgeContent={count} color="primary" max={99} showZero={false}>
        <ShoppingCartOutlinedIcon />
      </Badge>
    </IconButton>
  )
}

export default CartIcon
