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
| 1 — Primitive | `colors.ts` scale constants | Only in `src/theme/*.theme.ts` files |
| 2 — Semantic | `tokens.text/background/fill/border.*` | General layout & typography |
| 3 — Component | `tokens.components.button/input/tag.*` | **Only** when Figma defines explicit component-level tokens |

**Critical rule:** Only add entries to `componentTokens` in `tokens.theme.ts` when Figma defines explicit component-level tokens (e.g. `button/solid/default-background` in `Component-Light.tokens.json`). If Figma has no component tokens for a given component, import `semanticTokens` directly in the `*.theme.ts` file — never invent component tokens.

**Naming:** Figma kebab-case path → camelCase. E.g. `text/base/primary` → `tokens.text.base.primary`, `button/solid/default-background` → `tokens.components.button.solid.defaultBackground`

### Accessing tokens in client code

Always via `useTheme()` — never import from `src/theme/` directly.

```ts
const useStyles = () => {
  const { palette: { tokens } } = useTheme()
  return {
    root: { color: tokens.text.base.primary } satisfies SxProps<Theme>,
    btn:  { backgroundColor: tokens.components.button.solid.defaultBackground } satisfies SxProps<Theme>,
  }
}
```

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

**Spacing:** Always use **numbers** for `gap`, `padding`, `margin`, and related spacing props — never string `'px'` values. MUI multiplies the number by the base spacing (8px), so changing the base spacing scales the whole design without touching component files.
```ts
gap: 1       // ✅  → 8px
padding: 0.5 // ✅  → 4px
gap: '8px'   // ❌
```

**Border radius:** Use numbers (theme spacing multiplier) where applicable. Use a string `'px'` value **only** when the radius is > 100px (pill shapes that the design system spacing does not scale, e.g. `borderRadius: '100px'`).
```ts
borderRadius: 1      // ✅  → 8px
borderRadius: '100px' // ✅  pill — exceeds 100px exception
borderRadius: '8px'  // ❌
```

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
