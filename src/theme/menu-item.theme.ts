import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// Figma: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5300-3457
//
// MenuItem (list item inside the dropdown menu):
//   Height:      40px min
//   Padding:     8px top/bottom · 16px left/right
//   Font:        body-m (16px / 24px)
//   Default:     transparent background · gray-900 text
//   Hover:       background/brand/primary-light (primary[50])
//   Selected:    background/brand/primary-light · text/brand/primary-dark · 600 weight
//   Disabled:    text/base/tertiary · opacity 1 (explicit token, not MUI default opacity)
//   Focus:       same as hover (keyboard navigation)
//
// Figma defines no component-level tokens for MenuItem → semanticTokens used directly.

export const menuItemTheme: ThemeOptions['components'] = {
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        minHeight: 40,
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
        gap: theme.spacing(1),
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 400,
        color: semanticTokens.text.base.primary,
        backgroundColor: 'transparent',
        borderRadius: 0,

        '&:hover': {
          backgroundColor: semanticTokens.background.brand.primaryLight,
        },

        '&.Mui-selected': {
          backgroundColor: semanticTokens.background.brand.primaryLight,
          color: semanticTokens.text.base.primary,
          fontWeight: 600,

          '&:hover': {
            backgroundColor: semanticTokens.background.brand.primaryLight2,
          },
        },

        '&.Mui-disabled': {
          color: semanticTokens.text.base.tertiary,
          opacity: 1,
        },

        // Keyboard focus — matches hover
        '&.Mui-focusVisible': {
          backgroundColor: semanticTokens.background.brand.primaryLight,
        },
      }),
    },
  },
}
