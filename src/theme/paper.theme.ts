import type { ThemeOptions } from '@mui/material/styles'

export const paperTheme: ThemeOptions['components'] = {
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        borderRadius: 8,
      },
    },
  },
}
