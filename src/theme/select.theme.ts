import type { ThemeOptions } from '@mui/material/styles'

export const selectTheme: ThemeOptions['components'] = {
  MuiSelect: {
    styleOverrides: {
      root: {},
    },
  },
}
