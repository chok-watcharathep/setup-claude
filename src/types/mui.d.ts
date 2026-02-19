import type { CSSProperties } from 'react'
import type { PaletteColor, PaletteColorOptions } from '@mui/material/styles'
import type { SemanticTokens } from '../theme/tokens.theme'

// ─── Shared Color Scale Types ─────────────────────────────────────────────────

/** 50–900 scale used by brand/gray palettes */
interface ColorScale {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
}

/** 50–900 scale used by accent palettes */
interface AccentColorScale {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
}

// ─── Accent Color Palette ─────────────────────────────────────────────────────

interface AccentPalette {
  red: AccentColorScale
  orange: AccentColorScale
  yellow: AccentColorScale
  lime: AccentColorScale
  green: AccentColorScale
  teal: AccentColorScale
  sky: AccentColorScale
  blue: AccentColorScale
  indigo: AccentColorScale
  violet: AccentColorScale
  purple: AccentColorScale
  pink: AccentColorScale
}

// ─── Brand CI Colors ──────────────────────────────────────────────────────────

interface BrandCiPalette {
  lavender: string
  taupe: string
  frost: string
  lightTawny: string
  sienna: string
  terraCotta: string
  laurel: string
  swamp: string
  viridian: string
}

// ─── Transparent Overlay Colors ───────────────────────────────────────────────

interface TransparentPalette {
  black10: string
  black25: string
  black50: string
  black75: string
  white10: string
  white25: string
  white50: string
  white75: string
}

// ─── Custom Typography Variants ───────────────────────────────────────────────

declare module '@mui/material/styles' {
  interface TypographyVariants {
    /** display/display-m-semibold — responsive: 56px → 40px */
    displayM: CSSProperties
    /** display/display-s-semibold — 48px */
    displayS: CSSProperties
    /** body/body-l-regular — 18px */
    bodyL: CSSProperties
    /** body/body-l-semibold — 18px */
    bodyLSemiBold: CSSProperties
    /** body/body-m-semibold — 16px (regular = body1) */
    bodySemiBold: CSSProperties
    /** body/body-s-semibold — 14px (regular = body2) */
    bodySSemiBold: CSSProperties
    /** caption/caption-semibold — 12px (regular = caption) */
    captionSemiBold: CSSProperties
    /** button/button-l — 18px */
    buttonL: CSSProperties
    /** button/button-s — 14px (medium = button) */
    buttonS: CSSProperties
  }

  interface TypographyVariantsOptions {
    displayM?: CSSProperties
    displayS?: CSSProperties
    bodyL?: CSSProperties
    bodyLSemiBold?: CSSProperties
    bodySemiBold?: CSSProperties
    bodySSemiBold?: CSSProperties
    captionSemiBold?: CSSProperties
    buttonL?: CSSProperties
    buttonS?: CSSProperties
  }
}

declare module '@mui/material/Badge' {
  interface BadgePropsColorOverrides {
    /** background/base/gray-dark + text/brand/primary-light */
    black: true
    /** background/brand/primary-light + text/brand/primary-dark */
    primaryInvert: true
    /** background/system/success-dark + text/base/white */
    green: true
    /** fill/base/gray-light + text/base/secondary */
    gray: true
    /** background/system/error-medium + text/base/white */
    red: true
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    /** No background or border. Transparent until hovered. */
    ghost: true
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsSizeOverrides {
    /** md in Figma: 48px height · 16px border-radius · 16px horizontal padding */
    large: true
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    displayM: true
    displayS: true
    bodyL: true
    bodyLSemiBold: true
    bodySemiBold: true
    bodySSemiBold: true
    captionSemiBold: true
    buttonL: true
    buttonS: true
  }
}

// ─── MUI Module Augmentation ──────────────────────────────────────────────────

declare module '@mui/material/styles' {
  /**
   * Extend PaletteColor so that theme.palette.primary[500], etc. are typed.
   * All shades are optional — only present when explicitly provided in the theme.
   */
  interface PaletteColor {
    50?: string
    100?: string
    200?: string
    300?: string
    400?: string
    500?: string
    600?: string
    700?: string
    800?: string
    900?: string
  }

  /** Allow shades to be passed as input when creating the theme */
  interface SimplePaletteColorOptions {
    50?: string
    100?: string
    200?: string
    300?: string
    400?: string
    500?: string
    600?: string
    700?: string
    800?: string
    900?: string
  }

  interface Palette {
    /** Brand tertiary (teal) — treated as a full MUI PaletteColor */
    tertiary: PaletteColor
    /** Full 100–900 scale for brand primary (purple) */
    brandPrimary: ColorScale
    /** Full 100–900 scale for brand secondary (cream) */
    brandSecondary: ColorScale
    /** Full 100–900 scale for brand tertiary (teal) */
    brandTertiary: ColorScale
    /** Full 100–900 scale for neutral gray */
    gray: ColorScale
    /** Brand CI named colors (lavender, terra-cotta, viridian, etc.) */
    brandCi: BrandCiPalette
    /** Black/white transparent overlay colors */
    transparent: TransparentPalette
    /**
     * Accent color scales (50–900) for badges, tags, graphics, etc.
     * Includes: red, orange, yellow, lime, green, teal, sky, blue, indigo, violet, purple, pink
     */
    accent: AccentPalette
    /**
     * Semantic design tokens that mirror Figma variable names.
     * Use these in .style.ts files to stay in sync with the designer.
     *
     * @example
     * const { palette: { tokens } } = useTheme()
     * // Figma: text/base/primary  → tokens.text.base.primary
     * // Figma: background/system/error-light → tokens.background.system.errorLight
     * // Figma: fill/accent/teal → tokens.fill.accent.teal
     * // Figma: border/brand/primary-medium → tokens.border.brand.primaryMedium
     */
    tokens: SemanticTokens
  }

  interface PaletteOptions {
    tertiary?: PaletteColorOptions
    brandPrimary?: Partial<ColorScale>
    brandSecondary?: Partial<ColorScale>
    brandTertiary?: Partial<ColorScale>
    gray?: Partial<ColorScale>
    brandCi?: Partial<BrandCiPalette>
    transparent?: Partial<TransparentPalette>
    accent?: Partial<AccentPalette>
    tokens?: SemanticTokens
  }
}
