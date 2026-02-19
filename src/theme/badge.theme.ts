import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Badge Theme ───────────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=7536-1720
//
// Overrides MUI Badge to render as a pill-shaped count/status indicator.
//
// ── Colors (color prop) ──────────────────────────────────────────────────────
//   primary       → background/brand/primary-dark   (#5f18bf) + white text
//   black         → background/base/gray-dark        (#242325) + primary-light text
//   primaryInvert → background/brand/primary-light   (#f2f2ff) + primary-dark text
//   green         → background/system/success-dark   (#047857) + white text
//   gray          → fill/base/gray-light             (#e6e4e7) + secondary text
//   red           → background/system/error-medium   (#ef4444) + white text
//
// ── Sizes (via slotProps.badge.sx) ───────────────────────────────────────────
//   large  (default) → 21px height · 8px px  · body-s-semibold   (14px/21px)
//   medium           → 18px height · 8px px  · caption-semibold  (12px/18px)
//   small            → 16px height · 6px px  · caption-semibold  (12px/18px, clipped)
//
// ── Standalone display ────────────────────────────────────────────────────────
//   MUI Badge anchors to children by default. For standalone pill display,
//   reset the badge position via slotProps.badge.sx:
//     slotProps={{ badge: { sx: { position: 'static', transform: 'none' } } }}
//
// ── Usage (anchored, standard MUI) ───────────────────────────────────────────
//   <Badge badgeContent={99} color="primary"><MailIcon /></Badge>

export const badgeTheme: ThemeOptions['components'] = {
  MuiBadge: {
    styleOverrides: {
      // ── Base badge pill (large / default) ─────────────────────────────────
      badge: ({ theme }) => ({
        borderRadius: '100px',
        height: 21,
        minWidth: 'auto',
        padding: theme.spacing(0, 1),   // 0 8px
        fontSize: '0.875rem',           // body-s: 14px
        lineHeight: '1.3125rem',        // 21px
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }),
    },

    variants: [
      // ── Colors ────────────────────────────────────────────────────────────
      //
      // Each variant targets .MuiBadge-badge from the root via nested selector,
      // overriding MUI's default color logic for standard keys (e.g. colorPrimary)
      // and adding new named colours declared in BadgePropsColorOverrides.

      {
        props: { color: 'primary' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.background.brand.primaryDark,
            color: semanticTokens.text.base.white,
          },
        },
      },
      {
        props: { color: 'black' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.background.base.grayDark,
            color: semanticTokens.text.brand.primaryLight,
          },
        },
      },
      {
        props: { color: 'primaryInvert' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.background.brand.primaryLight,
            color: semanticTokens.text.brand.primaryDark,
          },
        },
      },
      {
        props: { color: 'green' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.background.system.successDark,
            color: semanticTokens.text.base.white,
          },
        },
      },
      {
        props: { color: 'gray' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.fill.base.grayLight,
            color: semanticTokens.text.base.secondary,
          },
        },
      },
      {
        props: { color: 'red' },
        style: {
          '& .MuiBadge-badge': {
            backgroundColor: semanticTokens.background.system.errorMedium,
            color: semanticTokens.text.base.white,
          },
        },
      },
    ],
  },
}
