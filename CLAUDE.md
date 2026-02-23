# CLAUDE.md

## Project Overview

**Public Website** — Next.js 15.5 (App Router) · React 19 · MUI v7 · TanStack Query · next-intl (th/en) · NextAuth 5.0 · Vitest/Playwright · **pnpm**

**MUI v7 reference docs:** https://llms.mui.com/material-ui/7.1.0/llms.txt — fetch this when you need detailed MUI v7 API, component props, or migration guidance.

## Dev Commands

```bash
pnpm dev          # localhost:3000
pnpm devsafe      # clean .next + dev (cache issues)
pnpm build / start / lint / lint:fix / format / type-check
pnpm test / test:coverage   # Vitest, co-located .spec.ts
```

## Directory Structure

```
src/
├── app/            # (public)/ and (protected)/ route groups
├── components/     # ui/ · providers/ · layouts/
├── features/       # {feature}/components · hooks · interfaces · services · enums · constants · utils
├── hooks/          # Global hooks
├── utils/          # Global utilities
├── libs/           # Axios, React Query configs
├── theme/          # MUI theme (see below)
└── types/          # Global TS types + MUI augmentation (mui.d.ts)
```

## Theme System

### File structure

```
src/theme/
├── colors.ts               # Tier 1: raw color scale constants (50–900)
├── tokens.theme.ts         # Tier 2: semantic + Tier 3: component tokens → palette.tokens
├── base.theme.ts           # baseTheme: palette + tokens + breakpoints + shape + spacing
├── typography.theme.ts     # Type scale (Noto Sans Thai/Noto Sans)
├── index.ts                # Extends baseTheme with components + tertiary augmentColor
│
│   # MUI component overrides (one component per file):
├── alert.theme.ts          autocomplete.theme.ts   breadcrumbs.theme.ts
├── button.theme.ts         card.theme.ts           chip.theme.ts
├── container.theme.ts      data-grid.theme.ts      dialog.theme.ts
├── divider.theme.ts        form-helper-text.theme.ts  form-label.theme.ts
├── link.theme.ts           menu-item.theme.ts      modal.theme.ts
├── pagination.theme.ts     paper.theme.ts          progressbar.theme.ts
├── select.theme.ts         switch.theme.ts         tabs.theme.ts
├── text-field.theme.ts     tooltip.theme.ts
```

Import order (no circular deps): `colors.ts` → `tokens.theme.ts` → `base.theme.ts` → `typography.theme.ts` → `index.ts`

### Color scales (defined in `base.theme.ts`)

