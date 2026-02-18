# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Public Website** - A Next.js 15 application.

| Category             | Technology                              |
| -------------------- | --------------------------------------- |
| Framework            | Next.js 15.5 (App Router) with React 19 |
| UI Library           | Material-UI (MUI) v7                    |
| Data Fetching        | React Query (TanStack Query)            |
| Internationalization | next-intl (th/en)                       |
| Authentication       | NextAuth 5.0                            |
| Testing              | Vitest (Unit), Playwright (E2E)         |
| Package Manager      | pnpm                                    |

## Development Commands

```bash
pnpm dev              # Start dev server (localhost:3000)
pnpm devsafe          # Clean .next and start dev (use when encountering cache issues)
pnpm build            # Build for production
pnpm start            # Run production build
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint errors automatically
pnpm format           # Format code with Prettier
pnpm type-check       # TypeScript type checking without emitting files
pnpm test             # Run Vitest unit tests
pnpm test:coverage    # Run tests with coverage report
```

> Note: Tests are co-located with source files (`.spec.ts`)

## Architecture Overview

Since this is a single-domain application, there is no "shared" folder. Everything under `src/` is global to the application.

### Directory Structure

```
src/
├── app/                    # Next.js 15 App Router
│   ├── (public)/          # Publicly accessible routes (marketing pages)
│   └── (protected)/       # Auth-protected routes (user dashboard)
├── components/             # Global reusable UI (Buttons, Inputs, Layouts)
│   ├── ui/                # Atomic components (Button, TextField)
│   ├── providers/          # React context providers
│   └── layouts/            # Layout components (Header, Footer, Sidebar)
├── features/               # Feature-based modules (Auth, Product, User, etc.)
│   └── {feature}/         # Each has: components, hooks, interfaces, services, enums
├── hooks/                  # Global application hooks (useLocale, useDebounce)
├── utils/                  # Global utilities (formatters, validators)
├── libs/                   # External library configs (axios, react-query)
├── theme/                  # MUI theme configuration (base tokens + component overrides)
└── types/                  # Global TypeScript definitions (incl. MUI module augmentation)
```

## Theme Structure

Theme files live in `src/theme/`. Each MUI component has its own dedicated theme file. `index.ts` composes them into one final theme.

### `base.theme.ts`

Exports `baseTheme = createTheme({...})` — the single source of truth for all design tokens and color scales. Also exports named color scale constants for use in component theme files.

| Token         | Purpose                                     |
| ------------- | ------------------------------------------- |
| `palette`     | Colors (primary, secondary, error, etc.)    |
| `breakpoints` | Responsive breakpoints (xs, sm, md, lg, xl) |
| `shape`       | Border radius values                        |
| `spacing`     | Base spacing unit (8px)                     |

### Color System (from HI Design System)

All colors are defined in `base.theme.ts` as exported constants:

| Export                | Palette key       | Scale  | Description                       |
| --------------------- | ----------------- | ------ | --------------------------------- |
| `brandPrimaryScale`   | `brandPrimary`    | 50–900 | Purple — MUI `primary`            |
| `brandSecondaryScale` | `brandSecondary`  | 50–900 | Cream — MUI `secondary`           |
| `brandTertiaryScale`  | `brandTertiary`   | 50–900 | Teal — MUI custom `tertiary`      |
| `grayScale`           | `gray`            | 50–900 | Neutral gray                      |
| `systemGreenScale`    | —                 | 50–900 | MUI `success`                     |
| `systemRedScale`      | —                 | 50–900 | MUI `error`                       |
| `systemYellowScale`   | —                 | 50–900 | MUI `warning`                     |
| `systemBlueScale`     | —                 | 50–900 | MUI `info`                        |
| `brandCiColors`       | `brandCi`         | named  | CI brand colors (lavender, taupe, frost, lightTawny, sienna, terraCotta, laurel, swamp, viridian) |
| `transparentColors`   | `transparent`     | named  | Black/white overlay transparencies |

**MUI Semantic mapping:**

