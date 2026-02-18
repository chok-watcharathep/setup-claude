import type { ThemeOptions } from '@mui/material/styles'

export const linkTheme: ThemeOptions['components'] = {
  MuiLink: {
    defaultProps: {
      underline: 'hover',
    },
    styleOverrides: {
      root: {},
    },
  },
}
