import PropTypes from 'prop-types'
import { Button, ButtonGroup, Typography } from '@mui/material'

// Селектор количества на MUI ButtonGroup
function QuantitySelector({ value, min = 1, max = 99, onChange }) {
  return (
    <ButtonGroup variant="outlined" size="small" aria-label="Количество">
      <Button
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        aria-label="Уменьшить"
      >
        −
      </Button>
      {/* Было: число внутри disabled-кнопки — скринридер читал «1, кнопка, недоступно».
          Теперь <output> с aria-live: при «+»/«−» новое значение зачитывается вслух */}
      <Button
        component="output"
        aria-live="polite"
        aria-label={`Количество: ${value}`}
        role={undefined /* ButtonBase навязывает role="button" не-кнопкам — снимаем */}
        tabIndex={-1}
        disableRipple
        sx={{ pointerEvents: 'none', minWidth: 48, color: 'text.primary' }}
      >
        <Typography component="span" fontWeight={600}>
          {value}
        </Typography>
      </Button>
      <Button
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        aria-label="Увеличить"
      >
        +
      </Button>
    </ButtonGroup>
  )
}

QuantitySelector.propTypes = {
  value: PropTypes.number.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  onChange: PropTypes.func.isRequired,
}

export default QuantitySelector