| MUI key     | Scale main (500) | Hex       | Shades available        |
| ----------- | ---------------- | --------- | ----------------------- |
| `primary`   | brandPrimary     | `#945dff` | 50–900 on palette color |
| `secondary` | brandSecondary   | `#f3f1ed` | 50–900 on palette color |
| `tertiary`  | brandTertiary    | `#3c919e` | via `augmentColor`      |
| `error`     | systemRed        | `#ef4444` | 50–900 on palette color |
| `warning`   | systemYellow     | `#f59e0b` | 50–900 on palette color |
| `info`      | systemBlue       | `#0ea5e9` | 50–900 on palette color |
| `success`   | systemGreen      | `#10b981` | 50–900 on palette color |

Usage: `theme.palette.primary[300]`, `theme.palette.error[700]`, etc.

**Accent colors** (`theme.palette.accent.*`) — 50–900 scale for badges, tags, graphics:

`red` · `orange` · `yellow` · `lime` · `green` · `teal` · `sky` · `blue` · `indigo` · `violet` · `purple` · `pink`

Usage: `theme.palette.accent.teal[500]`, `theme.palette.accent.pink[200]`, etc.

### Design Token Hierarchy

Tokens are structured in **three tiers** matching the Figma file structure. Always use the most specific tier available:

```
Tier 1 — Primitive  (colors.ts)                   50–900 hex scale constants
Tier 2 — Semantic   (tokens.theme.ts)             Figma 05-semantic: text/bg/fill/border
Tier 3 — Component  (tokens.theme.ts components)  Figma 06-component: per-component slots
```

**Preference rule in `.style.ts` files:**
> `tokens.components.*` → `tokens.text/background/fill/border.*` → (never use primitives directly in client code)

**In `src/theme/*.theme.ts` config files** (server-side only):
> Use scale constants from `base.theme.ts` (e.g. `brandPrimaryScale[800]`). Cannot use `useTheme()` here.

---

#### Tier 2 — Semantic Tokens

`src/theme/tokens.theme.ts` exports `semanticTokens` — mirrors Figma `05-semantic` variable names.

**Naming convention:** Figma path (kebab-case) → camelCase object access

| Figma variable                  | Token access                              |
| ------------------------------- | ----------------------------------------- |
| `text/base/primary`             | `tokens.text.base.primary`               |
| `background/system/error-light` | `tokens.background.system.errorLight`    |
| `fill/accent/teal`              | `tokens.fill.accent.teal`                |
| `border/brand/primary-medium`   | `tokens.border.brand.primaryMedium`      |

**Semantic token structure:**

```
tokens
├── text
│   ├── base        (primary, secondary, tertiary, black, white)
│   ├── brand       (primaryDark/Medium/Light, secondaryDark/Medium/Light, tertiaryDark/Medium/Light)
│   ├── system      (error, warning, success, info)
│   └── link        (primary, primaryHover)
├── background
│   ├── brand       (primaryLight, primaryLight2, primaryMedium, primaryDark)
│   ├── base        (white, grayLight, grayDark)
│   ├── system      (errorLight/Medium/Dark, warningLight/Medium/Dark, successLight/Medium/Dark, infoLight/Medium/Dark)
│   ├── accent      (red, orange, yellow, lime, green, teal, sky, blue, indigo, violet, purple, pink)
│   └── transparent (black10, black25, white10, white25)
├── fill
│   ├── brand       (primaryVeryLight/Light/Medium/Dark, secondaryLight/Medium/Dark, tertiaryLight/Medium/Dark)
│   ├── overlay     (black, white)
│   ├── base        (grayVeryLight, grayLight, grayMedium, grayDark, grayDark2, white)
│   └── accent      (red, orange, yellow, lime, green, teal, sky, blue, indigo, violet, purple, pink)
└── border
    ├── base        (grayLight, grayMedium)
    ├── brand       (primaryLight/Medium/Dark, secondaryMedium, tertiaryMedium)
    └── system      (errorMedium/Dark, warningMedium/Dark, successMedium/Dark, infoMedium/Dark)
```

---

#### Tier 3 — Component Tokens

`src/theme/tokens.theme.ts` also exports `componentTokens` — mirrors Figma `06-component` (Component-Light.tokens.json). Each slot references a semantic token (or primitive where Figma itself references the primitive set).

**Component token structure:**

