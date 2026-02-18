import type { ThemeOptions } from '@mui/material/styles'

export const cardTheme: ThemeOptions['components'] = {
  MuiCard: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        borderRadius: 12,
        border: '1px solid',
        borderColor: 'divider',
      },
    },
  },
}
