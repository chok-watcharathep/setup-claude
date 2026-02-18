import { createTheme } from '@mui/material/styles'
import {
  brandPrimaryScale,
  brandSecondaryScale,
  brandTertiaryScale,
  grayScale,
  systemRedScale,
  systemYellowScale,
  systemGreenScale,
  systemBlueScale,
  brandCiColors,
  transparentColors,
  accentColors,
} from './colors'
import { semanticTokens } from './tokens.theme'

// Re-export scales so external files can import from base.theme.ts as before
export {
  brandPrimaryScale,
  brandSecondaryScale,
  brandTertiaryScale,
  grayScale,
  systemRedScale,
  systemYellowScale,
  systemGreenScale,
  systemBlueScale,
  brandCiColors,
  transparentColors,
  accentColors,
}

// ─── Base Theme ───────────────────────────────────────────────────────────────

export const baseTheme = createTheme({
  palette: {
    primary: {
      ...brandPrimaryScale,
      main: brandPrimaryScale[500],
      light: brandPrimaryScale[300],
      dark: brandPrimaryScale[700],
      contrastText: '#ffffff',
    },
    secondary: {
      ...brandSecondaryScale,
      main: brandSecondaryScale[500],
      light: brandSecondaryScale[300],
      dark: brandSecondaryScale[600],
      contrastText: grayScale[900],
    },
    error: {
      ...systemRedScale,
      main: systemRedScale[500],
      light: systemRedScale[300],
      dark: systemRedScale[700],
      contrastText: '#ffffff',
    },
    warning: {
      ...systemYellowScale,
      main: systemYellowScale[500],
      light: systemYellowScale[300],
      dark: systemYellowScale[700],
      contrastText: '#ffffff',
    },
    info: {
      ...systemBlueScale,
      main: systemBlueScale[500],
      light: systemBlueScale[300],
      dark: systemBlueScale[700],
      contrastText: '#ffffff',
    },
    success: {
      ...systemGreenScale,
      main: systemGreenScale[500],
      light: systemGreenScale[300],
      dark: systemGreenScale[700],
      contrastText: '#ffffff',
    },
    text: {
      primary: grayScale[900],
      secondary: grayScale[500],
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    divider: grayScale[200],
    // ── Custom palette extensions (types: src/types/mui.d.ts) ──
    brandPrimary: brandPrimaryScale,
    brandSecondary: brandSecondaryScale,
    brandTertiary: brandTertiaryScale,
    gray: grayScale,
    brandCi: brandCiColors,
    transparent: transparentColors,
    accent: accentColors,
    tokens: semanticTokens,
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
})
