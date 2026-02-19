import type { ThemeOptions } from '@mui/material/styles'
import { componentTokens, semanticTokens } from './tokens.theme'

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

const btn = componentTokens.button

export const buttonTheme: ThemeOptions['components'] = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      // ── Base ────────────────────────────────────────────────────────────────
      root: ({ theme }) => ({
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: '100px',
        minWidth: 80,
        gap: theme.spacing(0.5),
      }),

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
      containedSizeSmall: { paddingTop: 6, paddingBottom: 6, paddingLeft: 12, paddingRight: 12 },
      containedSizeMedium: { paddingTop: 10.5, paddingBottom: 10.5, paddingLeft: 16, paddingRight: 16 },
      containedSizeLarge: { paddingTop: 14.5, paddingBottom: 14.5, paddingLeft: 20, paddingRight: 20 },

      // ── Outlined: padding (1px border each side: py = contained_py - 1) ──────
      // sm: 1+5+24+5+1 = 36px   md: 1+9.5+27+9.5+1 = 48px   lg: 1+13.5+27+13.5+1 = 56px
      outlinedSizeSmall: { paddingTop: 5, paddingBottom: 5, paddingLeft: 11, paddingRight: 11 },
      outlinedSizeMedium: { paddingTop: 9.5, paddingBottom: 9.5, paddingLeft: 15, paddingRight: 15 },
      outlinedSizeLarge: { paddingTop: 13.5, paddingBottom: 13.5, paddingLeft: 19, paddingRight: 19 },

      // ── Contained · primary ──────────────────────────────────────────────────
      // tokens.components.button.solid.*
      containedPrimary: {
        backgroundColor: btn.solid.defaultBackground,
        color: btn.solid.text,
        '&:hover': {
          backgroundColor: btn.solid.hoverBackground,
        },
        '&:active': {
          backgroundColor: btn.solid.pressedBackground,
        },
        '&:focus-visible': {
          outline: `2px solid ${btn.focus}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: btn.solid.hoverBackground,
          color: btn.solid.text,
          opacity: 0.4,
        },
      },

      // ── Contained · error (isDanger) ────────────────────────────────────────
      // tokens.components.button.solidDanger.*
      containedError: {
        backgroundColor: btn.solidDanger.defaultBackground,
        color: btn.solidDanger.text,
        '&:hover': {
          backgroundColor: btn.solidDanger.hoverBackground,
        },
        '&:active': {
          backgroundColor: btn.solidDanger.pressedBackground,
        },
        '&:focus-visible': {
          outline: `2px solid ${semanticTokens.border.system.errorMedium}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: btn.solidDanger.defaultBackground,
          color: btn.solidDanger.text,
          opacity: 0.4,
        },
      },

      // ── Outlined · primary ───────────────────────────────────────────────────
      // tokens.components.button.outline.*
      outlinedPrimary: {
        backgroundColor: btn.outline.defaultBackground,
        borderColor: btn.outline.defaultBorder,
        color: btn.outline.text,
        '&:hover': {
          backgroundColor: btn.outline.hoverBackground,
        },
        '&:active': {
          backgroundColor: btn.outline.pressedBackground,
        },
        '&:focus-visible': {
          outline: `2px solid ${btn.focus}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: btn.outline.defaultBackground,
          borderColor: btn.outline.defaultBorder,
          color: btn.outline.text,
          opacity: 0.4,
        },
      },

      // ── Outlined · error (isDanger) ──────────────────────────────────────────
      // tokens.components.button.outlineDanger.*
      outlinedError: {
        backgroundColor: btn.outlineDanger.defaultBackground,
        borderColor: btn.outlineDanger.defaultBorder,
        color: btn.outlineDanger.text,
        '&:hover': {
          backgroundColor: btn.outlineDanger.hoverBackground,
          borderColor: btn.outlineDanger.hoverBorder,
        },
        '&:active': {
          backgroundColor: btn.outlineDanger.pressedBackground,
          borderColor: btn.outlineDanger.pressedBorder,
        },
        '&:focus-visible': {
          outline: `2px solid ${semanticTokens.border.system.errorMedium}`,
          outlineOffset: 2,
        },
        '&.Mui-disabled': {
          backgroundColor: btn.outlineDanger.defaultBackground,
          borderColor: btn.outlineDanger.defaultBorder,
          color: btn.outlineDanger.text,
          opacity: 0.4,
        },
      },
    },

    // ── Ghost: custom variant ──────────────────────────────────────────────────
    variants: [
      // ── Ghost · primary ─────────────────────────────────────────────────────
      // tokens.components.button.ghost.*
      {
        props: { variant: 'ghost', color: 'primary' } as const,
        style: {
          backgroundColor: 'transparent',
          color: btn.ghost.textDefault,
          '&:hover': { backgroundColor: btn.ghost.hoverBackground },
          '&:active': { backgroundColor: btn.ghost.hoverBackground, color: btn.ghost.textPressed },
          '&:focus-visible': {
            outline: `2px solid ${btn.focus}`,
            outlineOffset: 2,
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            color: btn.ghost.textDefault,
            opacity: 0.4,
          },
        },
      },
      // ── Ghost · error (isDanger) ─────────────────────────────────────────────
      // tokens.components.button.ghostDanger.*
      {
        props: { variant: 'ghost', color: 'error' } as const,
        style: {
          backgroundColor: 'transparent',
          color: btn.ghostDanger.text,
          '&:hover': { backgroundColor: btn.ghostDanger.hoverBackground },
          '&:active': { backgroundColor: btn.ghostDanger.hoverBackground },
          '&:focus-visible': {
            outline: `2px solid ${semanticTokens.border.system.errorMedium}`,
            outlineOffset: 2,
          },
          '&.Mui-disabled': {
            backgroundColor: 'transparent',
            color: btn.ghostDanger.text,
            opacity: 0.4,
          },
        },
      },
      // ── Ghost · size padding (px=12px across all sizes) ──────────────────────
      {
        props: { variant: 'ghost', size: 'small' } as const,
        style: { paddingTop: 6, paddingBottom: 6, paddingLeft: 12, paddingRight: 12 },
      },
      {
        props: { variant: 'ghost', size: 'medium' } as const,
        style: { paddingTop: 10.5, paddingBottom: 10.5, paddingLeft: 12, paddingRight: 12 },
      },
      {
        props: { variant: 'ghost', size: 'large' } as const,
        style: { paddingTop: 14.5, paddingBottom: 14.5, paddingLeft: 12, paddingRight: 12 },
      },
    ],
  },
}
