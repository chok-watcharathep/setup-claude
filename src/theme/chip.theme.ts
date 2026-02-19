import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Chip Theme ───────────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=4693-2554
//
// Size → height × border-radius × horizontal-padding:
//   small  → xs: 28px · radius  8px · px 12px
//   medium → sm: 36px · radius 12px · px 12px
//   large  → md: 48px · radius 16px · px 16px
//
// States via MUI API:
//   Default  — variant="outlined" (default prop) · fill/base/white · border/base/gray-medium
//   Hover    — background/brand/primary-light-2 · border/brand/primary-medium (CSS :hover)
//   Selected — variant="filled" color="primary" · background/brand/primary-medium · text/base/white
//   Disabled — disabled prop (either variant) · fill/base/gray-light · 40% opacity
//
// Figma defines no component-level tokens for Chip → semanticTokens used directly.

export const chipTheme: ThemeOptions['components'] = {
  MuiChip: {
    defaultProps: {
      variant: 'outlined',
    },
    styleOverrides: {
      root: ({ theme }) => ({
        fontFamily: 'inherit',
        fontSize: '1rem',     // body-m: 16px
        lineHeight: '1.5rem', // 24px
        fontWeight: 400,
        gap: theme.spacing(0.5),
      }),

      // ── Outlined (Default + Hover + Disabled states) ─────────────────────
      outlined: {
        backgroundColor: semanticTokens.fill.base.white,
        borderColor: semanticTokens.border.base.grayMedium,
        color: semanticTokens.text.base.primary,

        '&:hover': {
          backgroundColor: semanticTokens.background.brand.primaryLight2,
          borderColor: semanticTokens.border.brand.primaryMedium,
        },

        '&.Mui-disabled': {
          backgroundColor: semanticTokens.fill.base.grayLight,
          borderColor: semanticTokens.border.base.grayMedium,
          color: semanticTokens.text.base.primary,
          opacity: 0.4,
        },
      },

      // ── Filled Primary (Selected state) ───────────────────────────────────
      filledPrimary: {
        backgroundColor: semanticTokens.background.brand.primaryMedium,
        color: semanticTokens.text.base.white,

        '&.Mui-disabled': {
          backgroundColor: semanticTokens.fill.base.grayLight,
          color: semanticTokens.text.base.primary,
          opacity: 0.4,
        },
      },

      // ── Sizes ─────────────────────────────────────────────────────────────
      sizeSmall: ({ theme }) => ({
        height: 28,
        borderRadius: theme.spacing(1),
        paddingLeft: theme.spacing(1.5),
        paddingRight: theme.spacing(1.5),
      }),
      sizeMedium: ({ theme }) => ({
        height: 36,
        borderRadius: theme.spacing(1.5),
        paddingLeft: theme.spacing(1.5),
        paddingRight: theme.spacing(1.5),
      }),

      // ── Label (root owns padding; label has none) ──────────────────────────
      label: {
        paddingLeft: 0,
        paddingRight: 0,
      },
      labelSmall: {
        paddingLeft: 0,
        paddingRight: 0,
      },

      // ── Icon & delete icon ─────────────────────────────────────────────────
      icon: {
        margin: 0,
        fontSize: '1.5rem', // 24px to match Figma icon size
        color: 'inherit',
      },
      iconSmall: {
        margin: 0,
        fontSize: '1.5rem',
      },
      deleteIcon: {
        margin: 0,
        fontSize: '1.5rem',
        color: 'inherit',
        '&:hover': { color: 'inherit', opacity: 0.8 },
      },
      deleteIconSmall: {
        margin: 0,
        fontSize: '1.5rem',
      },
    },

    variants: [
      // ── Large size (md in Figma: 48px · 16px radius · 16px padding) ────────
      {
        props: { size: 'large' } as const,
        style: ({ theme }) => ({
          height: 48,
          borderRadius: theme.spacing(2),
          paddingLeft: theme.spacing(2),
          paddingRight: theme.spacing(2),
        }),
      },
    ],
  },
}