```
tokens.components
├── button
│   ├── focus                         (shared focus-ring color)
│   ├── solid                         (contained primary: defaultBackground/hoverBackground/pressedBackground/text)
│   ├── solidDanger                   (contained danger: same slots)
│   ├── outline                       (outlined primary: defaultBorder/defaultBackground/hover*/pressed*/text)
│   ├── outlineDanger                 (outlined danger: same slots)
│   ├── ghost                         (ghost primary: textDefault/textHover/hoverBackground/textPressed)
│   ├── ghostIcon                     (ghost neutral icon: textDefault/hoverBackground)
│   └── ghostDanger                   (ghost danger: text/hoverBackground/textPressed)
├── input
│   ├── label
│   └── outline                       (textFill/textDisable/placeholder/hintText/assistiveText/icon/
│                                      borderDefault/borderFocus/background/backgroundDisable/error)
└── tag
    ├── text                          (gray/red/yellow/green/blue)
    └── background                    (gray/red/yellow/green/blue)
```

**Naming convention:** Figma path → camelCase

| Figma variable                        | Token access                                         |
| ------------------------------------- | ---------------------------------------------------- |
| `button/solid/default-background`     | `tokens.components.button.solid.defaultBackground`   |
| `button/outline/hover-background`     | `tokens.components.button.outline.hoverBackground`   |
| `input/outline/border-focus`          | `tokens.components.input.outline.borderFocus`        |
| `tag/background/red`                  | `tokens.components.tag.background.red`               |

---

**Usage in `.style.ts`:**

```ts
import { SxProps, Theme } from '@mui/material'

const useStyles = () => {
  const { palette: { tokens } } = useTheme()

  return {
    // ✅ Tier 3 — Component token (most specific, use when building the component)
    buttonBg: {
      backgroundColor: tokens.components.button.solid.defaultBackground,
    } satisfies SxProps<Theme>,

    // ✅ Tier 2 — Semantic token (use for general layout/typography)
    errorText: {
      color: tokens.text.system.error,
    } satisfies SxProps<Theme>,

    // ❌ Never use primitives directly in client code
    // color: brandPrimaryScale[800]  ← WRONG
  }
}
```

Tokens are available on `theme.palette.tokens` and typed as `SemanticTokens` (which includes the `components` key) from `src/theme/tokens.theme.ts`.

### MUI Type Augmentation

Custom palette colors that are not in MUI's built-in types are declared in `src/types/mui.d.ts` using TypeScript module augmentation. This follows the official MUI pattern.

Custom palette keys: `tertiary`, `brandPrimary`, `brandSecondary`, `brandTertiary`, `gray`, `brandCi`, `transparent`, `accent`, `tokens`.

### Typography System

Typography is defined in `src/theme/typography.theme.ts`, mirroring the HI Design System type scale.

**Font family:** `"Noto Sans Thai", "Noto Sans", sans-serif`

**Naming convention:** Figma variant path → camelCase MUI variant

| Figma variant | MUI variant | Desktop | Mobile (< md) | Weight |
| --- | --- | --- | --- | --- |
| display/display-m-semibold | `displayM` *(custom)* | 56px / 70px | 40px / 50px | 600 |
| display/display-s-semibold | `displayS` *(custom)* | 48px / 60px | — | 600 |
| headline/h1-semibold | `h1` | 32px / 48px | 24px / 36px | 600 |
| headline/h2-semibold | `h2` | 24px / 36px | — | 600 |
| headline/h3-semibold | `h3` | 20px / 30px | — / 27px | 600 |
| subtitle/subtitle-regular | `subtitle1` | 20px / 30px | 18px / 28px | 400 |
| body/body-l-regular | `bodyL` *(custom)* | 18px / 27px | — | 400 |
| body/body-l-semibold | `bodyLSemiBold` *(custom)* | 18px / 27px | — | 600 |
| body/body-m-regular | `body1` | 16px / 24px | — | 400 |
| body/body-m-semibold | `bodySemiBold` *(custom)* | 16px / 24px | — | 600 |
| body/body-s-regular | `body2` | 14px / 21px | — | 400 |
| body/body-s-semibold | `bodySSemiBold` *(custom)* | 14px / 21px | — | 600 |
| caption/caption-regular | `caption` | 12px / 21px | — | 400 |
| caption/caption-semibold | `captionSemiBold` *(custom)* | 12px / 21px | — | 600 |
| button/button-l | `buttonL` *(custom)* | 18px / 27px | — | 600 |
| button/button-m | `button` | 16px / 24px | — | 600 |
| button/button-s | `buttonS` *(custom)* | 14px / 21px | — | 600 |

**Usage:**

