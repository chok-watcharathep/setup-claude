import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Link Theme ───────────────────────────────────────────────────────────────
//
// Figma node:
//   Text link — https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5350-6846
//
// States:
//   Default        — no underline, color tokens.text.link.primary
//   Hover          — underline, color tokens.text.link.primaryHover
//   Pressed/Active — underline, reverts to tokens.text.link.primary
//   Disabled       — opacity 0.4, pointer-events none  (set aria-disabled="true")
//   Focus          — pill outline: 1px solid tokens.border.brand.primaryDark
//
// Sizes (use via Typography variant prop):
//   caption  → variant="captionSemiBold"  12px / 18px lh
//   link-sm  → variant="bodySSemiBold"    14px / 21px lh
//   link-md  → variant="bodySemiBold"     16px / 24px lh

export const linkTheme: ThemeOptions['components'] = {
  MuiLink: {
    defaultProps: {
      underline: 'hover',
    },
    styleOverrides: {
      root: {
        color: semanticTokens.text.link.primary,
        fontWeight: 600,

        '&:hover': {
          color: semanticTokens.text.link.primaryHover,
        },

        // Active reverts to default color (underline persists from :hover)
        '&:active': {
          color: semanticTokens.text.link.primary,
        },

        // Pill-shaped focus ring — matches Figma focus state
        '&:focus-visible': {
          outline: `1px solid ${semanticTokens.border.brand.primaryDark}`,
          outlineOffset: 3,
          borderRadius: '100px',
        },

        // Disabled — use aria-disabled="true" on the element
        '&[aria-disabled="true"]': {
          opacity: 0.4,
          pointerEvents: 'none',
          cursor: 'default',
        },
      },
    },
  },
}
