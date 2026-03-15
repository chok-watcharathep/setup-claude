---
paths:
  - "src/theme/**/*.ts"
---

# Theme System Rules

## File Structure

```
src/theme/
├── colors.ts               # Tier 1: raw color scale constants (50–900)
├── tokens.theme.ts         # Tier 2: semantic + Tier 3: component tokens → palette.tokens
├── base.theme.ts           # baseTheme: palette + tokens + breakpoints + shape + spacing
├── typography.theme.ts     # Type scale (Noto Sans Thai/Noto Sans)
├── index.ts                # Extends baseTheme with components + tertiary augmentColor
```

Import order (no circular deps): `colors.ts` → `tokens.theme.ts` → `base.theme.ts` → `typography.theme.ts` → `index.ts`

One MUI component per `*.theme.ts` file. Use scale constants (e.g. `brandPrimaryScale[800]`), never hardcode hex.

## Color Scales (`base.theme.ts`)

| MUI key     | Scale constant        | main (#500) |
| ----------- | --------------------- | ----------- |
| `primary`   | `brandPrimaryScale`   | `#945dff`   |
| `secondary` | `brandSecondaryScale` | `#f3f1ed`   |
| `tertiary`  | `brandTertiaryScale`  | `#3c919e`   |
| `error`     | `systemRedScale`      | `#ef4444`   |
| `warning`   | `systemYellowScale`   | `#f59e0b`   |
| `info`      | `systemBlueScale`     | `#0ea5e9`   |
| `success`   | `systemGreenScale`    | `#10b981`   |

All scales: 50–900. Custom palette keys in `mui.d.ts`: `tertiary` · `brandPrimary` · `brandSecondary` · `brandTertiary` · `gray` · `brandCi` · `transparent` · `accent` · `tokens`

## Token Tiers

| Tier | Source | Use when |
|------|--------|----------|
| 1 — Primitive | `colors.ts` scale constants | `src/theme/*.theme.ts` files + client code fallback (with comment) |
| 2 — Semantic | `tokens.text/background/fill/border.*` | General layout & typography |
| 3 — Component | `tokens.components.button/input/tag.*` | **Only** when Figma defines explicit component-level tokens |

**Critical:** Only add entries to `componentTokens` when Figma defines explicit component-level tokens. If Figma has no component tokens, import `semanticTokens` directly — never invent component tokens.

- Components WITH Figma component tokens: `button`, `input`, `tag`
- Components using `semanticTokens` directly: `alert`, `pagination`

**Naming:** Figma kebab-case → camelCase. E.g. `text/base/primary` → `tokens.text.base.primary`

## Spacing in `*.theme.ts` Files

Numbers in `styleOverrides` are literal CSS px — use `({ theme }) => ({...})` callbacks:

```ts
// ✅
root: ({ theme }) => ({
  gap: theme.spacing(0.5),          // 4px
  padding: theme.spacing(1.5, 1),   // 12px 8px (shorthand)
  borderRadius: theme.spacing(1),   // 8px
  borderRadius: `${theme.spacing(1)} ${theme.spacing(1)} 0 0`, // multi-corner
}),

// ❌
root: {
  gap: 4,            // literal 4px — does NOT scale
  padding: '12px 8px',
  borderRadius: '8px',
},
```

Button padding from fixed heights (e.g. `paddingTop: 10.5` for 48px total) is exempt — height-constrained, not spacing-based.

## Typography

Font: `"Noto Sans Thai", "Noto Sans", sans-serif`. Declare custom palette colors + typography variants in `src/types/mui.d.ts`.

Custom variants: `displayM` · `displayS` · `bodyL` · `bodyLSemiBold` · `bodySemiBold` · `bodySSemiBold` · `captionSemiBold` · `buttonL` · `buttonS`
