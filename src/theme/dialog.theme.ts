import type { ThemeOptions } from '@mui/material/styles'

export const dialogTheme: ThemeOptions['components'] = {
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: 12,
      },
    },
  },
}