```tsx
<Typography variant="displayM">Hero heading</Typography>
<Typography variant="h1">Page title</Typography>
<Typography variant="bodySemiBold">Emphasized body text</Typography>
<Typography variant="captionSemiBold">Badge label</Typography>
```

Custom variants require type augmentation — declared in `src/types/mui.d.ts`.

### Directory Structure

```
src/theme/
├── colors.ts                   # Raw color scale constants — Tier 1 primitives
├── tokens.theme.ts             # Tier 2 semantic + Tier 3 component tokens (allTokens → palette.tokens)
├── base.theme.ts               # baseTheme: palette (includes tokens), breakpoints, shape, spacing
├── typography.theme.ts         # Typography scale mirroring Figma type system
├── alert.theme.ts
├── autocomplete.theme.ts
├── breadcrumbs.theme.ts
├── button.theme.ts
├── card.theme.ts
└── index.ts                    # Extends baseTheme with components + tertiary augmentColor

src/types/
├── index.ts                    # Barrel export
└── mui.d.ts                    # MUI palette module augmentation for custom colors
```

### Rules

- Each component file handles **one MUI component** only — do not mix overrides
- Always import color scales from `base.theme.ts` (re-exports from `colors.ts`), never hardcode hex values
- **Token preference in `.style.ts`:** `tokens.components.*` → `tokens.text/background/fill/border.*` → never raw primitives
- **Token preference in `src/theme/*.theme.ts`:** always use scale constants (e.g. `brandPrimaryScale[800]`); these are server-only files where `useTheme()` is unavailable
- `colors.ts` → `tokens.theme.ts` → `base.theme.ts` → `typography.theme.ts` → `index.ts` (import order, no circular deps)
- `base.theme.ts` creates `baseTheme`; `index.ts` extends it with typography, components, and `tertiary`
- Custom palette colors and typography variants not in MUI types **must** be declared in `src/types/mui.d.ts`
- Always use `variant="..."` on `<Typography>` — never override font size inline

### Accessing Theme Values in Client Code

**ALWAYS** access theme values via `useTheme()`. Never import directly from files under `src/theme/`.

```ts
// ✅ Correct — consume theme through the hook
import { useTheme } from '@mui/material/styles'

const useStyles = () => {
  const { palette: { tokens } } = useTheme()
  return {
    root: { color: tokens.text.base.primary } satisfies SxProps<Theme>,
  }
}

// ❌ Wrong — importing raw values from theme files
import { brandPrimaryScale } from '@/theme/colors'
import { semanticTokens } from '@/theme/tokens.theme'
```

Files under `src/theme/` are **server-side configuration only**. They are composed once at startup by MUI's `ThemeProvider`. Client components receive the resolved theme object exclusively through `useTheme()`.

---

## Critical Rules

### Styling

- Use `.style.ts` files with MUI `useTheme()` hook
- Return objects typed as `SxProps`
- **FORBIDDEN:** Inline styles (`style={{ ... }}`)

### File Organization

- Every directory **MUST** have `index.ts` for barrel exports
- Import from the barrel, not the file directly

```ts
// ✅ Correct
import { Button } from '@/components/ui'

// ❌ Wrong
import Button from '@/components/ui/Button/Button'
```

### Internationalization

- Use `useTranslations()` from `next-intl` for all text
- ALL API requests must include `locale` if required by the backend

## Component Conventions

### Props Ordering

Component props **MUST** follow this specific order:

1. `key` and `ref` (React-specific)
2. `id` and `className` (identification)
3. Style props (`sx`)
4. Data props (`value`, `checked`, `selected`)
5. Configuration props (`variant`, `size`, `color`, `disabled`)
6. Content props (`children`, `label`, `placeholder`)
7. Event handlers (`onClick`, `onChange`) — **MUST come last**

### Component Structure

Folder name, component file, and style file **MUST** match exactly.

```
ComponentName/
├── ComponentName.tsx        # Component implementation
├── ComponentName.style.ts   # Style definitions
└── index.ts                 # Barrel export
```

**Example:**

```tsx
// index.ts
export { default } from './MyButton'

// MyButton.tsx
import useStyles from './MyButton.style'

const MyButton = ({ onClick, children }) => {
  const styles = useStyles()
  return (
    <Button sx={styles.root} onClick={onClick}>
      {children}
    </Button>
  )
}
```

## Feature Module Pattern

