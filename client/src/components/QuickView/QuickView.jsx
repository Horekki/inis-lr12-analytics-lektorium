import PropTypes from 'prop-types'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import Reviews from '../Reviews/Reviews.jsx'

// Окно быстрого просмотра на MUI Dialog: role="dialog" + aria-modal, ловушка фокуса,
// закрытие по Esc и возврат фокуса на кнопку-открывашку — всё это делает Modal внутри Dialog
function QuickView({ open, onClose, id, title, price, description, image }) {
  const titleId = `quick-title-${id}`
  const descId = `quick-desc-${id}`
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={descId}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle id={titleId} component="h2" sx={{ pr: 6 }}>
        {title}
      </DialogTitle>
      <IconButton aria-label="Закрыть" onClick={onClose} sx={{ position: 'absolute', top: 8, right: 8 }}>
        <CloseIcon />
      </IconButton>
      <DialogContent>
        {/* Картинка-обложка повторяет название — для скринридера это шум, поэтому alt пустой */}
        <Box component="img" src={image} alt="" sx={{ width: '100%', height: 160, objectFit: 'contain' }} />
        {/* Цена тёмно-бирюзовым из темы: 5,47:1 на белом (было #5eead4 — 1,5:1) */}
        <Typography color="primary" fontWeight={600} sx={{ my: 1 }}>
          {price} BYN
        </Typography>
        <Typography id={descId} color="text.secondary">
          {description || 'Описание курса появится позже.'}
        </Typography>
        <Reviews courseId={id} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Закрыть</Button>
      </DialogActions>
    </Dialog>
  )
}

QuickView.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  description: PropTypes.string,
  image: PropTypes.string.isRequired,
}

export default QuickView
