import type { ThemeOptions } from '@mui/material/styles'

export const progressbarTheme: ThemeOptions['components'] = {
  MuiLinearProgress: {
    styleOverrides: {
      root: {
        borderRadius: 4,
      },
    },
  },
}
