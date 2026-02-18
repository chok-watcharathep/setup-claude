import type { ThemeOptions } from '@mui/material/styles'

export const containerTheme: ThemeOptions['components'] = {
  MuiContainer: {
    defaultProps: {
      maxWidth: 'lg',
    },
    styleOverrides: {
      root: {},
    },
  },
}
