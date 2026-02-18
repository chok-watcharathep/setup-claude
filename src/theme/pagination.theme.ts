import type { ThemeOptions } from '@mui/material/styles'

export const paginationTheme: ThemeOptions['components'] = {
  MuiPagination: {
    defaultProps: {
      shape: 'rounded',
    },
    styleOverrides: {
      root: {},
    },
  },
}
