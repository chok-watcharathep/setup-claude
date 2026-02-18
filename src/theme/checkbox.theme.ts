import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Checkbox Theme ───────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=401-159
//
// Unchecked:     fill/base/gray-medium icon (#a5a2a9) · fill/base/white bg
// Checked:       background/brand/primary-medium fill (#945dff) · white checkmark
// Indeterminate: background/brand/primary-medium fill (#945dff) · white dash
// Disabled:      opacity 40% — preserved for all three states above
//
// Figma defines no component-level tokens — semantic tokens used directly.

export const checkboxTheme: ThemeOptions['components'] = {
  MuiCheckbox: {
    defaultProps: {
      color: 'primary',
    },
    styleOverrides: {
      root: {
        // Unchecked border color: fill/base/gray-medium
        color: semanticTokens.fill.base.grayMedium,
        padding: 9,

        '&.Mui-checked': {
          color: semanticTokens.background.brand.primaryDark,
        },

        '&.MuiCheckbox-indeterminate': {
          color: semanticTokens.background.brand.primaryDark,
        },

        '&.Mui-disabled': {
          opacity: 0.4,
          // Restore each state color — prevents MUI default disabled grey from overriding
          color: semanticTokens.fill.base.grayMedium,
          '&.Mui-checked': {
            color: semanticTokens.background.brand.primaryDark,
          },
          '&.MuiCheckbox-indeterminate': {
            color: semanticTokens.background.brand.primaryDark,
          },
        },
      },
    },
  },
}
