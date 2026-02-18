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
      primary: grayScale[900],
      secondary: grayScale[500],
      tertiary: grayScale[400],
      black: '#000000',
      white: '#ffffff',
    },
    brand: {
      primaryDark: brandPrimaryScale[800],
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
      primary: brandPrimaryScale[800],
      primaryHover: brandPrimaryScale[600],
    },
  },

  // ── background ──────────────────────────────────────────────────────────────

  background: {
    brand: {
      primaryLight: brandPrimaryScale[50],
      primaryLight2: brandPrimaryScale[100],
      primaryMedium: brandPrimaryScale[500],
      primaryDark: brandPrimaryScale[800],
    },
    base: {
      white: '#ffffff',
      grayLight: grayScale[100],
      grayDark: grayScale[800],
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
      primaryVeryLight: brandPrimaryScale[50],
      primaryLight: brandPrimaryScale[200],
      primaryMedium: brandPrimaryScale[400],
      primaryDark: brandPrimaryScale[800],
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
      grayDark: grayScale[600],
      grayDark2: grayScale[800],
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
      primaryMedium: brandPrimaryScale[500],
      primaryDark: brandPrimaryScale[700],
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

// ── Component Tokens ─────────────────────────────────────────────────────────
//
// Maps Figma component variables (Component-Light.tokens.json) to semantic
// tokens wherever Figma uses a 05-semantic alias, or to primitives where Figma
// points directly to the 04-primative set.
//
// Access via useTheme():
//   const { palette: { tokens } } = useTheme()
//   tokens.components.button.solid.defaultBackground
//
export const componentTokens = {
  button: {
    // Focus ring — shared across all variants (border/brand/primary-dark)
    focus: semanticTokens.border.brand.primaryDark,

    // Solid (contained) · primary
    solid: {
      defaultBackground: semanticTokens.background.brand.primaryMedium,   // background/brand/primary-medium
      hoverBackground:   semanticTokens.background.brand.primaryDark,      // background/brand/primary-dark
      pressedBackground: semanticTokens.background.brand.primaryDark,      // background/brand/primary-dark
      text:              semanticTokens.text.base.white,                    // text/base/white
    },

    // Solid (contained) · danger
    solidDanger: {
      defaultBackground: semanticTokens.background.system.errorDark,       // background/system/error-dark
      hoverBackground:   semanticTokens.background.system.errorMedium,     // background/system/error-medium
      pressedBackground: semanticTokens.background.system.errorDark,       // background/system/error-dark
      text:              semanticTokens.text.base.white,                    // text/base/white
    },

    // Outline (outlined) · primary
    outline: {
      defaultBorder:     semanticTokens.border.brand.primaryDark,          // border/brand/primary-dark
      defaultBackground: semanticTokens.background.base.white,             // background/base/white
      hoverBorder:       semanticTokens.border.brand.primaryDark,          // border/brand/primary-dark (unchanged on hover)
      hoverBackground:   semanticTokens.background.brand.primaryLight2,    // background/brand/primary-light-2
      pressedBorder:     semanticTokens.border.brand.primaryDark,          // border/brand/primary-dark (unchanged on press)
      pressedBackground: semanticTokens.background.base.white,             // background/base/white (revert)
      text:              semanticTokens.text.brand.primaryDark,            // text/brand/primary-dark
    },

    // Outline (outlined) · danger
    outlineDanger: {
      defaultBorder:     semanticTokens.border.system.errorDark,           // border/system/error-dark
      defaultBackground: semanticTokens.background.base.white,             // background/base/white
      hoverBorder:       semanticTokens.border.system.errorMedium,         // border/system/error-medium
      hoverBackground:   semanticTokens.background.system.errorLight,      // background/system/error-light
      // Figma aliases pressed-border to background/system/error-medium (#ef4444)
      pressedBorder:     semanticTokens.background.system.errorMedium,
      pressedBackground: semanticTokens.background.base.white,             // background/base/white (revert)
      text:              semanticTokens.text.system.error,                  // text/system/error
    },

    // Ghost · primary
    ghost: {
      textDefault:     semanticTokens.text.brand.primaryDark,              // text/brand/primary-dark
      textHover:       semanticTokens.text.brand.primaryDark,              // text/brand/primary-dark (unchanged on hover)
      hoverBackground: semanticTokens.background.brand.primaryLight2,      // background/brand/primary-light-2
      textPressed:     semanticTokens.text.brand.primaryMedium,            // text/brand/primary-medium
    },

    // Ghost · icon (neutral gray)
    ghostIcon: {
      textDefault:     semanticTokens.text.base.primary,                   // icon/base/gray-dark → gray[900]
      hoverBackground: semanticTokens.background.base.grayLight,           // background/base/gray-light
    },

    // Ghost · danger
    ghostDanger: {
      text:            semanticTokens.text.system.error,                    // text/system/error
      hoverBackground: semanticTokens.background.system.errorLight,        // background/system/error-light
      textPressed:     semanticTokens.text.system.error,                    // text/system/error (unchanged on press)
    },
  },

  input: {
    label: semanticTokens.text.base.primary,                               // text/base/primary
    outline: {
      textFill:          semanticTokens.text.base.primary,                 // text/base/primary
      textDisable:       semanticTokens.text.base.secondary,               // text/base/secondary
      placeholder:       semanticTokens.text.base.tertiary,                // text/base/tertiary
      hintText:          semanticTokens.text.base.tertiary,                // text/base/tertiary
      assistiveText:     semanticTokens.text.base.secondary,               // text/base/secondary
      icon:              semanticTokens.text.base.primary,                 // icon/base/gray-dark → gray[900]
      borderDefault:     semanticTokens.border.base.grayMedium,            // border/base/gray-medium
      borderFocus:       semanticTokens.border.brand.primaryDark,          // border/brand/primary-dark
      background:        semanticTokens.background.base.white,             // background/base/white
      backgroundDisable: semanticTokens.background.base.grayLight,         // background/base/gray-light
      error:             semanticTokens.text.system.error,                  // text/system/error
    },
  },

  // Tag tokens alias primitives directly (04-primative set in Figma)
  tag: {
    text: {
      gray:   grayScale[900],             // base/gray/900
      red:    accentColors.red[900],      // base/accent/red/900
      yellow: accentColors.yellow[900],   // base/accent/yellow/900
      green:  brandTertiaryScale[900],    // brand/brand-tertiary/900
      blue:   systemBlueScale[900],       // base/system/blue/900
    },
    background: {
      gray:   grayScale[200],             // base/gray/200
      red:    accentColors.red[200],      // base/accent/red/200
      yellow: accentColors.yellow[300],   // base/accent/yellow/300
      green:  accentColors.teal[300],     // base/accent/teal/300 (not system green!)
      blue:   systemBlueScale[300],       // base/system/blue/300
    },
  },

  // Alert tokens — Figma uses semantic tier-2 tokens directly (no component-level aliases)
  alert: {
    bodyText: semanticTokens.text.base.primary,
    success: {
      background: semanticTokens.background.system.successLight,  // background/system/success-light
      color:      semanticTokens.text.system.success,             // text/system/success
    },
    error: {
      background: semanticTokens.background.system.errorLight,    // background/system/error-light
      color:      semanticTokens.text.system.error,               // text/system/error
    },
    warning: {
      background: semanticTokens.background.system.warningLight,  // background/system/warning-light
      color:      semanticTokens.text.system.warning,             // text/system/warning
    },
    info: {
      background: semanticTokens.background.system.infoLight,     // background/system/info-light
      color:      semanticTokens.text.system.info,                // text/system/info
    },
  },
} as const

// ── Combined Token Object ─────────────────────────────────────────────────────
//
// This is what `theme.palette.tokens` exposes. Composes semantic + component
// tokens into one flat-ish object accessible from `useTheme()`.
//
export const allTokens = {
  ...semanticTokens,
  components: componentTokens,
} as const

export type SemanticTokens = typeof allTokens
