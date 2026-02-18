import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

// ─── Switch Theme ─────────────────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=4525-2462
//
// Off:     fill/base/gray-medium (#a5a2a9) track · white thumb
// On:      fill/brand/primary-dark (#5f18bf) track · white thumb
// Disabled: opacity 40% on whole switch
// Focus:   2px border/brand/primary-dark (#721ee3) ring · 2px offset around track
//
// Dimensions: track 48×24px · thumb 20×20px · border-radius 36px
// Thumb shadow: drop-shadow 0 0 10px rgba(0,0,0,0.1)
//
// Figma defines no component-level tokens — semantic tokens used directly.

export const switchTheme: ThemeOptions['components'] = {
  MuiSwitch: {
    styleOverrides: {
      root: {
        width: 48,
        height: 24,
        padding: 0,
        // Disabled: opacity on the entire switch via :has()
        '&:has(.Mui-disabled)': {
          opacity: 0.4,
        },
      },

      switchBase: {
        padding: 2,
        // Thumb slides to the right when checked
        // translateX = track(48) - thumb(20) - padding*2(4) = 24px
        '&.Mui-checked': {
          transform: 'translateX(24px)',
          '& + .MuiSwitch-track': {
            backgroundColor: semanticTokens.fill.brand.primaryDark,
            opacity: 1,
          },
        },
        // MUI default disabled applies opacity:0.38 to switchBase and opacity:0.12 to track.
        // Reset both to 1 — the root :has(.Mui-disabled) is the single source for opacity:0.4.
        '&.Mui-disabled': {
          opacity: 1,
          '& .MuiSwitch-thumb': {
            color: semanticTokens.fill.base.white,
          },
          '& + .MuiSwitch-track': {
            opacity: 1,
          },
        },
        // Focus ring: outline around the adjacent track
        '&.Mui-focusVisible ~ .MuiSwitch-track': {
          outline: `2px solid ${semanticTokens.border.brand.primaryDark}`,
          outlineOffset: '2px',
        },
      },

      thumb: {
        width: 20,
        height: 20,
        color: semanticTokens.fill.base.white,
        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
      },

      track: {
        borderRadius: 36,
        backgroundColor: semanticTokens.fill.base.grayMedium,
        opacity: 1,
      },
    },
  },
}
