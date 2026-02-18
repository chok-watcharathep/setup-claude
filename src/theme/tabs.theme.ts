import type { ThemeOptions } from '@mui/material/styles'

export const tabsTheme: ThemeOptions['components'] = {
  MuiTabs: {
    styleOverrides: {
      root: {},
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'none',
      },
    },
  },
}
