import type { ThemeOptions } from '@mui/material/styles'

export const palette: ThemeOptions['palette'] = {
  primary: {
    main: '#1976d2',
  },
  secondary: {
    main: '#9c27b0',
  },
  error: {
    main: '#d32f2f',
  },
  warning: {
    main: '#ed6c02',
  },
  info: {
    main: '#0288d1',
  },
  success: {
    main: '#2e7d32',
  },
}

export const breakpoints: ThemeOptions['breakpoints'] = {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
}

export const shape: ThemeOptions['shape'] = {
  borderRadius: 8,
}

export const spacing = 8
