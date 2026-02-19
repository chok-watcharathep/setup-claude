import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Tabs Theme ───────────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5340-5797
//
// Active:   2px border/brand/primary-dark underline · text/base/primary · semibold 600
// Inactive: 1px border/base/gray-light underline    · text/base/secondary · regular 400
// Hover:    text/base/primary · 1px border/brand/primary-dark underline
// Padding:  12px top/bottom · 24px left/right
// Shape:    border-radius 8px top-left / top-right · gap 4px (icon + label)
//
// Gray underline is drawn via ::after (no layout impact) so the MUI indicator
// slides smoothly on top without any layout shift or default-behaviour changes.
//
// Figma defines no component-level tokens for Tabs — semantic tokens used directly.

export const tabsTheme: ThemeOptions['components'] = {
  MuiTabs: {
    styleOverrides: {
      root: {
        minHeight: 'unset',
      },
      // MUI sliding indicator → smooth active-tab transition
      indicator: {
        backgroundColor: semanticTokens.border.brand.primaryDark,
        height: 2,
      },
    },
  },

  MuiTab: {
    defaultProps: {
      disableRipple: true,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        position: 'relative',
        textTransform: 'none',
        minHeight: 'unset',
        paddingTop: theme.spacing(1.5),
        paddingBottom: theme.spacing(1.5),
        paddingLeft: theme.spacing(3),
        paddingRight: theme.spacing(3),
        fontSize: '1rem',        // body-m: 16px
        lineHeight: '1.5rem',    // 24px
        fontWeight: 400,
        color: semanticTokens.text.base.secondary,
        borderRadius: `${theme.spacing(1)} ${theme.spacing(1)} 0 0`,
        gap: theme.spacing(0.5),

        // 1px gray underline via ::after — zero layout impact, always visible on hover
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: semanticTokens.border.base.grayLight,
          pointerEvents: 'none',
        },

        '&:hover': {
          color: semanticTokens.text.base.primary,
          backgroundColor: 'transparent',
          '&::after': { backgroundColor: semanticTokens.border.brand.primaryDark },
        },

        '&.Mui-selected': {
          color: semanticTokens.text.base.primary,
          fontWeight: 600,
          // Hide the ::after on selected — the sliding indicator handles the underline
          '&::after': { display: 'none' },
        },

        '&.Mui-focusVisible': {
          outline: `2px solid ${semanticTokens.border.brand.primaryDark}`,
          outlineOffset: -2,
        },
      }),
    },
  },
}
