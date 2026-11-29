import { Box } from '@mui/material'
import logoSvg from '../../assets/logo.svg'

function Logo() {
  return (
    <Box
      component="img"
      src={logoSvg}
      alt="Лекториум"
      sx={{ height: { xs: 36, sm: 44 }, display: 'block' }}
    />
  )
}

export default Logo
