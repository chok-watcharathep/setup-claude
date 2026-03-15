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
├── theme/          # MUI theme (see .claude/rules/theme.md)
└── types/          # Global TS types + MUI augmentation (mui.d.ts)
```

## Critical Rules

**Styling:** `.style.ts` files with `useTheme()`, return `SxProps`. Inline `style={{ }}` is **forbidden**. See `.claude/rules/styling.md`.

**Spacing & border radius:** Never use string `'px'` values for `gap`, `padding`, `margin`, or `borderRadius`. Use spacing multiplier numbers (e.g. `gap: 0.5`). Exception: `borderRadius: '100px'` for pill shapes.

**Barrel exports:** Every directory **must** have `index.ts`. Import from barrel, not file directly.
```ts
import { Button } from '@/components/ui'   // ✅
import Button from '@/components/ui/Button/Button'  // ❌
```

**i18n:** `useTranslations()` for all user-facing text. Include `locale` in API requests when required.

**TypeScript:** No `any`. Interfaces go in `interfaces/` folder.

**Package manager:** `pnpm` only.

**Server components:** Prefer for data fetching + `generateMetadata`; `'use client'` only for interactivity.

**Forms:** `react-hook-form` + `zod` + `next-intl` for error messages.

**Comments:** `// TODO:` acceptable for placeholders.

**Code review:** Show ❌ Current and ✅ Suggested code.

**GitLab CLI:** `glab` for Merge Requests.

## Design System Preview

Live reference at `src/app/(public)/design-system/` — use these pages to verify token and component output visually.

| Route | What it shows |
|-------|--------------|
| `/design-system/typography` | All typography variants with specs |
| `/design-system/button` | All button variants × sizes × states |
| `/design-system/link` | Link styles across sizes and states |
| `/design-system/text-field` | TextField states: Default · Focus · Error · Disabled |

When adding a new theme component override, add a corresponding page here to showcase its states.

## Rules Reference

Topic-specific rules (auto-loaded when working with matching files):

| File | Scope | Covers |
|------|-------|--------|
| `.claude/rules/theme.md` | `src/theme/**` | Token tiers, color scales, spacing in theme files, typography |
| `.claude/rules/styling.md` | `**/*.style.ts` | Token priority, spacing, SxProps patterns |
| `.claude/rules/components.md` | `src/components/**`, `src/features/**` | Component structure, props order, feature module pattern, naming |
