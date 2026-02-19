import type { ThemeOptions } from '@mui/material/styles'
import { componentTokens } from './tokens.theme'

// Figma: https://www.figma.com/design/FMMcAq069dN19ohkPAloGY?node-id=5224-12093
//
// States: Default · Focus · Error · Disabled  (each × empty / filled)
// Height: 48px — body-m (16px / 24px lh) + 12px padding top + 12px bottom
// Border: 1px solid, radius 8px — width stays 1px across ALL states (incl. focus)
// Label: body-m-semibold (16px / 24px / 600), static above the input — never floats
// Helper text: body-s-regular (14px / 21px / 400), 4px below input

const inp = componentTokens.input

export const textFieldTheme: ThemeOptions['components'] = {
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
      size: 'medium',
      // shrink: true tells MUI the label is always in the "above" position.
      // Without this, MUI hides the placeholder when the input is empty and
      // unfocused (to prevent label + placeholder overlap in the floating pattern).
      // Since our label never floats inside the input, we always want shrink = true.
      InputLabelProps: { shrink: true },
    },
    styleOverrides: {
      root: ({ theme }) => ({
        // ── Label: sits statically above the input, not floating in the notch ──
        '& .MuiInputLabel-root': {
          position: 'relative',
          marginBottom: theme.spacing(0.5),
          fontSize: '1rem',        // body-m-semibold: 16px
          lineHeight: '1.5rem',    // 24px
          fontWeight: 600,
          color: inp.label,
          overflow: 'visible',
          maxWidth: '100%',
          // Prevent MUI's shrink transform from moving/scaling the label
          '&, &.MuiInputLabel-shrink': {
            transform: 'none',
          },
          // Label color stays the same in all states (focus/error/disabled)
          '&.Mui-focused': { color: inp.label },
          '&.Mui-error': { color: inp.label },
          '&.Mui-disabled': {
            color: inp.label,
            WebkitTextFillColor: inp.label,
          },
          // Required asterisk (*) — error red
          '& .MuiFormLabel-asterisk': {
            color: inp.outline.error,
          },
        },

        // ── Remove the notch gap (label is fully outside the outline) ──────────
        '& .MuiOutlinedInput-notchedOutline legend': {
          maxWidth: '0 !important',
        },
      }),
    },
  },

  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 48,
        borderRadius: theme.spacing(1),
        backgroundColor: inp.outline.background,
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: theme.spacing(1.5),
        paddingRight: theme.spacing(1.5),
        gap: theme.spacing(1),

        // Default border
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: inp.outline.borderDefault,
          borderWidth: '1px',
        },

        // Hover — no change per Figma (override MUI's default darker hover border)
        '&:hover:not(.Mui-focused):not(.Mui-error):not(.Mui-disabled) .MuiOutlinedInput-notchedOutline': {
          borderColor: inp.outline.borderDefault,
        },

        // Focus — purple, keep 1px (MUI defaults to 2px)
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: inp.outline.borderFocus,
          borderWidth: '1px',
        },

        // Error — red, keep 1px
        '&.Mui-error .MuiOutlinedInput-notchedOutline': {
          borderColor: inp.outline.error,
          borderWidth: '1px',
        },

        // Disabled — gray background, default border, muted text + icons
        '&.Mui-disabled': {
          backgroundColor: inp.outline.backgroundDisable,
        },
        '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
          borderColor: inp.outline.borderDefault,
        },
        '&.Mui-disabled .MuiOutlinedInput-input': {
          WebkitTextFillColor: inp.outline.textDisable,
        },
        '&.Mui-disabled .MuiInputAdornment-root': {
          color: inp.outline.textDisable,
        },
      }),

      input: {
        padding: 0,
        height: 'auto',
        fontSize: '1rem',       // body-m-regular: 16px
        lineHeight: '1.5rem',   // 24px
        fontWeight: 400,
        color: inp.outline.textFill,

        '&::placeholder': {
          color: inp.outline.placeholder,
          opacity: 1,
        },
      },

      // Keep 12px side padding unchanged when adornments are present
      adornedStart: ({ theme }) => ({ paddingLeft: theme.spacing(1.5) }),
      adornedEnd: ({ theme }) => ({ paddingRight: theme.spacing(1.5) }),
    },
  },
}
