import type { ThemeOptions } from '@mui/material/styles'
import { baseTheme } from './base.theme'

const bp = baseTheme.breakpoints

// ─── Typography Theme ─────────────────────────────────────────────────────────
//
// Mirrors the HI Design System type scale 1:1.
//
// Standard MUI variants are overridden to match design tokens.
// Custom variants follow the Figma naming convention in camelCase:
//   Figma: display/display-m-semibold  → variant="displayM"
//   Figma: body/body-l-semibold        → variant="bodyLSemiBold"
//   Figma: body/body-s-semibold        → variant="bodySSemiBold"
//   Figma: caption/caption-semibold    → variant="captionSemiBold"
//   Figma: button/button-l             → variant="buttonL"
//   Figma: button/button-s             → variant="buttonS"
//
// Responsive variants shrink on screens < md (900px).

export const typographyTheme: ThemeOptions['typography'] = {
  fontFamily: '"Noto Sans Thai", "Noto Sans", sans-serif',

  // ── Display ─────────────────────────────────────────────────────────────────

  displayM: {
    fontSize: '3.5rem',
    lineHeight: '4.375rem',
    fontWeight: 600,
    [bp.down('md')]: {
      fontSize: '2.5rem',
      lineHeight: '3.125rem',
    },
  },

  displayS: {
    fontSize: '3rem',
    lineHeight: '3.75rem',
    fontWeight: 600,
  },

  // ── Headline ─────────────────────────────────────────────────────────────────

  h1: {
    fontSize: '2rem',
    lineHeight: '3rem',
    fontWeight: 600,
    [bp.down('md')]: {
      fontSize: '1.5rem',
      lineHeight: '2.25rem',
    },
  },

  h2: {
    fontSize: '1.5rem',
    lineHeight: '2.25rem',
    fontWeight: 600,
  },

  h3: {
    fontSize: '1.25rem',
    lineHeight: '1.875rem',
    fontWeight: 600,
    [bp.down('md')]: {
      lineHeight: '1.6875rem',
    },
  },

  // ── Subtitle ─────────────────────────────────────────────────────────────────

  subtitle1: {
    fontSize: '1.25rem',
    lineHeight: '1.875rem',
    fontWeight: 400,
    [bp.down('md')]: {
      fontSize: '1.125rem',
      lineHeight: '1.75rem',
    },
  },

  // ── Body ─────────────────────────────────────────────────────────────────────

  bodyL: {
    fontSize: '1.125rem',
    lineHeight: '1.6875rem',
    fontWeight: 400,
  },

  bodyLSemiBold: {
    fontSize: '1.125rem',
    lineHeight: '1.6875rem',
    fontWeight: 600,
  },

  body1: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 400,
  },

  bodySemiBold: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 600,
  },

  body2: {
    fontSize: '0.875rem',
    lineHeight: '1.3125rem',
    fontWeight: 400,
  },

  bodySSemiBold: {
    fontSize: '0.875rem',
    lineHeight: '1.3125rem',
    fontWeight: 600,
  },

  // ── Caption ─────────────────────────────────────────────────────────────────

  caption: {
    fontSize: '0.75rem',
    lineHeight: '1.3125rem',
    fontWeight: 400,
  },

  captionSemiBold: {
    fontSize: '0.75rem',
    lineHeight: '1.3125rem',
    fontWeight: 600,
  },

  // ── Button ───────────────────────────────────────────────────────────────────

  buttonL: {
    fontSize: '1.125rem',
    lineHeight: '1.6875rem',
    fontWeight: 600,
    textTransform: 'none',
  },

  button: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 600,
    textTransform: 'none',
  },

  buttonS: {
    fontSize: '0.875rem',
    lineHeight: '1.3125rem',
    fontWeight: 600,
    textTransform: 'none',
  },
}
