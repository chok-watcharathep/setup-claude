import type { ThemeOptions } from '@mui/material/styles'
import { brandPrimaryScale, systemRedScale } from './base.theme'

// ─── Button Theme ─────────────────────────────────────────────────────────────
//
// Figma nodes:
//   Contained — https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=385-599
//   Outlined  — https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=2952-2714
//   Ghost     — https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=3831-3493
//
// Size → height mapping (Figma):
//   small  → 36px   button (16px / 24px lh)
//   medium → 48px   buttonL (18px / 27px lh)
//   large  → 56px   buttonL (18px / 27px lh)
//
// Padding notes:
//   Contained/Outlined: px=16px  Ghost: px=12px (narrower by design)
//   Outlined padding is 1px less on each side (vertical) to compensate for border.

export const buttonTheme: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      // ── Base ────────────────────────────────────────────────────────────────
      root: {
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: '100px',
        minWidth: 80,
        gap: 4,
      },

      // ── Font size per size (shared across variants) ──────────────────────────
      sizeSmall: {
        fontSize: '1rem',      // button  — 16px / 24px
        lineHeight: '1.5rem',
      },
      sizeMedium: {
        fontSize: '1.125rem',    // buttonL — 18px / 27px
        lineHeight: '1.6875rem',
      },
      sizeLarge: {
        fontSize: '1.125rem',    // buttonL — 18px / 27px
        lineHeight: '1.6875rem',
      },

      // ── Contained: padding (no border, height = py*2 + lineHeight) ───────────
      // sm: 6+24+6 = 36px   md: 10.5+27+10.5 = 48px   lg: 14.5+27+14.5 = 56px
      containedSizeSmall: { padding: '6px 12px' },
      containedSizeMedium: { padding: '10.5px 16px' },
      containedSizeLarge: { padding: '14.5px 20px' },

      // ── Outlined: padding (1px border each side: py = contained_py - 1) ──────
      // sm: 1+5+24+5+1 = 36px   md: 1+9.5+27+9.5+1 = 48px   lg: 1+13.5+27+13.5+1 = 56px
      outlinedSizeSmall: { padding: '5px 11px' },
      outlinedSizeMedium: { padding: '9.5px 15px' },
      outlinedSizeLarge: { padding: '13.5px 19px' },

      // ── Contained · primary ──────────────────────────────────────────────────
      // Default bg: primary[500]  Hover bg: primary[800]  Disabled: opacity 0.4
      containedPrimary: {
        backgroundColor: brandPrimaryScale[500],
        color: '#ffffff',
        '&:hover': {
          backgroundColor: brandPrimaryScale[800],
        },
        '&:active': {
          backgroundColor: brandPrimaryScale[900],
        },
        '&:focus-visible': {
          outline: `2px solid ${brandPrimaryScale[300]}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: brandPrimaryScale[800],
          color: '#ffffff',
          opacity: 0.4,
        },
      },

      // ── Contained · error (isDanger) ────────────────────────────────────────
      // Default bg: error[700]  Hover bg: error[800]  Disabled: opacity 0.4
      containedError: {
        backgroundColor: systemRedScale[700],
        color: '#ffffff',
        '&:hover': {
          backgroundColor: systemRedScale[800],
        },
        '&:active': {
          backgroundColor: systemRedScale[900],
        },
        '&:focus-visible': {
          outline: `2px solid ${systemRedScale[300]}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: systemRedScale[800],
          color: '#ffffff',
          opacity: 0.4,
        },
      },

      // ── Outlined · primary ───────────────────────────────────────────────────
      // Border: primary[700]  Text: primary[800]
      // Hover bg: primary[100]  Hover border: primary[300]
      // Disabled: opacity 0.4
      outlinedPrimary: {
        backgroundColor: '#ffffff',
        borderColor: brandPrimaryScale[700],
        color: brandPrimaryScale[800],
        '&:hover': {
          backgroundColor: brandPrimaryScale[100],
          borderColor: brandPrimaryScale[300],
        },
        '&:active': {
          backgroundColor: brandPrimaryScale[200],
          borderColor: brandPrimaryScale[400],
        },
        '&:focus-visible': {
          outline: `2px solid ${brandPrimaryScale[300]}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: '#ffffff',
          borderColor: brandPrimaryScale[700],
          color: brandPrimaryScale[800],
          opacity: 0.4,
        },
      },

      // ── Outlined · error (isDanger) ──────────────────────────────────────────
      // Border: error[600]  Text: error[700]
      // Hover bg: error[100]  Hover border: error[300]
      // Disabled: opacity 0.4
      outlinedError: {
        backgroundColor: '#ffffff',
        borderColor: systemRedScale[600],
        color: systemRedScale[700],
        '&:hover': {
          backgroundColor: systemRedScale[100],
          borderColor: systemRedScale[300],
        },
        '&:active': {
          backgroundColor: systemRedScale[200],
          borderColor: systemRedScale[400],
        },
        '&:focus-visible': {
          outline: `2px solid ${systemRedScale[300]}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: '#ffffff',
          borderColor: systemRedScale[600],
          color: systemRedScale[700],
          opacity: 0.4,
        },
      },
    },

    // ── Ghost: custom variant ──────────────────────────────────────────────────
    // No background or border at rest. Transparent until hovered.
    // px=12px (narrower than contained/outlined 16px — per Figma spec).
    variants: [
      // ── Ghost · primary ─────────────────────────────────────────────────────
      // Default: transparent  Text: primary[800]
      // Hover bg: primary[100]  Disabled: opacity 0.4
      {
        props: { variant: 'ghost', color: 'primary' } as const,
        style: {
          backgroundColor: 'transparent',
          color: brandPrimaryScale[800],
          '&:hover': { backgroundColor: brandPrimaryScale[100] },
          '&:active': { backgroundColor: brandPrimaryScale[200] },
          '&:focus-visible': {
            outline: `2px solid ${brandPrimaryScale[300]}`,
            outlineOffset: 2,
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            color: brandPrimaryScale[800],
            opacity: 0.4,
          },
        },
      },
      // ── Ghost · error (isDanger) ─────────────────────────────────────────────
      // Default: transparent  Text: error[700]
      // Hover bg: error[100]  Disabled: opacity 0.4
      {
        props: { variant: 'ghost', color: 'error' } as const,
        style: {
          backgroundColor: 'transparent',
          color: systemRedScale[700],
          '&:hover': { backgroundColor: systemRedScale[100] },
          '&:active': { backgroundColor: systemRedScale[200] },
          '&:focus-visible': {
            outline: `2px solid ${systemRedScale[300]}`,
            outlineOffset: 2,
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            color: systemRedScale[700],
            opacity: 0.4,
          },
        },
      },
      // ── Ghost · size padding (px=12px across all sizes) ──────────────────────
      {
        props: { variant: 'ghost', size: 'small' } as const,
        style: { padding: '6px 12px' },
      },
      {
        props: { variant: 'ghost', size: 'medium' } as const,
        style: { padding: '10.5px 12px' },
      },
      {
        props: { variant: 'ghost', size: 'large' } as const,
        style: { padding: '14.5px 12px' },
      },
    ],
  },
}
