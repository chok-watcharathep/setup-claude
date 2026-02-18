import type { ThemeOptions } from '@mui/material/styles'
import { brandPrimaryScale } from './base.theme'

// ─── Link Theme ───────────────────────────────────────────────────────────────
//
// Figma node:
//   Text link — https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5350-6846
//
// States:
//   Default        — no underline, color primary[800] #5f18bf
//   Hover          — underline, color primary[600] #8030f7
//   Pressed/Active — underline, color reverts to primary[800]
//   Disabled       — opacity 0.4, pointer-events none  (set aria-disabled="true")
//   Focus          — pill outline: 1px solid primary[700], border-radius 100px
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
        color: brandPrimaryScale[800],
        fontWeight: 600,

        '&:hover': {
          color: brandPrimaryScale[600],
        },

        // Active reverts to default color (underline persists from :hover)
        '&:active': {
          color: brandPrimaryScale[800],
        },

        // Pill-shaped focus ring — matches Figma focus state
        '&:focus-visible': {
          outline: `1px solid ${brandPrimaryScale[700]}`,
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