| MUI key     | Scale constant       | main (#500)  |
| ----------- | -------------------- | ------------ |
| `primary`   | `brandPrimaryScale`  | `#945dff`    |
| `secondary` | `brandSecondaryScale`| `#f3f1ed`    |
| `tertiary`  | `brandTertiaryScale` | `#3c919e`    |
| `error`     | `systemRedScale`     | `#ef4444`    |
| `warning`   | `systemYellowScale`  | `#f59e0b`    |
| `info`      | `systemBlueScale`    | `#0ea5e9`    |
| `success`   | `systemGreenScale`   | `#10b981`    |

All scales: 50–900. Usage: `theme.palette.primary[300]`
Accent colors (badges/tags): `theme.palette.accent.{color}[500]` — red/orange/yellow/lime/green/teal/sky/blue/indigo/violet/purple/pink
Custom palette keys in `mui.d.ts`: `tertiary` · `brandPrimary` · `brandSecondary` · `brandTertiary` · `gray` · `brandCi` · `transparent` · `accent` · `tokens`

### Token tiers

| Tier | Source | Use when |
|------|--------|----------|
| 1 — Primitive | `colors.ts` scale constants | `src/theme/*.theme.ts` files + client code fallback (with comment) |
| 2 — Semantic | `tokens.text/background/fill/border.*` | General layout & typography |
| 3 — Component | `tokens.components.button/input/tag.*` | **Only** when Figma defines explicit component-level tokens |

**Critical rule:** Only add entries to `componentTokens` in `tokens.theme.ts` when Figma defines explicit component-level tokens (e.g. `button/solid/default-background`). If Figma has no component tokens for a given component, import `semanticTokens` directly in the `*.theme.ts` file — never invent component tokens.

**Naming:** Figma kebab-case path → camelCase. E.g. `text/base/primary` → `tokens.text.base.primary`, `button/solid/default-background` → `tokens.components.button.solid.defaultBackground`

### Accessing tokens in client code

Always via `useTheme()` — never import from `src/theme/` directly.

**Token priority:** Use component → semantic → primitive (in that order).

```ts
const useStyles = () => {
  const { palette } = useTheme()
  return {
    // ✅ Component token (most specific, preferred)
    btn: { backgroundColor: palette.tokens.components.button.solid.defaultBackground } satisfies SxProps<Theme>,

    // ✅ Semantic token (general purpose)
    root: { color: palette.tokens.text.base.primary } satisfies SxProps<Theme>,

    // ✅ Primitive token fallback (when no component/semantic token exists)
    // TODO: Confirm with designer — no matching token for this specific hover state
    hover: { backgroundColor: palette.gray[300] } satisfies SxProps<Theme>,
  }
}
```

**Rule:** Only use primitive tokens (`palette.{primary|secondary|tertiary|error|warning|info|success|accent.*|gray}[50-900]`) when design doesn't match any semantic or component token. Add comment to verify with design team.

### Theme file rules

- One MUI component per `*.theme.ts` file
- Use scale constants (e.g. `brandPrimaryScale[800]`), never hardcode hex
- Custom palette colors + typography variants → declare in `src/types/mui.d.ts`
- In `src/theme/*.theme.ts`: use scale constants (no `useTheme()` — server-only)

### Typography

Font: `"Noto Sans Thai", "Noto Sans", sans-serif`. Variants defined in `typography.theme.ts`.
Custom variants: `displayM` · `displayS` · `bodyL` · `bodyLSemiBold` · `bodySemiBold` · `bodySSemiBold` · `captionSemiBold` · `buttonL` · `buttonS`
Always use `variant="..."` on `<Typography>` — never override font size inline.

## Design System Preview

Live reference at `src/app/(public)/design-system/` — use these pages to verify token and component output visually.

| Route | What it shows |
|-------|--------------|
| `/design-system/typography` | All typography variants with specs and responsive sizes |
| `/design-system/button` | All button variants × sizes × states (default/disabled) |
| `/design-system/link` | Link styles across sizes and states |
| `/design-system/text-field` | TextField states: Default · Focus · Error · Disabled × empty/filled |

When adding a new theme component override, add a corresponding page here to showcase its states.

---

## Critical Rules

**Styling:** `.style.ts` files with `useTheme()`, return `SxProps`. Inline `style={{ }}` is **forbidden**.

**Spacing & border radius:** Never use string `'px'` values for `gap`, `padding`, `margin`, or `borderRadius`. Use the spacing system so the whole design scales when the base spacing changes. Exception: `borderRadius: '100px'` (pill shapes > 100px are kept as strings).

In **`.style.ts`** files (SxProps context) — use spacing multiplier numbers directly:
```ts
gap: 0.5          // ✅  theme.spacing(0.5) = 4px
padding: 1.5      // ✅  theme.spacing(1.5) = 12px
borderRadius: 1   // ✅  theme.spacing(1)   = 8px
borderRadius: '100px' // ✅  pill — >100px exception
gap: '8px'        // ❌
borderRadius: '8px'   // ❌
```

In **`*.theme.ts`** files (styleOverrides — numbers are literal CSS px, NOT spacing multipliers) — use `({ theme }) => ({...})` callbacks with `theme.spacing()`:
```ts
// ✅
root: ({ theme }) => ({
  gap: theme.spacing(0.5),          // 4px
  padding: theme.spacing(1.5, 1),   // 12px 8px (shorthand)
  borderRadius: theme.spacing(1),   // 8px
  // multi-corner: template literal
  borderRadius: `${theme.spacing(1)} ${theme.spacing(1)} 0 0`,
}),

// ❌
root: {
  gap: 4,            // literal 4px — does NOT scale
  padding: '12px 8px',
  borderRadius: '8px',
},
```

Button padding that derives from fixed heights (e.g. `paddingTop: 10.5` to achieve 48px total) is exempt — use literal numbers since these values are height-constrained, not spacing-based.

**Barrel exports:** Every directory **must** have `index.ts`. Import from barrel, not file directly.
```ts
import { Button } from '@/components/ui'   // ✅
import Button from '@/components/ui/Button/Button'  // ❌
```

**i18n:** `useTranslations()` for all user-facing text. Include `locale` in API requests when required.

**TypeScript:** No `any`. Interfaces go in `interfaces/` folder.

**Package manager:** `pnpm` only.

---

## Component Conventions

### Structure
```
ComponentName/
├── ComponentName.tsx
├── ComponentName.style.ts
└── index.ts
```

### Props order
1. `key`, `ref`
2. `id`, `className`
3. `sx`
4. Data props (`value`, `checked`, `selected`)
5. Config props (`variant`, `size`, `color`, `disabled`)
6. Content props (`children`, `label`, `placeholder`)
7. Event handlers (`onClick`, `onChange`) — **last**

---

## Feature Module Pattern

```
features/{feature}/
├── components/   # Feature UI
├── hooks/        # React Query hooks
├── interfaces/   # TS interfaces/types only — no runtime values
├── services/     # Axios calls
├── enums/        # enum declarations only
├── constants/    # export const runtime values only
└── utils/
```

**Strict separation:** `interfaces/` = types only · `enums/` = enums only · `constants/` = runtime values only. Never mix.

---

## Naming Conventions

No prefixes like `Employer` or `Payload`. Pattern: `{Operation}{Entity}`

| Type | Pattern | Example |
|------|---------|---------|
| Hook | `use{Operation}{Entity}` | `useGetProductList` |
| Service | `{operation}{Entity}` | `getProductList` |
| Interface | `{Entity}` | `NavItem` |
| Request/Response | `{Op}{Entity}Request/Response` | `GetProductListRequest` |
| Enum type | `{Entity}QueryKey` | `ProductQueryKey` |
| Enum member | `{OPERATION}_{ENTITY}` | `GET_PRODUCT_LIST` |
| Runtime const | camelCase | `navItems` |

---

## Other Rules

| Rule | Detail |
|------|--------|
| Server components | Prefer for data fetching + `generateMetadata`; `'use client'` only for interactivity |
| Forms | `react-hook-form` + `zod` + `next-intl` for error messages |
| GitLab CLI | `glab` for Merge Requests |
| Comments | `// TODO:` acceptable for placeholders |
| Code review | Show ❌ Current and ✅ Suggested code |
