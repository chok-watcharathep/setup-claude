import type { ThemeOptions } from '@mui/material/styles'
import { componentTokens, semanticTokens } from './tokens.theme'

// Figma: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5300-3457
//
// The dropdown trigger shares the same 48px outlined input design as TextField.
// MuiOutlinedInput overrides in text-field.theme.ts apply here too.
// This file adds Select-specific overrides:
//   — chevron icon colour & size
//   — select value display font / colour
//   — menu Paper shape, border, and shadow
//   — menu list padding

const inp = componentTokens.input

export const selectTheme: ThemeOptions['components'] = {
  MuiSelect: {
    defaultProps: {
      variant: 'outlined',
    },
    styleOverrides: {
      // The visible display div rendered by Select inside OutlinedInput
      select: {
        paddingTop: 0,
        paddingBottom: 0,
        fontSize: '1rem',       // body-m-regular: 16px
        lineHeight: '1.5rem',   // 24px
        fontWeight: 400,
        color: inp.outline.textFill,
      },

      // Chevron / arrow-down icon
      icon: {
        color: inp.outline.icon,
        fontSize: '1.25rem', // 20px
        transition: 'transform 0.2s ease',

        '&.Mui-disabled': {
          color: inp.outline.textDisable,
        },
      },
    },
  },

  // ── Dropdown menu container ────────────────────────────────────────────────
  MuiMenu: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: theme.spacing(1),
        border: `1px solid ${semanticTokens.border.base.grayLight}`,
        boxShadow: '0px 4px 16px 0px rgba(0, 0, 0, 0.08)',
        marginTop: theme.spacing(0.5),
      }),
      list: ({ theme }) => ({
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
      }),
    },
  },
}
