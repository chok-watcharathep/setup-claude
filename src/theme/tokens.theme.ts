import {
  brandPrimaryScale,
  brandSecondaryScale,
  brandTertiaryScale,
  grayScale,
  systemRedScale,
  systemYellowScale,
  systemGreenScale,
  systemBlueScale,
  transparentColors,
  accentColors,
} from './colors'

/**
 * Semantic design tokens — mirrors Figma variable names 1:1.
 *
 * Naming convention:
 *   Figma: text/base/primary              → tokens.text.base.primary
 *   Figma: background/system/error-light  → tokens.background.system.errorLight
 *   Figma: fill/accent/teal               → tokens.fill.accent.teal
 *   Figma: border/brand/primary-medium    → tokens.border.brand.primaryMedium
 *
 * Access in style files via useTheme():
 *   const { palette: { tokens } } = useTheme()
 */
export const semanticTokens = {
  // ── text ────────────────────────────────────────────────────────────────────

  text: {
    base: {
      primary: '#000000',
      secondary: grayScale[500],
      tertiary: grayScale[400],
      black: '#000000',
      white: '#ffffff',
    },
    brand: {
      primaryDark: brandPrimaryScale[700],
      primaryMedium: brandPrimaryScale[600],
      primaryLight: brandPrimaryScale[300],
      secondaryDark: brandSecondaryScale[700],
      secondaryMedium: brandSecondaryScale[500],
      secondaryLight: brandSecondaryScale[300],
      tertiaryDark: brandTertiaryScale[700],
      tertiaryMedium: brandTertiaryScale[500],
      tertiaryLight: brandTertiaryScale[300],
    },
    system: {
      error: systemRedScale[700],
      warning: systemYellowScale[700],
      success: systemGreenScale[700],
      info: systemBlueScale[700],
    },
    link: {
      primary: brandPrimaryScale[600],
      primaryHover: brandPrimaryScale[400],
    },
  },

  // ── background ──────────────────────────────────────────────────────────────

  background: {
    base: {
      white: '#ffffff',
      grayLight: grayScale[100],
      black: '#000000',
    },
    system: {
      errorLight: systemRedScale[100],
      errorMedium: systemRedScale[500],
      errorDark: systemRedScale[700],
      warningLight: systemYellowScale[100],
      warningMedium: systemYellowScale[400],
      warningDark: systemYellowScale[700],
      successLight: systemGreenScale[100],
      successMedium: systemGreenScale[400],
      successDark: systemGreenScale[700],
      infoLight: systemBlueScale[100],
      infoMedium: systemBlueScale[400],
      infoDark: systemBlueScale[700],
    },
    // Figma maps this to a "25" shade (lighter than 50). Using 50 as the
    // closest available value until the 25-shade is added to the design system.
    accent: {
      red: accentColors.red[50],
      orange: accentColors.orange[50],
      yellow: accentColors.yellow[50],
      lime: accentColors.lime[50],
      green: accentColors.green[50],
      teal: accentColors.teal[50],
      sky: accentColors.sky[50],
      blue: accentColors.blue[50],
      indigo: accentColors.indigo[50],
      violet: accentColors.violet[50],
      purple: accentColors.purple[50],
      pink: accentColors.pink[50],
    },
    transparent: {
      black10: transparentColors.black10,
      black25: transparentColors.black25,
      white10: transparentColors.white10,
      white25: transparentColors.white25,
    },
  },

  // ── fill ────────────────────────────────────────────────────────────────────

  fill: {
    brand: {
      primaryVeryLight: brandPrimaryScale[100],
      primaryLight: brandPrimaryScale[200],
      primaryMedium: brandPrimaryScale[400],
      primaryDark: brandPrimaryScale[700],
      secondaryLight: brandSecondaryScale[200],
      secondaryMedium: brandSecondaryScale[400],
      secondaryDark: brandSecondaryScale[700],
      tertiaryLight: brandTertiaryScale[200],
      tertiaryMedium: brandTertiaryScale[400],
      tertiaryDark: brandTertiaryScale[700],
    },
    overlay: {
      black: transparentColors.black50,
      white: transparentColors.white50,
    },
    base: {
      grayVeryLight: grayScale[100],
      grayLight: grayScale[200],
      grayMedium: grayScale[400],
      black: '#000000',
      white: '#ffffff',
    },
    accent: {
      red: accentColors.red[500],
      orange: accentColors.orange[500],
      yellow: accentColors.yellow[500],
      lime: accentColors.lime[500],
      green: accentColors.green[500],
      teal: accentColors.teal[500],
      sky: accentColors.sky[500],
      blue: accentColors.blue[500],
      indigo: accentColors.indigo[500],
      violet: accentColors.violet[500],
      purple: accentColors.purple[500],
      pink: accentColors.pink[500],
    },
  },

  // ── border ──────────────────────────────────────────────────────────────────

  border: {
    base: {
      grayLight: grayScale[200],
      grayMedium: grayScale[300],
    },
    brand: {
      primaryLight: brandPrimaryScale[300],
      primaryMedium: brandPrimaryScale[600],
      primaryDark: brandPrimaryScale[800],
      secondaryMedium: brandSecondaryScale[600],
      tertiaryMedium: brandTertiaryScale[600],
    },
    system: {
      errorMedium: systemRedScale[400],
      errorDark: systemRedScale[600],
      warningMedium: systemYellowScale[400],
      warningDark: systemYellowScale[600],
      successMedium: systemGreenScale[400],
      successDark: systemGreenScale[600],
      infoMedium: systemBlueScale[400],
      infoDark: systemBlueScale[600],
    },
  },
} as const

export type SemanticTokens = typeof semanticTokens
