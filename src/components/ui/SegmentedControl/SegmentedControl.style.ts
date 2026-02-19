import { useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'

// ─── Segmented Control Styles ─────────────────────────────────────────────────
//
// Figma node: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5393-30350
//
// Track:    background/base/gray-light · 4px padding · 4px gap · border-radius 100px
// Inactive: transparent bg · text/base/primary · hover → primary-light-2 bg + primary-medium border + primary-dark text
// Active:   background/base/gray-dark · text/base/white
// Segment:  height 36px · min-width 80px · px 12px · gap 2px · border-radius 8px
//
// Figma defines no component-level tokens for Segmented Control → semanticTokens via useTheme()

const useStyles = () => {
  const {
    palette: { tokens },
  } = useTheme()

  // Shared segment base (avoids layout shift: transparent border by default)
  const segmentBase = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2px',
    height: 36,
    minWidth: 80,
    paddingLeft: '12px',
    paddingRight: '12px',
    borderRadius: '100px',
    border: '1px solid transparent',
    flexShrink: 0,
    transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
  }

  return {
    root: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: '8px',
    } satisfies SxProps<Theme>,

    labelRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    } satisfies SxProps<Theme>,

    fieldLabel: {
      color: tokens.components.input.label,
    } satisfies SxProps<Theme>,

    optionalText: {
      color: tokens.components.input.outline.placeholder,
    } satisfies SxProps<Theme>,

    // ── Track ────────────────────────────────────────────────────────────────
    track: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '4px',
      backgroundColor: tokens.background.base.grayLight,
      borderRadius: '100px',
    } satisfies SxProps<Theme>,

    // ── Inactive segment ──────────────────────────────────────────────────────
    segmentInactive: {
      ...segmentBase,
      backgroundColor: 'transparent',
      color: tokens.text.base.primary,
      '&:hover': {
        backgroundColor: tokens.background.brand.primaryLight2,
        borderColor: tokens.border.brand.primaryMedium,
        color: tokens.text.brand.primaryDark,
      },
    } satisfies SxProps<Theme>,

    // ── Active segment ────────────────────────────────────────────────────────
    segmentActive: {
      ...segmentBase,
      backgroundColor: tokens.background.base.grayDark,
      color: tokens.text.base.white,
    } satisfies SxProps<Theme>,

    // ── Segment label (inherits color from parent) ────────────────────────────
    segmentLabel: {
      color: 'inherit',
      lineHeight: 1,
    } satisfies SxProps<Theme>,

    // ── Optional icon slot ────────────────────────────────────────────────────
    icon: {
      display: 'inline-flex',
      fontSize: '1.5rem', // 24px
      color: 'inherit',
    } satisfies SxProps<Theme>,
  }
}

export default useStyles
