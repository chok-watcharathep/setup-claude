import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Pagination Theme ─────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=453-1889
//
// Item size: 36×36px (min-width: 36px)
// Active: pill shape (borderRadius 100px), primary-medium bg (#945dff), white semibold text
// Inactive: rounded rect (borderRadius 8px = radius/s), transparent, gray-900 regular text
// Nav arrows (prev/next): ghost, disabled at 40% opacity
// Gap between items: 4px (space/4)
//
// Figma defines no component-level tokens for Pagination — semantic tokens are used directly.

export const paginationTheme: ThemeOptions['components'] = {
  MuiPagination: {
    defaultProps: {
      shape: 'rounded',
    },
    styleOverrides: {
      ul: {
        gap: 4,
      },
    },
  },

  MuiPaginationItem: {
    styleOverrides: {
      root: {
        margin: 0,
        height: 36,
        minWidth: 36,
        borderRadius: 8,              // radius/s
        fontSize: '1rem',             // body-m: 16px
        lineHeight: '1.5rem',         // 24px
        fontWeight: 400,
        color: semanticTokens.text.base.primary,
        transition: 'background-color 150ms ease, color 150ms ease',

        '&:hover': {
          backgroundColor: semanticTokens.background.brand.primaryLight2,
        },

        '&.Mui-selected': {
          backgroundColor: semanticTokens.background.brand.primaryMedium,
          color: semanticTokens.text.base.white,
          fontWeight: 600,
          borderRadius: '100px',

          '&:hover': {
            backgroundColor: semanticTokens.background.brand.primaryMedium,
          },
        },

        '&.Mui-focusVisible': {
          outline: `2px solid ${semanticTokens.background.brand.primaryMedium}`,
          outlineOffset: 2,
        },
      },

      previousNext: {
        color: semanticTokens.text.base.primary,

        '&.Mui-disabled': {
          opacity: 0.4,
          color: semanticTokens.text.base.primary,
        },
      },

      ellipsis: {
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
  },
}
