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
├── styles/                 # Theme configuration & global styles
└── types/                  # Global TypeScript definitions
```

## Theme Structure

Theme files live in `src/styles/theme/`. Each MUI component has its own dedicated theme file. The `index.ts` barrel composes them all into one theme object.

### `base.theme.ts`

The **base** file is the single source of truth for shared design tokens. Other theme files import from it.

| Token         | Purpose                                     |
| ------------- | ------------------------------------------- |
| `palette`     | Colors (primary, secondary, error, etc.)    |
| `breakpoints` | Responsive breakpoints (xs, sm, md, lg, xl) |
| `shape`       | Border radius values                        |
| `spacing`     | Base spacing unit                           |

### Directory Structure

```
src/theme/
├── base.theme.ts               # Shared tokens: palette, breakpoints, shape, spacing
├── alert.theme.ts
├── autocomplete.theme.ts
├── breadcrumbs.theme.ts
├── button.theme.ts
├── card.theme.ts
└── index.ts                    # Composes all theme files into one theme
```

### Rules

- Each file handles **one MUI component** only — do not mix component overrides across files
- Always import shared tokens from `base.theme.ts`, never hardcode values
- `index.ts` is the only file that calls `createTheme()` and merges everything together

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
├── interfaces/       # TypeScript types (Request/Response)
├── services/         # API calls (Axios)
├── enums/            # Enumerations & Constants
└── utils/            # Feature-specific utilities
```

## Naming Conventions

Since this is a single public website, we **DO NOT** use prefixes like `Employer` or `Payload`.

**Pattern:** `{Operation}{Entity}`

| Type               | Naming Pattern                | Example                  |
| ------------------ | ----------------------------- | ------------------------ |
| Hook               | `use{Operation}{Entity}`      | `useGetProductList`      |
| Service            | `{operation}{Entity}`         | `getProductList`         |
| Request Interface  | `{Operation}{Entity}Request`  | `GetProductListRequest`  |
| Response Interface | `{Operation}{Entity}Response` | `GetProductListResponse` |
| Query Key Enum     | `{OPERATION}_{ENTITY}`        | `GET_PRODUCT_LIST`       |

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
