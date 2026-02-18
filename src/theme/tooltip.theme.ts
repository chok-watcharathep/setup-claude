import type { ThemeOptions } from '@mui/material/styles'

export const tooltipTheme: ThemeOptions['components'] = {
  MuiTooltip: {
    defaultProps: {
      arrow: true,
    },
    styleOverrides: {
      tooltip: {
        borderRadius: 4,
      },
    },
  },
}