Each feature (e.g., `src/features/auth`, `src/features/product`) follows this structure:

```
feature-name/
├── components/       # Feature-specific components
├── hooks/            # Custom React hooks (React Query)
├── interfaces/       # TypeScript interfaces and types — zero runtime code
├── services/         # API calls (Axios)
├── enums/            # TypeScript enum declarations only
├── constants/        # Runtime export const values (arrays, objects, lookup tables)
└── utils/            # Feature-specific utilities
```

### Folder responsibility — strict separation

| Folder | What belongs | What does NOT belong |
|---|---|---|
| `interfaces/` | `interface`, `type` declarations | Any runtime value (`const`, `let`, `class`) |
| `enums/` | `enum` declarations | `interface`, `type`, `const` |
| `constants/` | `export const` runtime values | `interface`, `type`, `enum` |

**Rule:** never mix type-only definitions with runtime values in the same file.

❌ **Wrong** — mixing interface and const in enums:
```ts
// enums/index.ts
export interface NavItem { label: string; href: string }  // ← belongs in interfaces/
export const navItems: NavItem[] = [...]                   // ← belongs in constants/
```

✅ **Correct** — each folder owns its concern:
```ts
// interfaces/index.ts
export interface NavItem { label: string; href: string }

// constants/index.ts
import type { NavItem } from '../interfaces'
export const navItems: NavItem[] = [...]
```

## Naming Conventions

Since this is a single public website, we **DO NOT** use prefixes like `Employer` or `Payload`.

**Pattern:** `{Operation}{Entity}`

| Type               | Naming Pattern                | Example                  |
| ------------------ | ----------------------------- | ------------------------ |
| Hook               | `use{Operation}{Entity}`      | `useGetProductList`      |
| Service            | `{operation}{Entity}`         | `getProductList`         |
| Interface (model)  | `{Entity}`                    | `NavItem`, `NavGroup`    |
| Request Interface  | `{Operation}{Entity}Request`  | `GetProductListRequest`  |
| Response Interface | `{Operation}{Entity}Response` | `GetProductListResponse` |
| TypeScript Enum    | `{Entity}QueryKey`            | `ProductQueryKey`        |
| Enum member        | `{OPERATION}_{ENTITY}`        | `GET_PRODUCT_LIST`       |
| Runtime constant   | camelCase                     | `navItems`, `navConfig`  |

**Example:**

```ts
// Hook: src/features/product/hooks/useGetProductList.ts
const useGetProductList = (request: GetProductListRequest) => {
  return useQuery({
    queryKey: [ProductQueryKey.GET_PRODUCT_LIST, request],
    queryFn: () => getProductList(request),
  })
}

// Service: src/features/product/services/product.service.ts
export const getProductList = async (req: GetProductListRequest) => {
  const { data } = await axiosInstance.get('/products', { params: req })
  return data
}
```

## SEO & Next.js App Router

### Server vs Client Components

- **Prefer Server Components:** Use `page.tsx` to fetch initial data for SEO (`generateMetadata`)
- **Client Components:** Use `'use client'` only for interactivity (hooks, event listeners, state)
- **Hybrid Pattern:** Fetch data in Server Component → Pass as props to Client Component

```tsx
// app/products/page.tsx (Server Component)
export async function generateMetadata({ params }) {
  const data = await getProductDetail(params.slug)
  return { title: data.name }
}

export default async function Page({ params }) {
  const product = await getProductDetail(params.slug)
  return <ProductDetailView product={product} /> // Client Component
}
```

## Form Management

Use `react-hook-form` paired with `zod` for schema validation and `next-intl` for error messages.

```ts
// hooks/useLoginFormSchema.ts
const useLoginFormSchema = () => {
  const t = useTranslations('errors')

  return z.object({
    email: z.string().email(t('email_invalid')),
    password: z.string().min(1, t('required')),
  })
}
```

## Important Notes

| Rule            | Detail                                                                    |
| --------------- | ------------------------------------------------------------------------- |
| Package Manager | **pnpm only** — do not use `npm` or `yarn`                                |
| TypeScript      | No `any` — define interfaces in the `interfaces/` folder of the feature   |
| GitLab CLI      | Use `glab` for Merge Requests                                             |
| Comments        | `// TODO:` is acceptable for placeholders                                 |
| Code Review     | When suggesting fixes, show the ❌ Current code and the ✅ Suggested code |
