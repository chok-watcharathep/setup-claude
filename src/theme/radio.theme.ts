import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Radio Theme ──────────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=3750-3569
//
// Unselected: fill/base/gray-medium border (#a5a2a9) · white bg
// Selected:   fill/brand/primary-dark fill (#5f18bf) · inner white dot
// Disabled icon:  opacity 40%
// Disabled label: text/base/tertiary (#a5a2a9) — color change, not opacity
//
// Figma defines no component-level tokens — semantic tokens used directly.

export const radioTheme: ThemeOptions['components'] = {
  MuiRadio: {
    defaultProps: {
      color: 'primary',
    },
    styleOverrides: {
      root: {
        // Unselected border: fill/base/gray-medium
        color: semanticTokens.fill.base.grayMedium,
        padding: 9,

        '&.Mui-checked': {
          color: semanticTokens.fill.brand.primaryDark,
        },

        '&.Mui-disabled': {
          opacity: 0.4,
          // Restore each state color — prevents MUI default disabled grey from overriding
          color: semanticTokens.fill.base.grayMedium,
          '&.Mui-checked': {
            color: semanticTokens.fill.brand.primaryDark,
          },
        },
      },
    },
  },

  // Disabled label uses text/base/tertiary (color change, not opacity)
  MuiFormControlLabel: {
    styleOverrides: {
      root: {
        '&.Mui-disabled .MuiFormControlLabel-label': {
          color: semanticTokens.text.base.tertiary,
        },
      },
    },
  },
}
